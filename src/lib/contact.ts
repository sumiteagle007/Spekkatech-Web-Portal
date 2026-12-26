export const interestOptions = [
  "Healthcare technology & RCM",
  "Artificial intelligence",
  "Enterprise software",
  "Intelligent automation",
  "Digital transformation",
  "Cloud & infrastructure",
  "Data engineering & analytics",
  "HR technology",
  "Custom applications",
  "Technology consulting",
  "Something else",
] as const;

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  message: string;
  /** Honeypot. Real visitors leave this empty. */
  website?: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d][\d\s().-]{6,24}$/;

export function isValidContactEmail(email: string) {
  const value = email.trim();
  return emailPattern.test(value) && value.length <= 160;
}

function fieldText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function validateContact(input: Partial<ContactPayload> | Record<string, unknown>): ContactErrors {
  const errors: ContactErrors = {};
  const name = fieldText(input.name);
  const email = fieldText(input.email);
  const company = fieldText(input.company);
  const phone = fieldText(input.phone);
  const interest = fieldText(input.interest);
  const message = fieldText(input.message);

  if (name.length < 2) errors.name = "Enter your name.";
  else if (name.length > 120) errors.name = "Name is too long.";

  if (!emailPattern.test(email)) errors.email = "Enter a valid business email.";
  else if (email.length > 160) errors.email = "Email is too long.";

  if (company.length < 2) errors.company = "Enter your company name.";
  else if (company.length > 160) errors.company = "Company name is too long.";

  if (phone && !phonePattern.test(phone)) errors.phone = "Enter a valid phone number, or leave this blank.";

  if (!interestOptions.includes(interest as (typeof interestOptions)[number])) {
    errors.interest = "Choose an area of interest.";
  }

  if (message.length < 20) errors.message = "Tell us a little more. At least 20 characters.";
  else if (message.length > 4000) errors.message = "Please keep the description under 4,000 characters.";

  return errors;
}

/** Default inbox when CONTACT_TO_EMAIL is unset. Not a secret. */
export const DEFAULT_CONTACT_TO_EMAIL = "sumit.chowdhary@spekkatech.com";

export function contactRecipient() {
  const configured = process.env.CONTACT_TO_EMAIL?.trim();
  return configured || DEFAULT_CONTACT_TO_EMAIL;
}

export function contactEmailConfigured() {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim() &&
      (process.env.CONTACT_OTP_SECRET?.trim().length ?? 0) >= 32,
  );
}

export function contactDeliveryConfigured() {
  return contactEmailConfigured();
}
