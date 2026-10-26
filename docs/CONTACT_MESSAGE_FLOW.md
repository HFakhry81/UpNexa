# UpNexa contact / Send Message flow

## Public contact surfaces
- Website form: `/contact` (Send message)
- Company email only: `Info@UpNexa-eg.com` (mailto)
- No phone, no physical office address

## Path A — Supabase (primary for reading messages)
1. Browser loads `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`
2. Form inserts a row into `contact_messages` (`name`, `email`, `company`, `message`)
3. Read messages in the Supabase Table Editor for `contact_messages`

Required (frontend build/runtime):
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Also ensure the anon key may `insert` into `contact_messages` (RLS policy).

## Path B — API + optional email
1. Browser POSTs to `${VITE_API_URL}/contact`
2. API stores the same payload in Postgres `contact_messages`
3. If SMTP env is set, API emails `CONTACT_TO_EMAIL` (default `Info@UpNexa-eg.com`)

Required for API store:
- `DATABASE_URL`
- `VITE_API_URL` on the frontend (should include `/api` suffix as used elsewhere)

Required for email delivery:
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- Optional: `SMTP_SECURE`, `SMTP_FROM`, `CONTACT_TO_EMAIL`

If SMTP is missing, the API still returns 201 after DB insert and reports `email.sent: false`.

## Success rule in the UI
The form succeeds if **either** Supabase insert **or** API POST succeeds. If neither is configured, the user sees the configuration error.
