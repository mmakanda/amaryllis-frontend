import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { backendUrl } from "@/lib/backend";

export const dynamic = "force-dynamic";
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user?.role !== "admin" || !session.accessToken) {
    return NextResponse.json({ detail: "Not authorised" }, { status: 401 });
  }
  try {
    const response = await fetch(backendUrl("admin/operations/"), {
      headers: { Authorization: `Bearer ${session.accessToken}` },
      cache: "no-store", signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return NextResponse.json({ detail: "Operations service unavailable" }, { status: response.status });
    return NextResponse.json(await response.json(), { headers: { "Cache-Control":"no-store" } });
  } catch { return NextResponse.json({ detail: "Operations service unavailable" }, { status: 503 }); }
}
