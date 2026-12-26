const WINDOW_MS = 10 * 60 * 1000;
const MAX_KEYS = 10_000;
const MAX_BODY_BYTES = 32 * 1024;
const hits = new Map<string, number[]>();

const PRODUCTION_ORIGINS = new Set(["https://spekkatech.com", "https://www.spekkatech.com"]);

function allowedOrigins(request: Request) {
  const origins = new Set(PRODUCTION_ORIGINS);
  try {
    const host = new URL(request.url).hostname;
    if (host === "127.0.0.1" || host === "localhost") {
      origins.add("http://127.0.0.1:4317");
      origins.add("http://localhost:4317");
    }
  } catch {
    // Keep the production allowlist if the request URL cannot be parsed.
  }
  return origins;
}

function evictHits(now = Date.now()) {
  for (const [key, stamps] of hits) {
    const recent = stamps.filter((t) => now - t < WINDOW_MS);
    if (recent.length === 0) hits.delete(key);
    else hits.set(key, recent);
  }
  if (hits.size <= MAX_KEYS) return;
  const overflow = hits.size - MAX_KEYS;
  let removed = 0;
  for (const key of hits.keys()) {
    hits.delete(key);
    removed += 1;
    if (removed >= overflow) break;
  }
}

function normalizeIp(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("[")) {
    const end = trimmed.indexOf("]");
    return end > 1 ? trimmed.slice(1, end) : trimmed;
  }
  const colonCount = trimmed.split(":").length - 1;
  if (colonCount === 1) return trimmed.split(":")[0] ?? trimmed;
  return trimmed;
}

/**
 * Prefer the platform viewer address. Never trust the first X-Forwarded-For hop,
 * which a client can spoof when the edge appends the real address.
 */
export function clientKey(request: Request) {
  const viewer = request.headers.get("cloudfront-viewer-address");
  if (viewer) {
    const ip = normalizeIp(viewer);
    if (ip) return ip;
  }

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((hop) => normalizeIp(hop))
      .filter(Boolean);
    const edgeHop = hops.at(-1);
    if (edgeHop) return edgeHop;
  }

  return "unknown";
}

export function rateLimited(key: string, maxPerWindow: number) {
  const now = Date.now();
  evictHits(now);
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= maxPerWindow) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function originFromReferer(referer: string | null) {
  if (!referer) return null;
  try {
    return new URL(referer).origin;
  } catch {
    return null;
  }
}

export function sameOriginWrite(request: Request) {
  const allowed = allowedOrigins(request);
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return false;

  const origin = request.headers.get("origin");
  if (origin) return allowed.has(origin);

  const refererOrigin = originFromReferer(request.headers.get("referer"));
  if (refererOrigin) return allowed.has(refererOrigin);

  return false;
}

export async function readJsonObject(request: Request): Promise<
  | { ok: true; body: Record<string, unknown> }
  | { ok: false; status: number; message: string }
> {
  const declared = request.headers.get("content-length");
  if (declared) {
    const length = Number(declared);
    if (!Number.isFinite(length) || length < 0 || length > MAX_BODY_BYTES) {
      return { ok: false, status: 413, message: "The request is too large." };
    }
  }

  const buffer = Buffer.from(await request.arrayBuffer());
  if (buffer.byteLength > MAX_BODY_BYTES) {
    return { ok: false, status: 413, message: "The request is too large." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(buffer.toString("utf8"));
  } catch {
    return { ok: false, status: 400, message: "The request could not be read." };
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, status: 400, message: "The request could not be read." };
  }

  return { ok: true, body: parsed as Record<string, unknown> };
}

export function optionalString(body: Record<string, unknown>, key: string) {
  if (!(key in body) || body[key] === undefined || body[key] === null) return "";
  if (typeof body[key] !== "string") return null;
  return body[key];
}
