import type { NextRequest} from "next/server";
import { NextResponse } from "next/server";
import { backendUrl } from "@/lib/backend";

const routes: Record<string, string> = { contact: "contact/", waitlist: "waitlist/", chat: "chat/" };
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest, { params }: { params: Promise<{ service: string }> }) {
  const path = routes[(await params).service];
  if (typeof path !== "string") return NextResponse.json({ detail: "Not found" }, { status: 404 });
  const requestId = crypto.randomUUID();
  try {
    if (!request.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json({ detail: "JSON required" }, { status: 415 });
    }
    const advertisedSize = Number(request.headers.get("content-length") || 0);
    if (advertisedSize > 24000) return NextResponse.json({ detail:"Request too large" }, { status:413 });
    const body = await request.text();
    if (new TextEncoder().encode(body).length > 24_000) {
      return NextResponse.json({ detail: "Request too large" }, { status: 413 });
    }
    const upstreamHeaders: Record<string,string> = { "Content-Type":"application/json", "Accept":"application/json", "X-Request-ID":requestId };
    // Only trust platform-injected IP on Vercel; never trust arbitrary browser X-Forwarded-For.
    if (process.env.VERCEL === "1" && process.env.TRUSTED_PROXY_SECRET) {
      const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim();
      if (ip) {
        upstreamHeaders["X-Proxy-Secret"] = process.env.TRUSTED_PROXY_SECRET;
        upstreamHeaders["X-Verified-Client-IP"] = ip;
      }
    }
    const response = await fetch(backendUrl(path), {
      method: "POST", body, cache: "no-store", redirect: "error",
      headers: upstreamHeaders,
      signal: AbortSignal.timeout(30_000),
    });
    const data = await response.json().catch(() => null);
    if (!data) throw new Error("Invalid upstream response");
    const responseHeaders: Record<string, string> = {
      "Cache-Control": "no-store",
      "X-Request-ID": requestId,
    };

    const retryAfter = response.headers.get("retry-after");

    if (retryAfter && /^\d+$/.test(retryAfter) && [429, 503].includes(response.status)) {
      responseHeaders["Retry-After"] = retryAfter;
    }

    return NextResponse.json(data, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch {
    console.error("[service_proxy] upstream unavailable", (await params).service, requestId);
    return NextResponse.json({ detail: "Service temporarily unavailable. Please contact support if the issue persists." },
      { status: 503, headers: { "X-Request-ID": requestId, "Cache-Control": "no-store" } });
  }
}
