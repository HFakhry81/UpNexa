import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { Section, SectionHeading } from '@/components/primitives/Section';
import { Reveal } from '@/components/primitives/Reveal';
import { supabase } from '@/lib/supabaseClient';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const SOCIAL_PLACEHOLDERS = ['LinkedIn', 'X', 'GitHub', 'Instagram'] as const;

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const company = String(data.get('company') || '').trim() || null;
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    try {
      if (!supabase) {
        setStatus('error');
        setErrorMessage('The contact form is not configured for delivery yet. Please try again later.');
        return;
      }
      const { error } = await supabase
        .from('contact_messages')
        .insert([{ name, email, company, message }]);

      if (error) throw error;

      setStatus('success');
      form.reset();
    } catch (err: any) {
      console.error('Supabase error:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Failed to send message. Please try again.');
    }
  }

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title={<>Let's talk about what you're building.</>}
        description="Tell us about your project, your business, or your questions. We're online-first and the contact form is the fastest way to reach us."
      />

      <div className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_1.4fr]">
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-4xl border border-ink-200/80 bg-ink-50/60 p-8 dark:border-white/10 dark:bg-white/[0.04]">
            <div>
              <h3 className="text-xl font-bold text-ink-900 dark:text-white">Reach us directly</h3>
              <p className="mt-3 text-pretty leading-relaxed text-ink-500 dark:text-ink-300">
                We're an online-only company without a physical office or phone number yet. A
                company email and additional channels will follow as we grow.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-ink-200/80 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider text-ink-400">Email</div>
                  <div className="text-sm font-semibold text-ink-800 dark:text-ink-100">hello@upnexa.com</div>
                  <div className="mt-0.5 text-[11px] text-ink-400">Available after launch</div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Follow us</div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SOCIAL_PLACEHOLDERS.map((label) => (
                  <span key={label} className="chip">
                    {label}
                    <span className="rounded-full bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                      Soon
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <form
            onSubmit={handleSubmit}
            className="rounded-4xl border border-ink-200/80 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-white/[0.04]"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" htmlFor="name" required>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Jane Doe"
                  className={inputClass}
                />
              </Field>
              <Field label="Email" htmlFor="email" required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="jane@company.com"
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Company" htmlFor="company" optional>
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company name (optional)"
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Message" htmlFor="message" required>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your project or question..."
                  className={`${inputClass} resize-none`}
                />
              </Field>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send message
                </>
              )}
            </button>

            <AnimatePresence>
              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
                  role="status"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Thank you — your message has been received. We'll be in touch soon.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-500/15 dark:text-red-300"
                  role="alert"
                >
                  <AlertCircle className="h-4 w-4" />
                  {errorMessage}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

const inputClass =
  'w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-ink-400 dark:focus:border-brand-400/60';

function Field({
  label,
  htmlFor,
  required,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink-700 dark:text-ink-200">
        {label}
        {required && <span className="ml-0.5 text-brand-600">*</span>}
        {optional && <span className="ml-1 text-xs font-normal text-ink-400">(optional)</span>}
      </label>
      {children}
    </div>
  );
}