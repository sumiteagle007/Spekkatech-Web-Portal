import {
  contactDeliveryConfigured,
  contactRecipient,
  validateContact,
  type ContactPayload,
} from "@/lib/contact";
import { clientKey, rateLimited, sameOriginWrite } from "@/lib/contact-guard";
import { verifyOtpChallenge } from "@/lib/contact-otp";

type ContactRequest = Partial<ContactPayload> & {
  otp?: string;
  challenge?: string;
};

async function sendEmail(payload: ContactPayload, summary: string) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = contactRecipient();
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
      to: [to],
      reply_to: payload.email,
      subject: `Website enquiry from ${payload.name} at ${payload.company}`,
      text: summary,
    }),
  });
  if (!response.ok) throw new Error("Email delivery failed.");
}

async function sendWebhook(payload: ContactPayload) {
  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhook) return;

  const url = new URL(webhook);
  if (url.protocol !== "https:") {
    throw new Error("Webhook must use HTTPS.");
  }
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ source: "spekka-website", ...payload, website: undefined }),
  });
  if (!response.ok) throw new Error("Webhook delivery failed.");
}

async function deliver(payload: ContactPayload) {
  const summary = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company}`,
    `Phone: ${payload.phone || "Not provided"}`,
    `Area of interest: ${payload.interest}`,
    "",
    payload.message,
  ].join("\n");

  await sendEmail(payload, summary);
  await sendWebhook(payload);
}

export async function POST(request: Request) {
  if (!sameOriginWrite(request)) {
    return Response.json({ ok: false, message: "This request could not be accepted." }, { status: 403 });
  }

  if (rateLimited(`contact:${clientKey(request)}`, 5)) {
    return Response.json(
      { ok: false, message: "Too many enquiries from this connection. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: ContactRequest;
  try {
    body = (await request.json()) as ContactRequest;
  } catch {
    return Response.json({ ok: false, message: "The enquiry could not be read." }, { status: 400 });
  }

  if (body.website) {
    return Response.json({ ok: false, message: "The enquiry could not be accepted." }, { status: 400 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 400 });
  }

  if (!contactDeliveryConfigured()) {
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

  const email = body.email!.trim();
  const otp = body.otp?.trim() ?? "";
  const challenge = body.challenge?.trim() ?? "";
  if (!otp || !challenge || !verifyOtpChallenge(email, otp, challenge)) {
    return Response.json(
      {
        ok: false,
        message: "Enter the verification code sent to your email before submitting this enquiry.",
        errors: { otp: "Enter the 6-digit verification code." },
      },
      { status: 400 },
    );
  }

  const payload: ContactPayload = {
    name: body.name!.trim(),
    email,
    company: body.company!.trim(),
    phone: body.phone?.trim() ?? "",
    interest: body.interest!.trim(),
    message: body.message!.trim(),
  };

  try {
    await deliver(payload);
  } catch {
    return Response.json(
      {
        ok: false,
        message: "The enquiry could not be delivered. Please try again, or use another contact method if one is listed.",
      },
      { status: 502 },
    );
  }

  return Response.json({
    ok: true,
    message: "Thank you. Your enquiry has been received and the Spekka Technologies team will follow up.",
  });
}
