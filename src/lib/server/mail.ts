import nodemailer from "nodemailer";

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

function createTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    throw new Error(
      "Missing EMAIL_USER or EMAIL_PASS environment variables.",
    );
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      // Gmail App Passwords are shown with spaces; strip them just in case.
      pass: pass.replace(/\s/g, ""),
    },
  });
}

function getRecipient() {
  return process.env.RECIPIENT_EMAIL || process.env.EMAIL_USER;
}

export async function sendContactEmails({ name, email, message }: ContactPayload) {
  const transporter = createTransporter();
  const recipient = getRecipient();

  const ownerText = [
    "Name:",
    name,
    "",
    "Email:",
    email,
    "",
    "-----------------------------------",
    "",
    "Message:",
    "",
    message,
  ].join("\n");

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: recipient,
    replyTo: email,
    subject: "New Portfolio Contact",
    text: ownerText,
  });

  const autoReplyText = [
    `Hi ${name},`,
    "",
    "Thank you for contacting me.",
    "",
    "I've received your message and will get back to you as soon as possible.",
    "",
    "Regards,",
    "",
    "Mukul Soni",
    "Web & Mobile Developer",
  ].join("\n");

  await transporter.sendMail({
    from: `"Mukul Soni" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Thanks for reaching out!",
    text: autoReplyText,
  });
}
