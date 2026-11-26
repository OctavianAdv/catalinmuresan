import "server-only";
import nodemailer from "nodemailer";

/** Trimite o notificare pe email dacă SMTP_* e configurat în .env. Întoarce false dacă nu e. */
export async function notify(m: { name: string; email: string; topic: string; message: string; lang: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !CONTACT_TO) return false;
  const port = Number(SMTP_PORT || 465);
  const t = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
  });
  await t.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: CONTACT_TO,
    replyTo: `${m.name} <${m.email}>`,
    subject: `Mesaj nou de pe site: ${m.topic || "contact"} — ${m.name}`,
    text: `${m.message}\n\n— ${m.name} <${m.email}> · ${m.topic} · limba: ${m.lang}`,
  });
  return true;
}
