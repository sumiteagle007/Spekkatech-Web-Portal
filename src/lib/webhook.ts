import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

import { fetchWithTimeout } from "@/lib/outbound-fetch";

function ipv4ToInt(ip: string) {
  return ip.split(".").reduce((acc, octet) => (acc << 8) + Number(octet), 0) >>> 0;
}

function isPrivateOrMetadataIp(ip: string) {
  const version = isIP(ip);
  if (version === 4) {
    const n = ipv4ToInt(ip);
    const ranges: Array<[number, number]> = [
      [ipv4ToInt("0.0.0.0"), ipv4ToInt("0.255.255.255")],
      [ipv4ToInt("10.0.0.0"), ipv4ToInt("10.255.255.255")],
      [ipv4ToInt("100.64.0.0"), ipv4ToInt("100.127.255.255")],
      [ipv4ToInt("127.0.0.0"), ipv4ToInt("127.255.255.255")],
      [ipv4ToInt("169.254.0.0"), ipv4ToInt("169.254.255.255")],
      [ipv4ToInt("172.16.0.0"), ipv4ToInt("172.31.255.255")],
      [ipv4ToInt("192.168.0.0"), ipv4ToInt("192.168.255.255")],
      [ipv4ToInt("198.18.0.0"), ipv4ToInt("198.19.255.255")],
      [ipv4ToInt("224.0.0.0"), ipv4ToInt("255.255.255.255")],
    ];
    return ranges.some(([start, end]) => n >= start && n <= end);
  }
  if (version === 6) {
    const normalized = ip.toLowerCase();
    if (normalized === "::" || normalized === "::1") return true;
    if (normalized.startsWith("fc") || normalized.startsWith("fd") || normalized.startsWith("fe80")) return true;
    if (normalized.startsWith("::ffff:")) {
      const mapped = normalized.slice("::ffff:".length);
      if (isIP(mapped) === 4) return isPrivateOrMetadataIp(mapped);
    }
    return false;
  }
  return true;
}

function hostnameBlocked(hostname: string) {
  const host = hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (!host) return true;
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    return true;
  }
  if (host === "metadata.google.internal" || host === "metadata" || host === "instance-data") return true;
  if (isIP(host)) return isPrivateOrMetadataIp(host);
  return false;
}

export async function assertPublicHttpsUrl(raw: string) {
  const url = new URL(raw);
  if (url.protocol !== "https:") {
    throw new Error("Webhook must use HTTPS.");
  }
  if (url.username || url.password) {
    throw new Error("Webhook URL must not include credentials.");
  }
  if (hostnameBlocked(url.hostname)) {
    throw new Error("Webhook host is not allowed.");
  }
  const results = await lookup(url.hostname, { all: true });
  if (results.length === 0 || results.some((entry) => isPrivateOrMetadataIp(entry.address))) {
    throw new Error("Webhook host resolves to a blocked address.");
  }
  return url;
}

export async function postWebhook(rawUrl: string, body: unknown) {
  const url = await assertPublicHttpsUrl(rawUrl);
  const response = await fetchWithTimeout(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    redirect: "manual",
  });
  if (response.status >= 300 && response.status < 400) {
    throw new Error("Webhook redirects are not allowed.");
  }
  if (!response.ok) throw new Error("Webhook delivery failed.");
}
