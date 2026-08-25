import { z } from "zod/v4";

export const userRoleSchema = z.enum(["client", "technician", "admin"]);
export const onboardingStatusSchema = z.enum([
  "not_started",
  "pending_phone_verification",
  "pending_review",
  "under_review",
  "approved",
  "rejected",
  "needs_correction",
]);
export const accountStatusSchema = z.enum([
  "pending_verification",
  "active",
  "inactive",
  "suspended",
]);
export const paymentPreferenceSchema = z.enum(["cash", "wallet", "card"]);
export const availabilityStatusSchema = z.enum(["offline", "online", "busy", "away"]);
export const workingHoursSchema = z.record(
  z.string(),
  z.array(
    z.object({
      start: z.string().min(1),
      end: z.string().min(1),
    }),
  ),
);

export const sendOtpSchema = z.object({
  phone: z.string().min(8),
});

export const verifyOtpSchema = z.object({
  phone: z.string().min(8),
  code: z.string().length(6),
  verificationToken: z.string().min(1),
});

export const registerUserSchema = z.object({
  role: userRoleSchema,
  full_name: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email().optional().or(z.literal("")),
  password: z.string().min(8).optional(),
  verificationToken: z.string().min(1),
  payment_preference: paymentPreferenceSchema.optional(),
  home_location: z.string().optional(),
  home_latitude: z.number().optional(),
  home_longitude: z.number().optional(),
  service_area: z.string().optional(),
  profession: z.string().optional(),
  specialty: z.string().optional(),
  years_of_experience: z.number().int().min(0).optional(),
  bio: z.string().optional(),
  national_id_front_url: z.string().url().optional(),
  national_id_back_url: z.string().url().optional(),
  license_card_url: z.string().url().optional(),
  working_hours: workingHoursSchema.optional(),
});

export const approveTechnicianSchema = z.object({
  decision: z.enum(["approved", "rejected", "needs_correction"]),
  reason: z.string().optional(),
  reviewed_by: z.number().int().positive().optional(),
});

export type SendOtpInput = z.infer<typeof sendOtpSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type RegisterUserInput = z.infer<typeof registerUserSchema>;
export type ApproveTechnicianInput = z.infer<typeof approveTechnicianSchema>;
