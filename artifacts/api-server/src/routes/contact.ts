import { Router } from "express";
import nodemailer from "nodemailer";
import { db, contactMessagesTable } from "@workspace/db";
import { insertContactMessageSchema } from "@workspace/db";

const router = Router();

const CONTACT_TO = process.env.CONTACT_TO_EMAIL || "Info@UpNexa-eg.com";

async function sendContactEmail(payload: {
  name: string;
  email: string;
  company?: string | null;
  message: string;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) {
    return { sent: false as const, reason: "smtp_not_configured" };
  }

  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const from = process.env.SMTP_FROM || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const body = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Company: ${payload.company || "-"}`,
    "",
    payload.message,
  ].join("\n");

  await transporter.sendMail({
    from,
    to: CONTACT_TO,
    replyTo: payload.email,
    subject: `[UpNexa Contact] ${payload.name}`,
    text: body,
  });

  return { sent: true as const };
}

router.post("/contact", async (req, res) => {
  const parsed = insertContactMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  try {
    await db.insert(contactMessagesTable).values(parsed.data);
  } catch {
    res.status(500).json({ error: "Failed to store message" });
    return;
  }

  let email: { sent: boolean; reason?: string } = { sent: false, reason: "skipped" };
  try {
    email = await sendContactEmail(parsed.data);
  } catch {
    email = { sent: false, reason: "smtp_send_failed" };
  }

  res.status(201).json({ ok: true, email });
});

export default router;
