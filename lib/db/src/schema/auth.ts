import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const userRoleEnum = pgEnum("user_role", ["client", "technician", "admin"]);
export const onboardingStatusEnum = pgEnum("onboarding_status", [
  "not_started",
  "pending_phone_verification",
  "pending_review",
  "under_review",
  "approved",
  "rejected",
  "needs_correction",
]);
export const accountStatusEnum = pgEnum("account_status", [
  "pending_verification",
  "active",
  "inactive",
  "suspended",
]);
export const paymentPreferenceEnum = pgEnum("payment_preference", [
  "cash",
  "wallet",
  "card",
]);
export const availabilityStatusEnum = pgEnum("availability_status", [
  "offline",
  "online",
  "busy",
  "away",
]);
export const adminRoleEnum = pgEnum("admin_role", [
  "super_admin",
  "operations_admin",
  "support_admin",
  "verification_admin",
]);

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  full_name: text("full_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  password_hash: text("password_hash"),
  role: userRoleEnum("role").notNull().default("client"),
  account_status: accountStatusEnum("account_status").notNull().default("pending_verification"),
  onboarding_status: onboardingStatusEnum("onboarding_status")
    .notNull()
    .default("not_started"),
  is_phone_verified: boolean("is_phone_verified").notNull().default(false),
  is_active: boolean("is_active").notNull().default(true),
  payment_preference: paymentPreferenceEnum("payment_preference").default("cash"),
  home_location: text("home_location"),
  home_latitude: doublePrecision("home_latitude"),
  home_longitude: doublePrecision("home_longitude"),
  service_area: text("service_area"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
  approved_by: integer("approved_by"),
});

export const technicianProfilesTable = pgTable("technician_profiles", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id").notNull(),
  profession: text("profession"),
  specialty: text("specialty"),
  years_of_experience: integer("years_of_experience"),
  bio: text("bio"),
  national_id_front_url: text("national_id_front_url"),
  national_id_back_url: text("national_id_back_url"),
  license_card_url: text("license_card_url"),
  working_hours: jsonb("working_hours").default({}),
  availability_status: availabilityStatusEnum("availability_status")
    .notNull()
    .default("offline"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const adminsTable = pgTable("admins", {
  id: serial("id").primaryKey(),
  full_name: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  password_hash: text("password_hash").notNull(),
  role: adminRoleEnum("role").notNull().default("operations_admin"),
  permissions: text("permissions").array().default([]),
  mfa_enabled: boolean("mfa_enabled").notNull().default(false),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

export const loginLogsTable = pgTable("login_logs", {
  id: serial("id").primaryKey(),
  user_id: integer("user_id"),
  admin_id: integer("admin_id"),
  event: text("event").notNull(),
  ip_address: text("ip_address"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

export const availabilityAuditLogsTable = pgTable("availability_audit_logs", {
  id: serial("id").primaryKey(),
  technician_id: integer("technician_id").notNull(),
  previous_status: availabilityStatusEnum("previous_status").notNull(),
  new_status: availabilityStatusEnum("new_status").notNull(),
  changed_by: integer("changed_by"),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(usersTable).omit({
  id: true,
  created_at: true,
  updated_at: true,
});
export const insertTechnicianProfileSchema = createInsertSchema(technicianProfilesTable).omit({
  id: true,
  created_at: true,
  updated_at: true,
});
export const insertAdminSchema = createInsertSchema(adminsTable).omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export type UserRole = "client" | "technician" | "admin";
export type OnboardingStatus =
  | "not_started"
  | "pending_phone_verification"
  | "pending_review"
  | "under_review"
  | "approved"
  | "rejected"
  | "needs_correction";
export type PaymentPreference = "cash" | "wallet" | "card";
export type User = typeof usersTable.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type TechnicianProfile = typeof technicianProfilesTable.$inferSelect;
export type InsertTechnicianProfile = z.infer<typeof insertTechnicianProfileSchema>;
export type Admin = typeof adminsTable.$inferSelect;
export type InsertAdmin = z.infer<typeof insertAdminSchema>;
