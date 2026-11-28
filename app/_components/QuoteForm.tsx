"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CONTACT_METHODS, HONEYPOT_FIELD, validateLead, type FieldErrors, type LeadInput } from "@/lib/lead";

type Props = {
  services: string[];
  defaultService?: string;
  phoneDisplay: string;
  phoneTel: string;
  smsConsent: { show: boolean; text: string };
  demoNotice: boolean;
  heading?: string;
  /** Heading level for the form title, to keep heading order right on each page. */
  headingLevel?: 2 | 3;
};

const EMPTY: LeadInput = {
  name: "", phone: "", email: "", location: "", service: "", details: "",
  contactMethod: "call", smsConsent: false, smsConsentText: "",
};

const UTM_KEY = "psp_utm";

function readUtm(): Record<string, string> {
  const fromUrl: Record<string, string> = {};
  try {
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (k.startsWith("utm_")) fromUrl[k] = v;
    });
    if (Object.keys(fromUrl).length) {
      sessionStorage.setItem(UTM_KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    return JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}");
  } catch {
    return fromUrl;
  }
}

export default function QuoteForm({
  services, defaultService = "", phoneDisplay, phoneTel, smsConsent, demoNotice,
  heading = "Get a free quote", headingLevel = 2,
}: Props) {
  const router = useRouter();
  const [values, setValues] = useState<LeadInput>({ ...EMPTY, service: defaultService });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed" | "demo">("idle");
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const errorSummary = useRef<HTMLDivElement>(null);
  const failBox = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    readUtm(); // remember UTM tags from the landing page for later submits
  }, []);

  const set = <K extends keyof LeadInput>(key: K, value: LeadInput[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateLead(values, services);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => errorSummary.current?.focus());
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          smsConsent: smsConsent.show ? values.smsConsent : false,
          smsConsentText: smsConsent.show ? smsConsent.text : "",
          [HONEYPOT_FIELD]: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
          pageUrl: window.location.href,
          utm: readUtm(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        router.push("/thank-you");
        return;
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        requestAnimationFrame(() => errorSummary.current?.focus());
        return;
      }
      setStatus(data.error === "demo_not_sent" ? "demo" : "failed");
    } catch {
      setStatus("failed");
    }
    requestAnimationFrame(() => failBox.current?.focus());
  }

  const H = headingLevel === 3 ? "h3" : "h2";
  const errorList = Object.entries(errors).filter(([, msg]) => msg) as [keyof LeadInput, string][];
  const fieldProps = (key: keyof LeadInput) => ({
    id: `q-${key}`,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `q-${key}-error` : undefined,
  });
  const fieldError = (key: keyof LeadInput) =>
    errors[key] ? (
      <p className="field-error" id={`q-${key}-error`}>
        {errors[key]}
      </p>
    ) : null;

  return (
    <div className="quote-form-wrap" id="quote">
      <H className="quote-form-title">{heading}</H>
      {demoNotice && (
        <p className="notice notice-demo" role="note">
          Demo: form submissions are not sent.
        </p>
      )}
      <form className="quote-form" onSubmit={onSubmit} noValidate>
        {errorList.length > 0 && (
          <div className="notice notice-error" ref={errorSummary} tabIndex={-1} role="alert">
            <p>Please fix {errorList.length === 1 ? "this" : "these"} before sending:</p>
            <ul>
              {errorList.map(([key, msg]) => (
                <li key={key}>
                  <a href={`#q-${key}`}>{msg}</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="field">
          <label htmlFor="q-name">
            Name <span className="req">(required)</span>
          </label>
          <input {...fieldProps("name")} type="text" autoComplete="name" required value={values.name} onChange={(e) => set("name", e.target.value)} />
          {fieldError("name")}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="q-phone">
              Phone <span className="req">(required)</span>
            </label>
            <input {...fieldProps("phone")} type="tel" autoComplete="tel" inputMode="tel" required value={values.phone} onChange={(e) => set("phone", e.target.value)} />
            {fieldError("phone")}
          </div>
          <div className="field">
            <label htmlFor="q-email">Email</label>
            <input {...fieldProps("email")} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} />
            {fieldError("email")}
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="q-location">City or zip</label>
            <input {...fieldProps("location")} type="text" autoComplete="postal-code" value={values.location} onChange={(e) => set("location", e.target.value)} />
            {fieldError("location")}
          </div>
          <div className="field">
            <label htmlFor="q-service">Service needed</label>
            <select {...fieldProps("service")} value={values.service} onChange={(e) => set("service", e.target.value)}>
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value="Not sure yet">Not sure yet</option>
            </select>
            {fieldError("service")}
          </div>
        </div>

        <div className="field">
          <label htmlFor="q-details">Project details</label>
          <textarea {...fieldProps("details")} rows={4} value={values.details} onChange={(e) => set("details", e.target.value)} placeholder="Rooms or areas, rough size, timing, anything else we should know" />
          {fieldError("details")}
        </div>

        <fieldset className="field" aria-describedby={errors.contactMethod ? "q-contactMethod-error" : undefined}>
          <legend>Best way to reach you</legend>
          <div className="radio-row">
            {CONTACT_METHODS.map((m) => (
              <label key={m} className="radio">
                <input type="radio" name="contactMethod" value={m} checked={values.contactMethod === m} onChange={() => set("contactMethod", m)} />
                {m === "call" ? "Call" : m === "text" ? "Text" : "Email"}
              </label>
            ))}
          </div>
          {fieldError("contactMethod")}
        </fieldset>

        {smsConsent.show && (
          <div className="field checkbox">
            <input id="q-smsConsent" type="checkbox" name="smsConsent" checked={values.smsConsent} onChange={(e) => set("smsConsent", e.target.checked)} />
            <label htmlFor="q-smsConsent">
              {smsConsent.text} <span className="req">(optional)</span>
            </label>
          </div>
        )}

        {/* Spam trap. Hidden from people and screen readers. */}
        <div className="hp" aria-hidden="true">
          <label htmlFor={`q-${HONEYPOT_FIELD}`}>Leave this empty</label>
          <input ref={honeypot} id={`q-${HONEYPOT_FIELD}`} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send my quote request"}
        </button>

        <div aria-live="polite">
          {status === "failed" && (
            <div className="notice notice-error" ref={failBox} tabIndex={-1}>
              <p>
                Sorry, your request did not go through. Please call us at{" "}
                <a href={`tel:${phoneTel}`}>{phoneDisplay}</a> and we will take your details by phone.
              </p>
            </div>
          )}
          {status === "demo" && (
            <div className="notice notice-demo" ref={failBox} tabIndex={-1}>
              <p>Demo: form submissions are not sent. On a live site this request would go straight to the business.</p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
