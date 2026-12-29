// Server-only upstream routing. Accept an origin or an existing /api/v1 base.


export function backendUrl(path: string): string {
  const configured = process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.amaryllissuccess.co.zw";
  const url = new URL(configured);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error("Invalid backend API URL");
  }
  const base = url.pathname.replace(/\/+$/, "").replace(/\/api\/v1$/, "");
  url.pathname = base + "/api/v1/" + path.replace(/^\/+/, "");
  return url.toString();
}
