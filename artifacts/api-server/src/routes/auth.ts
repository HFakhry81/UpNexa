import crypto from "node:crypto";
import { eq } from "drizzle-orm";
import { Router } from "express";
import { db, technicianProfilesTable, usersTable } from "@workspace/db";
import {
  approveTechnicianSchema,
  registerUserSchema,
  sendOtpSchema,
  verifyOtpSchema,
} from "@workspace/api-zod";

const router = Router();
const otpCodes = new Map<string, string>();

const normalizedPhone = (phone: string) => phone.trim();

router.post("/auth/send-otp", (req, res) => {
  const parsed = sendOtpSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid phone number" });
    return;
  }

  const phone = normalizedPhone(parsed.data.phone);
  const code = String(Math.floor(100000 + Math.random() * 900000));
  otpCodes.set(phone, code);

  res.json({ ok: true, phone, code });
});

router.post("/auth/verify-otp", (req, res) => {
  const parsed = verifyOtpSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid OTP payload" });
    return;
  }

  const phone = normalizedPhone(parsed.data.phone);
  const storedCode = otpCodes.get(phone);

  if (!storedCode || storedCode !== parsed.data.code) {
    res.status(401).json({ error: "Invalid or expired OTP code" });
    return;
  }

  otpCodes.delete(phone);
  res.json({
    ok: true,
    verificationToken: crypto.randomUUID(),
    phone,
  });
});

router.post("/auth/register", async (req, res) => {
  const parsed = registerUserSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid registration payload" });
    return;
  }

  const { role, verificationToken, password, ...rest } = parsed.data;

  if (!verificationToken || verificationToken.length < 1) {
    res.status(400).json({ error: "A valid verification token is required" });
    return;
  }

  const [createdUser] = await db
    .insert(usersTable)
    .values({
      ...rest,
      role,
      password_hash: password ? crypto.createHash("sha256").update(password).digest("hex") : null,
      account_status: role === "technician" ? "pending_verification" : "active",
      onboarding_status:
        role === "technician" ? "pending_phone_verification" : "approved",
      is_phone_verified: true,
      is_active: role !== "admin",
    })
    .returning({ id: usersTable.id });

  if (role === "technician") {
    await db.insert(technicianProfilesTable).values({
      user_id: createdUser.id,
      profession: rest.profession ?? null,
      specialty: rest.specialty ?? null,
      years_of_experience: rest.years_of_experience ?? null,
      bio: rest.bio ?? null,
      national_id_front_url: rest.national_id_front_url ?? null,
      national_id_back_url: rest.national_id_back_url ?? null,
      license_card_url: rest.license_card_url ?? null,
      working_hours: rest.working_hours ?? {},
    });
  }

  res.status(201).json({ ok: true, userId: createdUser.id, role, status: "created" });
});

router.get("/auth/technicians/pending", async (_req, res) => {
  const pendingTechnicians = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.role, "technician"));

  res.json({ ok: true, technicians: pendingTechnicians });
});

router.post("/auth/technicians/:id/approval", async (req, res) => {
  const parsed = approveTechnicianSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid approval payload" });
    return;
  }

  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "Invalid technician id" });
    return;
  }

  await db
    .update(usersTable)
    .set({
      onboarding_status: parsed.data.decision,
      account_status: parsed.data.decision === "approved" ? "active" : "pending_verification",
      approved_by: parsed.data.reviewed_by ?? null,
      is_active: parsed.data.decision === "approved",
    })
    .where(eq(usersTable.id, id));

  res.json({ ok: true, decision: parsed.data.decision });
});

export default router;
