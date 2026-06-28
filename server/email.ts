import nodemailer from "nodemailer";
import type { Contact } from "./storage";

const smtpHost = process.env.SMTP_HOST ?? "mail.junglejourneys.co.bw";
const smtpPort = parseInt(process.env.SMTP_PORT ?? "465", 10);
const smtpUser = process.env.SMTP_USER ?? "notifications@junglejourneys.co.bw";
const smtpPass = process.env.SMTP_PASS ?? "";
const contactRecipient = process.env.CONTACT_EMAIL ?? "info@junglejourneys.co.bw";
const mailBridgeUrl =
  process.env.MAIL_BRIDGE_URL ?? "https://junglejourneys.co.bw/mail-bridge.php";
const mailBridgeToken = process.env.MAIL_BRIDGE_TOKEN ?? "";

function getTransporter() {
  return nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
    tls: {
      servername: smtpHost,
      rejectUnauthorized: true,
    },
  });
}

function buildEmailContent(contact: Contact) {
  const preferredContactLabel =
    contact.preferredContact === "whatsapp"
      ? "WhatsApp"
      : contact.preferredContact.charAt(0).toUpperCase() + contact.preferredContact.slice(1);

  const subject = contact.subject
    ? `[Contact Form] ${contact.subject}`
    : `[Contact Form] Message from ${contact.name}`;

  const text = [
    "New contact form submission",
    "",
    `Name: ${contact.name}`,
    `Email: ${contact.email}`,
    contact.phone ? `Phone: ${contact.phone}` : null,
    `Preferred contact: ${preferredContactLabel}`,
    contact.subject ? `Subject: ${contact.subject}` : null,
    "",
    "Message:",
    contact.message,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <h2>New contact form submission</h2>
    <p><strong>Name:</strong> ${escapeHtml(contact.name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a></p>
    ${contact.phone ? `<p><strong>Phone:</strong> ${escapeHtml(contact.phone)}</p>` : ""}
    <p><strong>Preferred contact:</strong> ${preferredContactLabel}</p>
    ${contact.subject ? `<p><strong>Subject:</strong> ${escapeHtml(contact.subject)}</p>` : ""}
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(contact.message).replace(/\n/g, "<br>")}</p>
  `;

  return { subject, text, html };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendViaBridge(contact: Contact): Promise<void> {
  const { subject, text, html } = buildEmailContent(contact);

  const body = new URLSearchParams({
    to: contactRecipient,
    from: smtpUser,
    replyTo: contact.email,
    subject,
    text,
    html,
  });

  if (mailBridgeToken) {
    body.set("token", mailBridgeToken);
  }

  const response = await fetch(mailBridgeUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json, text/plain, */*",
      Origin: "https://junglejourneys.co.bw",
      Referer: "https://junglejourneys.co.bw/contact",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    },
    body: body.toString(),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success !== true) {
    throw new Error(result.message ?? `Mail bridge failed with status ${response.status}`);
  }
}

async function sendViaSmtp(contact: Contact): Promise<void> {
  if (!smtpPass) {
    throw new Error("SMTP_PASS not configured");
  }

  const transporter = getTransporter();
  const { subject, text, html } = buildEmailContent(contact);

  await transporter.sendMail({
    from: `"Jungle Journeys Website" <${smtpUser}>`,
    to: contactRecipient,
    replyTo: contact.email,
    subject,
    text,
    html,
  });
}

export async function sendContactEmail(contact: Contact): Promise<void> {
  if (mailBridgeUrl) {
    try {
      await sendViaBridge(contact);
      return;
    } catch (bridgeError) {
      console.warn("Mail bridge failed, trying SMTP:", bridgeError);
    }
  }

  await sendViaSmtp(contact);
}
