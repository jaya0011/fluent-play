import "server-only";

// Per server process. Move to a shared store before running more than one instance.
const hits = new Map<string, { count: number; resetAt: number }>();

export function allowRequest(request: Request, limit = 60, windowMs = 10 * 60_000) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt < now) {
    hits.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}
