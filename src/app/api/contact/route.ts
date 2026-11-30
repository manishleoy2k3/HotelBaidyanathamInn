import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  mobile?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() || "";
  const mobile = body.mobile?.trim() || "";
  const email = body.email?.trim() || "";
  const subject = body.subject?.trim() || "";
  const message = body.message?.trim() || "";

  if (!name || !mobile || !subject || !message) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please fill in all required fields (Name, Mobile, Subject, Message).",
      },
      { status: 400 }
    );
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || user;

  if (!host || !user || !pass || !toEmail) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Email delivery is not configured on the server yet. Please call reception directly at +91 99422 88364.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE === "true",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: email || undefined,
      subject: `[Hotel Baidyanatham Inn Enquiry] ${subject}`,
      text: [
        `Name: ${name}`,
        `Mobile: ${mobile}`,
        `Email: ${email || "Not provided"}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({
      ok: true,
      message:
        "Thank you for your enquiry. Our reception team will contact you shortly.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Failed to send enquiry email. Please call reception directly at +91 99422 88364.",
      },
      { status: 500 }
    );
  }
}
