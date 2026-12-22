import { contactEmailConfigured, isValidContactEmail } from "@/lib/contact";
import { clientKey, rateLimited, sameOriginWrite } from "@/lib/contact-guard";
import { createOtpChallenge, sendOtpEmail } from "@/lib/contact-otp";

export async function POST(request: Request) {
  if (!sameOriginWrite(request)) {
    return Response.json({ ok: false, message: "This request could not be accepted." }, { status: 403 });
  }

  if (rateLimited(`otp:${clientKey(request)}`, 5)) {
    return Response.json(
      { ok: false, message: "Too many verification codes from this connection. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: { email?: string; website?: string };
  try {
    body = (await request.json()) as { email?: string; website?: string };
  } catch {
    return Response.json({ ok: false, message: "The verification request could not be read." }, { status: 400 });
  }

  if (body.website) {
    return Response.json({ ok: false, message: "The verification request could not be accepted." }, { status: 400 });
  }

  const email = body.email?.trim() ?? "";
  if (!isValidContactEmail(email)) {
    return Response.json(
      { ok: false, message: "Please correct the highlighted fields.", errors: { email: "Enter a valid business email." } },
      { status: 400 },
    );
  }

  if (rateLimited(`otp-email:${email.toLowerCase()}`, 3)) {
    return Response.json(
      { ok: false, message: "Too many verification codes for this email. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  if (!contactEmailConfigured()) {
    return Response.json(
      {
        ok: false,
        code: "unavailable",
        message:
          "Enquiries cannot be delivered yet. The contact channel for this site has not been connected. Your message was not sent.",
      },
      { status: 503 },
    );
  }

  const { otp, challenge } = createOtpChallenge(email);
  try {
    await sendOtpEmail(email, otp);
  } catch {
    return Response.json(
      {
        ok: false,
        message: "The verification code could not be sent. Please try again.",
      },
      { status: 502 },
    );
  }

  return Response.json({
    ok: true,
    challenge,
    message: "We sent a verification code to your email. Enter it below to send your enquiry.",
  });
}
