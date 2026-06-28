const MAIL_BRIDGE_URL =
  import.meta.env.VITE_MAIL_BRIDGE_URL ?? "/mail-bridge.php";
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL ?? "info@junglejourneys.co.bw";
const FROM_EMAIL =
  import.meta.env.VITE_FROM_EMAIL ?? "notifications@junglejourneys.co.bw";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendMailViaBridge(options: {
  subject: string;
  text: string;
  html: string;
  replyTo: string;
}): Promise<void> {
  const response = await fetch(MAIL_BRIDGE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      to: CONTACT_EMAIL,
      from: FROM_EMAIL,
      replyTo: options.replyTo,
      subject: options.subject,
      text: options.text,
      html: options.html,
    }).toString(),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success !== true) {
    throw new Error(result.message ?? `Failed to send email (${response.status})`);
  }
}

export interface ContactEmailPayload {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  preferredContact: string;
}

export async function sendContactEmailViaBridge(payload: ContactEmailPayload): Promise<void> {
  const preferredContactLabel =
    payload.preferredContact === "whatsapp"
      ? "WhatsApp"
      : payload.preferredContact.charAt(0).toUpperCase() + payload.preferredContact.slice(1);

  const subject = payload.subject
    ? `[Contact Form] ${payload.subject}`
    : `[Contact Form] Message from ${payload.name}`;

  const text = [
    "New contact form submission",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    `Preferred contact: ${preferredContactLabel}`,
    payload.subject ? `Subject: ${payload.subject}` : null,
    "",
    "Message:",
    payload.message,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <h2>New contact form submission</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></p>
    ${payload.phone ? `<p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>` : ""}
    <p><strong>Preferred contact:</strong> ${preferredContactLabel}</p>
    ${payload.subject ? `<p><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>` : ""}
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(payload.message).replace(/\n/g, "<br>")}</p>
  `;

  await sendMailViaBridge({ subject, text, html, replyTo: payload.email });
}

const INTEREST_LABELS: Record<string, string> = {
  budget: "Budget Safari",
  custom: "Custom Safari",
  "day-trips": "Day Trips",
  corporate: "Corporate Group",
};

const DESTINATION_LABELS: Record<string, string> = {
  okavango: "Okavango Delta",
  chobe: "Chobe National Park",
  moremi: "Moremi Game Reserve",
  khwai: "Khwai Concession",
};

const GROUP_SIZE_LABELS: Record<string, string> = {
  "1-2": "1-2 people",
  "3-4": "3-4 people",
  "5-8": "5-8 people",
  "9+": "9+ people",
};

export interface EnquiryEmailPayload {
  fullName: string;
  email: string;
  phone: string;
  groupSize: string;
  preferredDates: string;
  interests: string[];
  destinations: string[];
  specialNotes: string;
  sendGuide: boolean;
}

export async function sendEnquiryEmailViaBridge(payload: EnquiryEmailPayload): Promise<void> {
  const interests =
    payload.interests.map((value) => INTEREST_LABELS[value] ?? value).join(", ") || "Not specified";
  const destinations =
    payload.destinations.map((value) => DESTINATION_LABELS[value] ?? value).join(", ") ||
    "Not specified";
  const groupSize =
    GROUP_SIZE_LABELS[payload.groupSize] ?? (payload.groupSize || "Not specified");

  const subject = `[Safari Enquiry] ${payload.fullName}`;

  const text = [
    "New safari enquiry",
    "",
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone/WhatsApp: ${payload.phone}` : null,
    `Group size: ${groupSize}`,
    payload.preferredDates ? `Preferred dates: ${payload.preferredDates}` : null,
    `Safari interests: ${interests}`,
    `Destinations: ${destinations}`,
    `Send preparation guide: ${payload.sendGuide ? "Yes" : "No"}`,
    payload.specialNotes ? "" : null,
    payload.specialNotes ? "Special notes:" : null,
    payload.specialNotes || null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const html = `
    <h2>New safari enquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.fullName)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></p>
    ${payload.phone ? `<p><strong>Phone/WhatsApp:</strong> ${escapeHtml(payload.phone)}</p>` : ""}
    <p><strong>Group size:</strong> ${escapeHtml(groupSize)}</p>
    ${payload.preferredDates ? `<p><strong>Preferred dates:</strong> ${escapeHtml(payload.preferredDates)}</p>` : ""}
    <p><strong>Safari interests:</strong> ${escapeHtml(interests)}</p>
    <p><strong>Destinations:</strong> ${escapeHtml(destinations)}</p>
    <p><strong>Send preparation guide:</strong> ${payload.sendGuide ? "Yes" : "No"}</p>
    ${
      payload.specialNotes
        ? `<p><strong>Special notes:</strong></p><p>${escapeHtml(payload.specialNotes).replace(/\n/g, "<br>")}</p>`
        : ""
    }
  `;

  await sendMailViaBridge({ subject, text, html, replyTo: payload.email });
}
