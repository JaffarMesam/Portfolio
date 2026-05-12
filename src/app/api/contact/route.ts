import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
};

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const escape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  // Honeypot — bots will fill this hidden field. Humans won't.
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim() || "New contact form message";
  const message = (body.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Please fill in your name, email, and message." },
      { status: 400 }
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "That email address doesn't look right." },
      { status: 400 }
    );
  }
  if (message.length > 5000) {
    return NextResponse.json(
      { ok: false, error: "Message is too long (max 5,000 characters)." },
      { status: 400 }
    );
  }

  const user = process.env.GMAIL_USER;
  const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  const to = process.env.CONTACT_TO_EMAIL || user;

  if (!user || !pass || !to) {
    console.error(
      "[contact] Missing env vars: GMAIL_USER / GMAIL_APP_PASSWORD / CONTACT_TO_EMAIL"
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email is not configured on the server. Please contact me directly via email.",
      },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const html = `
    <div style="font-family:Inter,system-ui,sans-serif;line-height:1.6;color:#111;max-width:600px;">
      <h2 style="margin:0 0 16px;color:#0f766e;">New portfolio contact form message</h2>
      <table style="border-collapse:collapse;width:100%;">
        <tr><td style="padding:8px 12px;background:#f6f8fa;width:120px;font-weight:600;">Name</td><td style="padding:8px 12px;">${escape(name)}</td></tr>
        <tr><td style="padding:8px 12px;background:#f6f8fa;font-weight:600;">Email</td><td style="padding:8px 12px;"><a href="mailto:${escape(email)}">${escape(email)}</a></td></tr>
        <tr><td style="padding:8px 12px;background:#f6f8fa;font-weight:600;">Subject</td><td style="padding:8px 12px;">${escape(subject)}</td></tr>
      </table>
      <h3 style="margin:24px 0 8px;">Message</h3>
      <div style="padding:16px;background:#f6f8fa;border-left:4px solid #14b8a6;white-space:pre-wrap;border-radius:4px;">${escape(message)}</div>
      <p style="margin-top:24px;color:#6b7280;font-size:12px;">Sent from your portfolio website's contact form.</p>
    </div>
  `;

  const text =
    `New portfolio contact form message\n\n` +
    `Name:    ${name}\n` +
    `Email:   ${email}\n` +
    `Subject: ${subject}\n\n` +
    `Message:\n${message}\n`;

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] sendMail failed:", err);
    const reason =
      err instanceof Error && err.message.includes("Invalid login")
        ? "Server email credentials are incorrect. Please double-check your Gmail App Password."
        : "Something went wrong while sending. Please try again, or email me directly.";
    return NextResponse.json({ ok: false, error: reason }, { status: 500 });
  }
}
