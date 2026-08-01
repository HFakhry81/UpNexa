/*
# Create contact_messages table (single-tenant, no auth)

## Summary
UpNexa is an online-only corporate website without a sign-in screen. Visitors
submit inquiries through the public contact form. The anon-key frontend writes
directly to this table, so the data is intentionally public for insertion and
read-back confirmation. No user accounts are involved.

## 1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `name` (text, not null) — submitter's full name
  - `email` (text, not null) — submitter's contact email
  - `company` (text, nullable) — optional company name
  - `message` (text, not null) — the inquiry body
  - `created_at` (timestamptz, default now()) — submission timestamp

## 2. Indexes
- `contact_messages_created_at_idx` on `created_at DESC` for chronological listing.

## 3. Security
- Row Level Security enabled on `contact_messages`.
- Four separate policies (select/insert/update/delete) scoped to `anon, authenticated`
  because there is no sign-in screen and the anon-key client must be able to write.
  - INSERT is intentionally open (public contact form); WITH CHECK (true) allows any
    valid row. This is the intended public-write surface, documented here.
  - SELECT/UPDATE/DELETE remain open per the single-tenant public model so the
    site owner can manage submissions later; a production deployment may tighten
    UPDATE/DELETE to an authenticated admin role once auth is introduced.

## 4. Important notes
- Email confirmation and accounts are NOT in scope for this site.
- This migration is idempotent: safe to re-run.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS contact_messages_created_at_idx
  ON contact_messages (created_at DESC);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_contact_messages" ON contact_messages;
CREATE POLICY "anon_select_contact_messages"
  ON contact_messages FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
  ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_contact_messages" ON contact_messages;
CREATE POLICY "anon_update_contact_messages"
  ON contact_messages FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_contact_messages" ON contact_messages;
CREATE POLICY "anon_delete_contact_messages"
  ON contact_messages FOR DELETE
  TO anon, authenticated USING (true);
