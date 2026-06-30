import type { ContactPayload } from "./mail";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, "").trim();
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  data: ContactPayload;
}

export function validateContact(body: unknown): ValidationResult {
  const input = (body ?? {}) as Record<string, unknown>;
  const name = sanitize(input.name);
  const email = sanitize(input.email);
  const message = sanitize(input.message);

  const errors: string[] = [];

  if (!name) errors.push("Name is required.");

  if (!email) {
    errors.push("Email is required.");
  } else if (!EMAIL_REGEX.test(email)) {
    errors.push("Please provide a valid email address.");
  }

  if (!message) errors.push("Message is required.");

  return {
    valid: errors.length === 0,
    errors,
    data: { name, email, message },
  };
}
