"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ctaClass } from "@/components/ui/cta";
import { productDemoPrefill } from "@/content/products";
import { interestOptions, validateContact, type ContactErrors, type ContactPayload } from "@/lib/contact";
import { cn } from "@/lib/utils";

const empty: ContactPayload = {
  name: "",
  email: "",
  company: "",
  phone: "",
  interest: "",
  message: "",
  website: "",
};

type FormErrors = ContactErrors & { otp?: string };

export function ContactForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const id = useId();
  const searchParams = useSearchParams();
  const prefill = productDemoPrefill(searchParams.get("product"));
  const [values, setValues] = useState<ContactPayload>(() => ({
    ...empty,
    interest: prefill?.interest ?? "",
    message: prefill?.message ?? "",
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [otp, setOtp] = useState("");
  const [challenge, setChallenge] = useState("");
  const [otpEmail, setOtpEmail] = useState("");

  const dark = tone === "dark";
  const awaitingOtp = Boolean(challenge);
  const fieldClass = cn(
    "h-12 rounded-xl px-3.5 text-base md:text-[0.9375rem]",
    dark && "border-white/15 bg-white/[0.04] text-white placeholder:text-fog",
  );

  function update<K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (key === "email" && typeof value === "string" && value.trim().toLowerCase() !== otpEmail) {
      setChallenge("");
      setOtp("");
      setOtpEmail("");
    }
  }

  async function requestOtp() {
    const response = await fetch("/api/contact/otp", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: values.email, website: values.website }),
    });
    const data = (await response.json()) as {
      ok?: boolean;
      message?: string;
      errors?: FormErrors;
      challenge?: string;
    };
    if (!response.ok || !data.ok || !data.challenge) {
      setErrors(data.errors ?? {});
      setStatus("error");
      setMessage(data.message ?? "The verification code could not be sent. Your message was not delivered.");
      return false;
    }
    setChallenge(data.challenge);
    setOtpEmail(values.email.trim().toLowerCase());
    setOtp("");
    setStatus("idle");
    setMessage(data.message ?? "We sent a verification code to your email.");
    return true;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      if (!challenge || values.email.trim().toLowerCase() !== otpEmail) {
        await requestOtp();
        return;
      }

      if (!/^\d{6}$/.test(otp.trim())) {
        setErrors({ otp: "Enter the 6-digit verification code." });
        setStatus("error");
        setMessage("Enter the verification code sent to your email before submitting this enquiry.");
        return;
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, otp: otp.trim(), challenge }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; errors?: FormErrors };
      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "The enquiry could not be sent. Your message was not delivered.");
        return;
      }
      setStatus("success");
      setMessage(data.message ?? "Thank you. Your enquiry has been received.");
      setValues(empty);
      setOtp("");
      setChallenge("");
      setOtpEmail("");
    } catch {
      setStatus("error");
      setMessage("The enquiry could not be sent. Check your connection and try again. Your message was not delivered.");
    }
  }

  async function resendOtp() {
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      return;
    }
    setStatus("submitting");
    setMessage("");
    try {
      await requestOtp();
    } catch {
      setStatus("error");
      setMessage("The verification code could not be sent. Check your connection and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-name`} label="Name" error={errors.name} dark={dark}>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={fieldClass}
          />
        </Field>
        <Field id={`${id}-email`} label="Business email" error={errors.email} dark={dark}>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={fieldClass}
          />
        </Field>
        <Field id={`${id}-company`} label="Company" error={errors.company} dark={dark}>
          <Input
            id={`${id}-company`}
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            aria-invalid={Boolean(errors.company)}
            className={fieldClass}
          />
        </Field>
        <Field id={`${id}-phone`} label="Phone number" optional error={errors.phone} dark={dark}>
          <Input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={fieldClass}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id={`${id}-interest`} label="Area of interest" error={errors.interest} dark={dark}>
            <Select
              value={values.interest || null}
              onValueChange={(value) => update("interest", typeof value === "string" ? value : "")}
            >
              <SelectTrigger
                id={`${id}-interest`}
                aria-invalid={Boolean(errors.interest)}
                className={cn(fieldClass, "w-full justify-between data-[size=default]:h-12")}
              >
                <SelectValue placeholder="Select an area" />
              </SelectTrigger>
              <SelectContent alignItemWithTrigger={false} className="max-h-72">
                {interestOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id={`${id}-message`} label="Project description" error={errors.message} dark={dark}>
            <Textarea
              id={`${id}-message`}
              name="message"
              rows={5}
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              className={cn(fieldClass, "min-h-36 py-3")}
            />
          </Field>
        </div>
        {awaitingOtp && (
          <div className="sm:col-span-2">
            <Field id={`${id}-otp`} label="Verification code" error={errors.otp} dark={dark}>
              <Input
                id={`${id}-otp`}
                name="otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                aria-invalid={Boolean(errors.otp)}
                className={fieldClass}
              />
            </Field>
          </div>
        )}
      </div>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </label>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "submitting"} className={ctaClass({ size: "lg", className: "disabled:opacity-70" })}>
          {status === "submitting" ? "Sending…" : awaitingOtp ? "Verify and send enquiry" : "Send verification code"}
        </button>
        {awaitingOtp && (
          <button
            type="button"
            disabled={status === "submitting"}
            onClick={() => void resendOtp()}
            className={cn("text-sm underline-offset-4 hover:underline", dark ? "text-fog" : "text-brand-slate")}
          >
            Resend code
          </button>
        )}
        <p className={cn("text-sm", dark ? "text-fog" : "text-brand-slate")}>
          We email a verification code before sending your enquiry.
        </p>
      </div>

      <div aria-live="polite" className="mt-4 min-h-6">
        {message && (
          <p
            role={status === "error" ? "alert" : "status"}
            className={cn(
              "text-sm leading-relaxed",
              status === "success" ? (dark ? "text-aqua" : "text-brand-teal") : status === "idle" ? (dark ? "text-aqua" : "text-brand-teal") : "text-destructive",
            )}
          >
            {message}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  optional,
  dark,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={cn("text-sm", dark ? "text-white" : "text-ink")}>
        {label}
        {optional && <span className={cn("font-normal", dark ? "text-fog" : "text-brand-slate")}>Optional</span>}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
