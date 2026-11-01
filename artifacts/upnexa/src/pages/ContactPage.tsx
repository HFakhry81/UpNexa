import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CircleCheck as CheckCircle2, CircleAlert as AlertCircle, Share2, Globe } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { CONTACT_FORM_HASH, SocialBrandLinks } from '@/components/SocialBrandLinks';

const CONTACT_EMAIL = 'Info@UpNexa-eg.com';

function apiBase(): string | null {
  const raw = import.meta.env.VITE_API_URL as string | undefined;
  if (!raw) return null;
  return raw.replace(/\/$/, '');
}

export function ContactPage() {
  const { t, lang } = useLang();
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.location.hash !== `#${CONTACT_FORM_HASH}`) return;
    const timer = window.setTimeout(() => {
      const root = document.getElementById(CONTACT_FORM_HASH);
      root?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      root?.querySelector<HTMLElement>('input, textarea, button')?.focus({ preventScroll: true });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(t.contact.errorName);
      setStatus('error');
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!emailOk) {
      setError(t.contact.errorEmail);
      setStatus('error');
      return;
    }

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim() || null,
      message: form.message.trim(),
    };

    setStatus('sending');
    try {
      let supabaseOk = false;
      let apiOk = false;

      // Lazy-load Supabase so the marketing homepage never pays for the SDK.
      const { supabase } = await import('@/lib/supabaseClient');
      if (supabase) {
        const { error: dbError } = await supabase.from('contact_messages').insert(payload);
        if (dbError) throw dbError;
        supabaseOk = true;
      }

      const base = apiBase();
      if (base) {
        try {
          const res = await fetch(`${base}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: payload.name,
              email: payload.email,
              company: payload.company ?? undefined,
              message: payload.message,
            }),
          });
          if (res.ok) {
            apiOk = true;
          } else if (!supabaseOk) {
            const body = await res.json().catch(() => ({}));
            throw new Error(body?.error || `API ${res.status}`);
          }
        } catch (err) {
          if (!supabaseOk) throw err;
        }
      }

      if (!supabaseOk && !apiOk) {
        setError(t.contact.errorConfig);
        setStatus('error');
        return;
      }

      setStatus('success');
      setForm({ name: '', email: '', company: '', message: '' });
    } catch {
      setError(t.contact.errorGeneric);
      setStatus('error');
    }
  };

  return (
    <main className="overflow-x-hidden pt-28 sm:pt-32">
      <section className="relative isolate pb-16">
        <div className="aurora-wrap" aria-hidden="true">
          <div className="aurora aurora-1" />
          <div className="aurora aurora-3" />
        </div>
        <div className="container-px relative">
          <div className="mx-auto max-w-3xl text-center">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="badge-soon"
            >
              {t.contact.eyebrow}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 text-4xl font-extrabold page-title leading-[1.618] tracking-tight text-ink-900 dark:text-white sm:text-5xl"
            >
              {t.contact.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 dark:text-ink-300"
            >
              {t.contact.desc}
            </motion.p>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-px">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.4fr_1fr]">
            <motion.div
              id={CONTACT_FORM_HASH}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="scroll-mt-28 rounded-3xl border border-ink-200/80 bg-white p-7 shadow-soft dark:border-white/10 dark:bg-white/[0.03] sm:p-9"
            >
              {status === 'success' ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <p className="mt-5 max-w-sm text-lg font-medium text-ink-900 dark:text-white">{t.contact.success}</p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-6 rounded-full border border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-600 transition-colors hover:bg-ink-100 dark:border-white/20 dark:text-ink-300 dark:hover:bg-white/5"
                  >
                    {t.contact.send}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={t.contact.formName}>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={t.contact.formNamePlaceholder}
                        className="input-field"
                        disabled={status === 'sending'}
                      />
                    </Field>
                    <Field label={t.contact.formEmail}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder={t.contact.formEmailPlaceholder}
                        className="input-field"
                        disabled={status === 'sending'}
                      />
                    </Field>
                  </div>
                  <Field label={`${t.contact.formCompany} ${t.contact.formCompanyOpt}`}>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder={t.contact.formCompanyPlaceholder}
                      className="input-field"
                      disabled={status === 'sending'}
                    />
                  </Field>
                  <Field label={t.contact.formMessage}>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t.contact.formMsgPlaceholder}
                      rows={5}
                      className="input-field resize-none"
                      disabled={status === 'sending'}
                    />
                  </Field>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'sending' ? t.contact.sending : t.contact.send}
                  </button>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6"
            >
              <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-base font-bold text-ink-900 dark:text-white">{t.contact.reachDirectly}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-400">{t.contact.reachDesc}</p>

                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink-900 dark:text-white">{t.contact.email}</p>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-sm font-medium text-brand-700 underline-offset-2 hover:underline dark:text-brand-300"
                      >
                        {t.contact.emailVal}
                      </a>
                      <p className="mt-0.5 text-xs text-ink-400">{t.contact.emailNote}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-100 text-ink-600 dark:bg-white/5 dark:text-ink-300">
                      <Share2 className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink-900 dark:text-white">{t.contact.followUs}</p>
                      <SocialBrandLinks variant="chips" ariaActionLabel={t.footer.sendMsg} />
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-100 text-ink-600 dark:bg-white/5 dark:text-ink-300">
                      <Globe className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink-900 dark:text-white">
                        {lang === 'ar' ? 'شركة أنظمة وحلول ذكية' : 'Digital Solutions & Intelligent Systems'}
                      </p>
                      <p className="text-sm text-ink-500 dark:text-ink-400">UpNexa</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-ink-300">{label}</span>
      {children}
    </label>
  );
}