import nodemailer from "nodemailer";

/**
 * Creates a reusable Nodemailer transporter using Gmail SMTP.
 * Credentials are loaded from environment variables only.
 */
export function createMailTransporter() {
  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error(
      "Missing EMAIL_USER or EMAIL_PASS. Copy server/.env.example to server/.env and set your Gmail App Password.",
    );
  }

  const normalizedPassword = EMAIL_PASS.replace(/\s/g, "");

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: normalizedPassword,
    },
  });
}

export function getRecipientEmail() {
  return process.env.RECIPIENT_EMAIL || process.env.EMAIL_USER;
}
