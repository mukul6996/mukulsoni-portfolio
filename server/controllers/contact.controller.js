import { sendAutoReply, sendContactEmail } from "../services/mail.service.js";

/**
 * Handles POST /api/contact — notifies owner and sends visitor auto-reply.
 */
export async function submitContact(req, res) {
  const { name, email, message } = req.contact;

  try {
    await sendContactEmail({ name, email, message });
    await sendAutoReply({ name, email });

    return res.status(200).json({
      success: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error("[contact] Failed to send email:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send email.",
    });
  }
}
