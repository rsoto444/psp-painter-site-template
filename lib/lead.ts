// Quote form rules, shared by the browser and the server so both check the same things.

export const CONTACT_METHODS = ["call", "text", "email"] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

/** Seconds a person needs at least to fill the form. Faster = almost certainly a bot. */
export const MIN_SECONDS_TO_SUBMIT = 2;

/** Hidden field real people never see. Anything typed in it marks the post as spam. */
export const HONEYPOT_FIELD = "company_website";

export type LeadInput = {
  name: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  details: string;
  contactMethod: string;
  smsConsent: boolean;
  smsConsentText: string;
};

export type FieldErrors = Partial<Record<keyof LeadInput, string>>;

const MAX = { name: 120, phone: 40, email: 200, location: 120, service: 120, details: 4000 };

export function validateLead(input: LeadInput, serviceNames: string[]): FieldErrors {
  const errors: FieldErrors = {};
  const name = input.name.trim();
  const digits = input.phone.replace(/\D/g, "");
  const email = input.email.trim();

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > MAX.name) errors.name = "That name is too long.";

  if (!input.phone.trim()) errors.phone = "Please enter a phone number so we can reach you.";
  else if (digits.length < 10 || digits.length > 15) errors.phone = "Please enter a 10-digit phone number, including area code.";

  if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > MAX.email))
    errors.email = "Please check the email address, or leave it blank.";

  if (input.location.length > MAX.location) errors.location = "Please shorten the city or zip.";
  if (input.service && !serviceNames.includes(input.service)) errors.service = "Please pick a service from the list.";
  if (input.details.length > MAX.details) errors.details = "Please shorten the project details.";
  if (input.contactMethod && !CONTACT_METHODS.includes(input.contactMethod as ContactMethod))
    errors.contactMethod = "Please pick call, text or email.";
  if (input.contactMethod === "email" && !email) errors.email = "You picked email, so please enter an email address.";

  return errors;
}
