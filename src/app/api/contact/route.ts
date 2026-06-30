import { NextResponse } from "next/server";
import { sendContactEmails } from "@/lib/server/mail";
import { validateContact } from "@/lib/server/validateContact";

// Nodemailer needs the Node.js runtime (not Edge).
export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const { valid, errors, data } = validateContact(body);

  if (!valid) {
    return NextResponse.json(
      { success: false, message: errors.join(" "), errors },
      { status: 400 },
    );
  }

  try {
    await sendContactEmails(data);
    return NextResponse.json({
      success: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    return NextResponse.json(
      { success: false, message: "Unable to send email." },
      { status: 500 },
    );
  }
}
