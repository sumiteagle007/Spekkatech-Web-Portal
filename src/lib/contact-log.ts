import { createHash, randomUUID } from "node:crypto";

type ContactLog = {
  route: string;
  outcome: string;
  status: number;
  requestId: string;
  emailHash?: string;
  deliveryStatus?: number;
  detail?: string;
};

export function requestId(request: Request) {
  return request.headers.get("x-amz-cf-id")?.trim() || randomUUID();
}

export function hashEmail(email: string) {
  return createHash("sha256").update(email.trim().toLowerCase()).digest("hex").slice(0, 16);
}

/** Structured contact logs. Never include OTP, challenge MAC, cookies, or API keys. */
export function logContact(entry: ContactLog) {
  console.info(
    JSON.stringify({
      ts: new Date().toISOString(),
      ...entry,
    }),
  );
}
