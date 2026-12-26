import { contactEmailConfigured, isValidContactEmail } from "@/lib/contact";
import { clientKey, optionalString, rateLimited, readJsonObject, sameOriginWrite } from "@/lib/contact-guard";
import { hashEmail, logContact, requestId } from "@/lib/contact-log";
import { createOtpChallenge, createOtpCookie, requestIsSecure, sendOtpEmail } from "@/lib/contact-otp";

export async function POST(request: Request) {
  const id = requestId(request);

  try {
    if (!sameOriginWrite(request)) {
      logContact({ route: "otp", outcome: "origin_denied", status: 403, requestId: id });
      return Response.json({ ok: false, message: "This request could not be accepted." }, { status: 403 });
    }

    if (rateLimited(`otp:${clientKey(request)}`, 5)) {
      logContact({ route: "otp", outcome: "rate_limited_ip", status: 429, requestId: id });
      return Response.json(
        { ok: false, message: "Too many verification codes from this connection. Please wait a few minutes and try again." },
        { status: 429 },
      );
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      logContact({ route: "otp", outcome: "invalid_body", status: parsed.status, requestId: id });
      return Response.json({ ok: false, message: parsed.message }, { status: parsed.status });
    }

    const website = optionalString(parsed.body, "website");
    const emailValue = optionalString(parsed.body, "email");
    if (website === null || emailValue === null) {
      logContact({ route: "otp", outcome: "invalid_types", status: 400, requestId: id });
      return Response.json({ ok: false, message: "The verification request could not be read." }, { status: 400 });
    }

    if (website) {
      return Response.json({ ok: false, message: "The verification request could not be accepted." }, { status: 400 });
    }

    const email = emailValue.trim();
    if (!isValidContactEmail(email)) {
      return Response.json(
        { ok: false, message: "Please correct the highlighted fields.", errors: { email: "Enter a valid business email." } },
        { status: 400 },
      );
    }

    if (rateLimited(`otp-email:${email.toLowerCase()}`, 3)) {
      logContact({
        route: "otp",
        outcome: "rate_limited_email",
        status: 429,
        requestId: id,
        emailHash: hashEmail(email),
      });
      return Response.json(
        { ok: false, message: "Too many verification codes for this email. Please wait a few minutes and try again." },
        { status: 429 },
      );
    }

    if (!contactEmailConfigured()) {
      logContact({ route: "otp", outcome: "unconfigured", status: 503, requestId: id, emailHash: hashEmail(email) });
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

    const { otp, challenge, expiresAt, nonce } = createOtpChallenge(email);
    try {
      const deliveryStatus = await sendOtpEmail(email, otp);
      logContact({
        route: "otp",
        outcome: "sent",
        status: 200,
        requestId: id,
        emailHash: hashEmail(email),
        deliveryStatus,
      });
    } catch {
      logContact({
        route: "otp",
        outcome: "delivery_failed",
        status: 502,
        requestId: id,
        emailHash: hashEmail(email),
      });
      return Response.json(
        {
          ok: false,
          message: "The verification code could not be sent. Please try again.",
        },
        { status: 502 },
      );
    }

    return Response.json(
      {
        ok: true,
        challenge,
        message: "We sent a verification code to your email. Enter it below to send your enquiry.",
      },
      {
        headers: {
          "set-cookie": createOtpCookie(nonce, expiresAt, requestIsSecure(request)),
        },
      },
    );
  } catch {
    logContact({ route: "otp", outcome: "unexpected_error", status: 400, requestId: id });
    return Response.json({ ok: false, message: "The verification request could not be read." }, { status: 400 });
  }
}
