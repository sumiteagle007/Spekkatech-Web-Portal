import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

const OTP_TTL_MS = 10 * 60 * 1000;
const OTP_DIGITS = 6;

type ChallengePayload = {
  email: string;
  exp: number;
  nonce: string;
  mac: string;
};

function otpSecret() {
  return process.env.RESEND_API_KEY?.trim() ?? "";
}

function sign(email: string, otp: string, exp: number, nonce: string) {
  return createHmac("sha256", otpSecret()).update(`${email}|${otp}|${exp}|${nonce}`).digest("hex");
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function createOtpChallenge(email: string) {
  const normalized = email.trim().toLowerCase();
  const otp = String(randomInt(0, 10 ** OTP_DIGITS)).padStart(OTP_DIGITS, "0");
  const exp = Date.now() + OTP_TTL_MS;
  const nonce = randomInt(1_000_000_000).toString(36);
  const mac = sign(normalized, otp, exp, nonce);
  const challenge = Buffer.from(JSON.stringify({ email: normalized, exp, nonce, mac } satisfies ChallengePayload)).toString(
    "base64url",
  );
  return { otp, challenge, expiresAt: exp };
}

export function verifyOtpChallenge(email: string, otp: string, challenge: string) {
  if (!otpSecret()) return false;
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedOtp = otp.trim();
  if (!/^\d{6}$/.test(normalizedOtp) || !challenge) return false;

  let payload: ChallengePayload;
  try {
    payload = JSON.parse(Buffer.from(challenge, "base64url").toString("utf8")) as ChallengePayload;
  } catch {
    return false;
  }

  if (
    typeof payload.email !== "string" ||
    typeof payload.exp !== "number" ||
    typeof payload.nonce !== "string" ||
    typeof payload.mac !== "string"
  ) {
    return false;
  }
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

  const response = await fetch("https://api.resend.com/emails", {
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
  });
  if (!response.ok) throw new Error("OTP delivery failed.");
}
