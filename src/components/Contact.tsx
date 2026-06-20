import { useState, useCallback } from 'react';
import {
  Send, Mail, CheckCircle2, AlertCircle,
  Github, Linkedin, MapPin, Loader2,
} from 'lucide-react';

import { submitMessage }            from '../services/messageService';
import { validateField, charCount, MESSAGE_MAX_CHARS } from '../services/validationService';
import type {
  ContactFormState,
  ContactFormErrors,
  FormSubmitState,
} from '../types';
import { EMPTY_FORM } from '../types';

// ─── Sub-components ───────────────────────────────────────────────────────────

interface InputProps {
  id: keyof ContactFormState;
  label: string;
  type?: string;
  value: string;
  error?: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
}

function FormInput({ id, label, type = 'text', value, error, placeholder, onChange, onBlur }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
        {label} <span className="text-blue-500">*</span>
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={id === 'email' ? 'email' : id === 'name' ? 'name' : 'off'}
        className={`w-full px-4 py-3.5 rounded-xl glass border text-white text-sm placeholder-slate-600
          focus:ring-2 focus:bg-blue-500/[0.04] transition-all duration-200 bg-transparent
          ${error
            ? 'border-red-500/50 focus:border-red-500/70 focus:ring-red-500/15'
            : 'border-white/[0.09] focus:border-blue-500/60 focus:ring-blue-500/15'
          }`}
      />
      {error && (
        <p className="flex items-center gap-1.5 text-red-400 text-xs">
          <AlertCircle size={11} className="flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

interface TextareaProps {
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
}

function FormTextarea({ value, error, onChange, onBlur }: TextareaProps) {
  const { count, near, over } = charCount(value, MESSAGE_MAX_CHARS);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Message <span className="text-blue-500">*</span>
        </label>
        <span className={`text-[10px] font-medium transition-colors duration-200 ${
          over ? 'text-red-400' : near ? 'text-amber-400' : 'text-slate-600'
        }`}>
          {count} / {MESSAGE_MAX_CHARS}
        </span>
      </div>
      <textarea
        id="message"
        name="message"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        rows={6}
        placeholder="Tell me about your project or just say hi..."
        className={`w-full px-4 py-3.5 rounded-xl glass border text-white text-sm placeholder-slate-600
          focus:ring-2 focus:bg-blue-500/[0.04] transition-all duration-200 bg-transparent resize-none
          ${error
            ? 'border-red-500/50 focus:border-red-500/70 focus:ring-red-500/15'
            : 'border-white/[0.09] focus:border-blue-500/60 focus:ring-blue-500/15'
          }`}
      />
      {error && (
        <p className="flex items-center gap-1.5 text-red-400 text-xs">
          <AlertCircle size={11} className="flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

// ─── Contact info data ────────────────────────────────────────────────────────

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'zakinadaf2008@gmail.com',
    href: 'mailto:zakinadaf2008@gmail.com',
    color: 'text-blue-400',
    bg: 'bg-blue-500/12',
    border: 'hover:border-blue-500/35',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/MohammedZaki',
    href: 'https://github.com',
    color: 'text-slate-300',
    bg: 'bg-slate-500/12',
    border: 'hover:border-slate-400/30',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/MohammedZaki',
    href: 'https://linkedin.com',
    color: 'text-blue-400',
    bg: 'bg-blue-600/12',
    border: 'hover:border-blue-500/35',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Available Worldwide',
    href: null as string | null,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/12',
    border: '',
  },
] as const;

// ─── Main component ───────────────────────────────────────────────────────────

export default function Contact() {
  const [form, setForm]         = useState<ContactFormState>(EMPTY_FORM);
  const [touched, setTouched]   = useState<Partial<Record<keyof ContactFormState, boolean>>>({});
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<FormSubmitState>('idle');
  const [submitError, setSubmitError] = useState('');

  /* ── Handlers ── */

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      const field = name as keyof ContactFormState;

      setForm((prev) => ({ ...prev, [field]: value }));

      // Clear the field error as soon as the user starts correcting it
      if (touched[field]) {
        const err = validateField(field, value);
        setFieldErrors((prev) => ({ ...prev, [field]: err }));
      }
    },
    [touched]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      const field = name as keyof ContactFormState;

      setTouched((prev) => ({ ...prev, [field]: true }));
      const err = validateField(field, value);
      setFieldErrors((prev) => ({ ...prev, [field]: err }));
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Mark all fields as touched so all errors become visible
    setTouched({ name: true, email: true, message: true });

    // Client-side validation pass
    const nameErr    = validateField('name',    form.name);
    const emailErr   = validateField('email',   form.email);
    const messageErr = validateField('message', form.message);
    const errors: ContactFormErrors = {};
    if (nameErr)    errors.name    = nameErr;
    if (emailErr)   errors.email   = emailErr;
    if (messageErr) errors.message = messageErr;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitState('loading');
    setSubmitError('');

    const result = await submitMessage(form);

    if (result.success) {
      setSubmitState('success');
      setForm(EMPTY_FORM);
      setTouched({});
      setFieldErrors({});
    } else {
      setSubmitState('error');
      setSubmitError(result.error);
    }
  };

  const handleReset = () => {
    setSubmitState('idle');
    setSubmitError('');
  };

  /* ── Render ── */

  return (
    <section id="contact" className="py-28 bg-navy-800 relative overflow-hidden">
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-blue-600/6 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-cyan-600/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white section-line">
            Get In Touch
          </h2>
          <p className="mt-5 text-slate-400 text-sm max-w-sm mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 max-w-5xl mx-auto">

          {/* ── Info panel ── */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div>
              <h3 className="text-white font-bold text-xl mb-3">Let's Build Together</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or
                opportunities. Whether it's a web app, UI design, or AI
                integration — let's create something amazing.
              </p>
            </div>

            <div className="space-y-3">
              {CONTACT_LINKS.map(({ icon: Icon, label, value, href, color, bg, border }) => {
                const card = (
                  <div
                    className={`flex items-center gap-3 p-4 rounded-xl glass border border-white/[0.07] ${border} transition-all duration-200`}
                  >
                    <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center flex-shrink-0 ${color}`}>
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wide">{label}</p>
                      <p className={`text-sm font-medium ${color} truncate`}>{value}</p>
                    </div>
                  </div>
                );

                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                  >
                    {card}
                  </a>
                ) : (
                  <div key={label}>{card}</div>
                );
              })}
            </div>
          </div>

          {/* ── Form panel ── */}
          <div className="lg:col-span-3 p-8 rounded-2xl glass border border-white/[0.07]">

            {submitState === 'success' ? (
              /* ── Success ── */
              <div className="flex flex-col items-center justify-center min-h-[360px] text-center gap-5">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                    <CheckCircle2 size={36} className="text-emerald-400" />
                  </div>
                  <div className="absolute inset-0 rounded-full bg-emerald-500/10 animate-ping" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                  <p className="text-slate-400 text-sm max-w-xs">
                    Thanks for reaching out. Mohammed will get back to you as soon as possible.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="mt-1 px-6 py-2.5 rounded-xl glass border border-white/10 text-slate-300 text-sm font-semibold hover:bg-white/[0.08] hover:text-white transition-all duration-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} noValidate className="space-y-5">

                <div className="grid sm:grid-cols-2 gap-5">
                  <FormInput
                    id="name"
                    label="Your Name"
                    value={form.name}
                    error={fieldErrors.name}
                    placeholder="Mohammed Zaki"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <FormInput
                    id="email"
                    label="Email Address"
                    type="email"
                    value={form.email}
                    error={fieldErrors.email}
                    placeholder="you@example.com"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

                <FormTextarea
                  value={form.message}
                  error={fieldErrors.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />

                {/* Submission-level error (network / DB failure) */}
                {submitState === 'error' && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/[0.08] border border-red-500/25 text-red-400 text-xs">
                    <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                    <span>{submitError || 'Something went wrong. Please try again.'}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState === 'loading'}
                  className="group w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm btn-glow hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-200"
                >
                  {submitState === 'loading' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send
                        size={15}
                        className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-200"
                      />
                    </>
                  )}
                </button>

                <p className="text-center text-slate-600 text-xs">
                  Your message is stored securely. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
