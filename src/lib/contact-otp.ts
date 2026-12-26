import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

import { fetchWithTimeout } from "@/lib/outbound-fetch";
import { registerChallenge } from "@/lib/otp-store";

const OTP_TTL_MS = 10 * 60 * 1000;
const OTP_DIGITS = 6;
export const OTP_COOKIE = "spekka_otp";

type ChallengePayload = {
  email: string;
  exp: number;
  nonce: string;
  mac: string;
};

export function otpSecret() {
  return process.env.CONTACT_OTP_SECRET?.trim() ?? "";
}

export function otpSecretConfigured() {
  return otpSecret().length >= 32;
}

function sign(email: string, otp: string, exp: number, nonce: string) {
  return createHmac("sha256", otpSecret()).update(`${email}|${otp}|${exp}|${nonce}`).digest("hex");
}

function cookieMac(nonce: string, exp: number) {
  return createHmac("sha256", otpSecret()).update(`cookie|${nonce}|${exp}`).digest("hex");
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function parseChallenge(challenge: string): ChallengePayload | null {
  if (!challenge) return null;
  try {
    const payload = JSON.parse(Buffer.from(challenge, "base64url").toString("utf8")) as ChallengePayload;
    if (
      typeof payload.email !== "string" ||
      typeof payload.exp !== "number" ||
      typeof payload.nonce !== "string" ||
      typeof payload.mac !== "string"
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function createOtpChallenge(email: string) {
  if (!otpSecretConfigured()) {
    throw new Error("OTP secret is not configured.");
  }
  const normalized = email.trim().toLowerCase();
  const otp = String(randomInt(0, 10 ** OTP_DIGITS)).padStart(OTP_DIGITS, "0");
  const exp = Date.now() + OTP_TTL_MS;
  const nonce = randomBytes(16).toString("hex");
  const mac = sign(normalized, otp, exp, nonce);
  const challenge = Buffer.from(JSON.stringify({ email: normalized, exp, nonce, mac } satisfies ChallengePayload)).toString(
    "base64url",
  );
  registerChallenge(nonce, exp);
  return { otp, challenge, expiresAt: exp, nonce };
}

export function createOtpCookie(nonce: string, exp: number, secure: boolean) {
  const value = `${nonce}.${exp}.${cookieMac(nonce, exp)}`;
  const parts = [
    `${OTP_COOKIE}=${value}`,
    "Path=/api/contact",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${Math.max(1, Math.ceil((exp - Date.now()) / 1000))}`,
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export function clearOtpCookie(secure: boolean) {
  const parts = [`${OTP_COOKIE}=`, "Path=/api/contact", "HttpOnly", "SameSite=Strict", "Max-Age=0"];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export function cookieMatchesChallenge(request: Request, nonce: string, exp: number) {
  if (!otpSecretConfigured()) return false;
  const header = request.headers.get("cookie") ?? "";
  const match = header
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${OTP_COOKIE}=`));
  if (!match) return false;
  const value = match.slice(OTP_COOKIE.length + 1);
  const [cookieNonce, cookieExp, mac] = value.split(".");
  if (!cookieNonce || !cookieExp || !mac) return false;
  if (cookieNonce !== nonce || Number(cookieExp) !== exp) return false;
  return safeEqual(mac, cookieMac(nonce, exp));
}

export function verifyOtpChallenge(email: string, otp: string, challenge: string) {
  if (!otpSecretConfigured()) return false;
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedOtp = otp.trim();
  if (!/^\d{6}$/.test(normalizedOtp) || !challenge) return false;

  const payload = parseChallenge(challenge);
  if (!payload) return false;
  if (payload.email !== normalizedEmail || payload.exp < Date.now()) return false;

  const expected = sign(normalizedEmail, normalizedOtp, payload.exp, payload.nonce);
  return safeEqual(payload.mac, expected);
}

export async function sendOtpEmail(email: string, otp: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    throw new Error("Contact delivery is not configured.");
  }

  const response = await fetchWithTimeout("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [email.trim()],
      subject: "Your Spekka Technologies verification code",
      text: [
        `Your verification code is ${otp}.`,
        "",
        "It expires in 10 minutes. If you did not request this, you can ignore this email.",
      ].join("\n"),
    }),
    redirect: "error",
  });
  if (!response.ok) throw new Error("OTP delivery failed.");
  return response.status;
}

export function requestIsSecure(request: Request) {
  const proto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (proto) return proto === "https";
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}
