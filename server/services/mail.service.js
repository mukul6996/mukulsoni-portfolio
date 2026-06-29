import { createMailTransporter, getRecipientEmail } from "../config/mail.config.js";

/**
 * Sends the portfolio owner a notification when someone submits the contact form.
 */
export async function sendContactEmail({ name, email, message }) {
  const transporter = createMailTransporter();
  const recipient = getRecipientEmail();

  const text = [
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
    text,
  });
}

/**
 * Sends an automatic confirmation email to the visitor.
 */
export async function sendAutoReply({ name, email }) {
  const transporter = createMailTransporter();

  const text = [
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
    text,
  });
}
