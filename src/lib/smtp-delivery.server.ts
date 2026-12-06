import nodemailer from "nodemailer";
import { smtpTransportConfigured } from "./smtp-delivery-policy";

type TicketAttachment = { filename: string; content: string };

/**
 * ONLY APPROVED mail reaches this function. DB approval/claim is checked
 * separately before constructing or sending an SMTP envelope.
 * Never called by tests: no external messages are sent during CI.
 */
export async function sendTicketEmailViaSmtp(message: {
  to: string; subject: string; html: string; attachments: TicketAttachment[];
}): Promise<void> {
  const env = process.env;
  if (!smtpTransportConfigured(env))
    throw new Error("Approved SMTP provider is not configured");
  const port = Number(env["FESTIICE_SMTP_PORT"]);
  const transporter = nodemailer.createTransport({
    host: env["FESTIICE_SMTP_HOST"],
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: {
      user: env["FESTIICE_SMTP_USERNAME"],
      pass: env["FESTIICE_SMTP_PASSWORD"],
    },
    tls: { minVersion: "TLSv1.2", rejectUnauthorized: true },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  try {
    const result = await transporter.sendMail({
      from: env["FESTIICE_TICKET_FROM_EMAIL"],
      to: message.to,
      subject: message.subject,
      html: message.html,
      attachments: message.attachments.map(entry => ({
        filename: entry.filename,
        content: Buffer.from(entry.content, "base64"),
        contentDisposition: "attachment" as const,
      })),
    });
    if (result.rejected.length || !result.accepted.includes(message.to))
      throw new Error("SMTP recipient was not accepted");
  } finally {
    transporter.close();
  }
}
