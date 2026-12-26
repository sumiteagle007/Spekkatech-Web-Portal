import {
  contactDeliveryConfigured,
  contactRecipient,
  validateContact,
  type ContactPayload,
} from "@/lib/contact";
import { clientKey, optionalString, rateLimited, readJsonObject, sameOriginWrite } from "@/lib/contact-guard";
import { hashEmail, logContact, requestId } from "@/lib/contact-log";
import {
  clearOtpCookie,
  cookieMatchesChallenge,
  parseChallenge,
  requestIsSecure,
  verifyOtpChallenge,
} from "@/lib/contact-otp";
import { fetchWithTimeout } from "@/lib/outbound-fetch";
import { consumeChallenge, markDelivered, recordFailedAttempt, releaseFailedConsume } from "@/lib/otp-store";
import { postWebhook } from "@/lib/webhook";

function stripControls(value: string) {
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
}

async function sendEmail(payload: ContactPayload, summary: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = contactRecipient();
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
      to: [to],
      reply_to: payload.email,
      subject: `Website enquiry from ${stripControls(payload.name)} at ${stripControls(payload.company)}`,
      text: summary,
    }),
    redirect: "error",
  });
  if (!response.ok) throw new Error("Email delivery failed.");
  return response.status;
}

async function sendWebhook(payload: ContactPayload) {
  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhook) return;
  await postWebhook(webhook, { source: "spekka-website", ...payload, website: undefined });
}

function successResponse(secure: boolean) {
  return Response.json(
    {
      ok: true,
      message: "Thank you. Your enquiry has been received and the Spekka Technologies team will follow up.",
    },
    { headers: { "set-cookie": clearOtpCookie(secure) } },
  );
}

export async function POST(request: Request) {
  const id = requestId(request);
  const secure = requestIsSecure(request);

  try {
    if (!sameOriginWrite(request)) {
      logContact({ route: "contact", outcome: "origin_denied", status: 403, requestId: id });
      return Response.json({ ok: false, message: "This request could not be accepted." }, { status: 403 });
    }

    if (rateLimited(`contact:${clientKey(request)}`, 5)) {
      logContact({ route: "contact", outcome: "rate_limited_ip", status: 429, requestId: id });
      return Response.json(
        { ok: false, message: "Too many enquiries from this connection. Please wait a few minutes and try again." },
        { status: 429 },
      );
    }

    const parsed = await readJsonObject(request);
    if (!parsed.ok) {
      logContact({ route: "contact", outcome: "invalid_body", status: parsed.status, requestId: id });
      return Response.json({ ok: false, message: parsed.message }, { status: parsed.status });
    }

    const website = optionalString(parsed.body, "website");
    const otpValue = optionalString(parsed.body, "otp");
    const challengeValue = optionalString(parsed.body, "challenge");
    const name = optionalString(parsed.body, "name");
    const emailValue = optionalString(parsed.body, "email");
    const company = optionalString(parsed.body, "company");
    const phone = optionalString(parsed.body, "phone");
    const interest = optionalString(parsed.body, "interest");
    const messageValue = optionalString(parsed.body, "message");
    if (
      website === null ||
      otpValue === null ||
      challengeValue === null ||
      name === null ||
      emailValue === null ||
      company === null ||
      phone === null ||
      interest === null ||
      messageValue === null
    ) {
      logContact({ route: "contact", outcome: "invalid_types", status: 400, requestId: id });
      return Response.json({ ok: false, message: "The enquiry could not be read." }, { status: 400 });
    }

    if (website) {
      return Response.json({ ok: false, message: "The enquiry could not be accepted." }, { status: 400 });
    }

    const errors = validateContact({
      name,
      email: emailValue,
      company,
      phone,
      interest,
      message: messageValue,
    });
    if (Object.keys(errors).length > 0) {
      return Response.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 400 });
    }

    if (!contactDeliveryConfigured()) {
      logContact({ route: "contact", outcome: "unconfigured", status: 503, requestId: id });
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

    const email = emailValue.trim();
    const otp = otpValue.trim();
    const challenge = challengeValue.trim();
    const payloadChallenge = parseChallenge(challenge);
    const emailHash = hashEmail(email);

    if (!otp || !challenge || !payloadChallenge || !cookieMatchesChallenge(request, payloadChallenge.nonce, payloadChallenge.exp)) {
      logContact({ route: "contact", outcome: "otp_rejected", status: 400, requestId: id, emailHash });
      return Response.json(
        {
          ok: false,
          message: "Enter the verification code sent to your email before submitting this enquiry.",
          errors: { otp: "Enter the 6-digit verification code." },
        },
        { status: 400 },
      );
    }

    const verified = verifyOtpChallenge(email, otp, challenge);
    if (!verified) {
      const attempt = recordFailedAttempt(payloadChallenge.nonce, payloadChallenge.exp);
      logContact({
        route: "contact",
        outcome: attempt === "locked" ? "otp_locked" : "otp_mismatch",
        status: 400,
        requestId: id,
        emailHash,
      });
      return Response.json(
        {
          ok: false,
          message:
            attempt === "locked"
              ? "This verification code is no longer valid. Request a new code and try again."
              : "Enter the verification code sent to your email before submitting this enquiry.",
          errors: { otp: "Enter the 6-digit verification code." },
        },
        { status: 400 },
      );
    }

    const consumed = consumeChallenge(payloadChallenge.nonce, payloadChallenge.exp);
    if (consumed === "delivered") {
      logContact({ route: "contact", outcome: "retry_already_delivered", status: 200, requestId: id, emailHash });
      return successResponse(secure);
    }
    if (consumed !== "ok") {
      logContact({ route: "contact", outcome: "otp_reused", status: 400, requestId: id, emailHash });
      return Response.json(
        {
          ok: false,
          message: "This verification code is no longer valid. Request a new code and try again.",
          errors: { otp: "Enter the 6-digit verification code." },
        },
        { status: 400 },
      );
    }

    const payload: ContactPayload = {
      name: name.trim(),
      email,
      company: company.trim(),
      phone: phone.trim(),
      interest: interest.trim(),
      message: messageValue.trim(),
    };

    const summary = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Company: ${payload.company}`,
      `Phone: ${payload.phone || "Not provided"}`,
      `Area of interest: ${payload.interest}`,
      "",
      payload.message,
    ].join("\n");

    try {
      const deliveryStatus = await sendEmail(payload, summary);
      markDelivered(payloadChallenge.nonce, payloadChallenge.exp);
      logContact({
        route: "contact",
        outcome: "mail_sent",
        status: 200,
        requestId: id,
        emailHash,
        deliveryStatus,
      });
    } catch {
      releaseFailedConsume(payloadChallenge.nonce);
      logContact({ route: "contact", outcome: "mail_failed", status: 502, requestId: id, emailHash });
      return Response.json(
        {
          ok: false,
          message: "The enquiry could not be delivered. Please try again, or use another contact method if one is listed.",
        },
        { status: 502 },
      );
    }

    try {
      await sendWebhook(payload);
    } catch {
      logContact({ route: "contact", outcome: "webhook_failed", status: 200, requestId: id, emailHash });
    }

    return successResponse(secure);
  } catch {
    logContact({ route: "contact", outcome: "unexpected_error", status: 400, requestId: id });
    return Response.json({ ok: false, message: "The enquiry could not be read." }, { status: 400 });
  }
}
