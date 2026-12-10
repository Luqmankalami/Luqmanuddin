import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe2,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { personalInfo } from '../data/personalInfo'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submissionNote, setSubmissionNote] = useState(null)
  const [copied, setCopied] = useState(false)

  const { email, phone, whatsapp, linkedin, github, locationFocus } = personalInfo.contact
  const hasPlaceholders = ![email, phone, whatsapp, linkedin, github].every(
    (item) => item?.isConfigured
  )

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const buildFormattedBody = () => {
    return [
      `Name: ${form.name.trim()}`,
      `Reply-To Email: ${form.email.trim()}`,
      `Subject: ${form.subject.trim()}`,
      '',
      form.message.trim(),
    ].join('\n')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    const recipient = email.isConfigured && email.value ? email.value : ''
    const mailtoHref = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(buildFormattedBody())}`

    window.location.href = mailtoHref

    if (recipient) {
      setSubmissionNote({
        type: 'configured',
        text: `Your default email application was opened with a pre-filled draft to ${recipient}. Please send it from your mail client (no server-side form backend is enabled).`,
      })
    } else {
      setSubmissionNote({
        type: 'placeholder',
        text: 'No recipient email or automated form backend is configured yet. Your email client draft was opened without a recipient address—please configure your email in src/data/personalInfo.js or copy the formatted message below.',
      })
    }
  }

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedBody())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Discuss"
          highlight="Opportunities & Projects"
          description="Available for senior .NET engineering, team leadership, and SAP Business One integration roles across Saudi Arabia, Qatar, UAE, and international teams."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Channels Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                {locationFocus}
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                Direct Contact Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {hasPlaceholders ? (
                  <>
                    Unconfigured channels below are labeled as placeholders until verified details
                    are added in{' '}
                    <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                      src/data/personalInfo.js
                    </code>
                    .
                  </>
                ) : (
                  'Reach out directly via email, WhatsApp, phone, or LinkedIn for international opportunities and consulting.'
                )}
              </p>

              <div className="mt-6 space-y-3.5">
                {/* GitHub */}
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 transition-colors hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-400/50"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
                      <Github className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                        GitHub
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {github.value}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>

                {/* Phone */}
                {phone?.isConfigured && phone.value && (
                  <a
                    href={`tel:${phone.tel}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 transition-colors hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-400/50"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                          Phone
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {phone.value}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                )}

                {/* Email */}
                {email.isConfigured && email.value ? (
                  <a
                    href={`mailto:${email.value}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 transition-colors hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-300">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                          Email
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {email.value}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300/90 bg-white/50 p-4 dark:border-slate-700 dark:bg-slate-900/40">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-200/80 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                          Email Address
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {email.placeholder}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      Placeholder
                    </span>
                  </div>
                )}

                {/* WhatsApp */}
                {whatsapp.isConfigured && whatsapp.url ? (
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 transition-colors hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                        <MessageSquare className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                          WhatsApp
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {whatsapp.value}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300/90 bg-white/50 p-4 dark:border-slate-700 dark:bg-slate-900/40">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-200/80 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        <MessageSquare className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                          WhatsApp
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {whatsapp.placeholder}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      Placeholder
                    </span>
                  </div>
                )}

                {/* LinkedIn */}
                {linkedin.isConfigured && linkedin.url ? (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/80 p-4 transition-colors hover:border-indigo-500/50 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-300">
                        <Linkedin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                          LinkedIn
                        </p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {linkedin.value}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300/90 bg-white/50 p-4 dark:border-slate-700 dark:bg-slate-900/40">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-200/80 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        <Linkedin className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                          LinkedIn Profile
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {linkedin.placeholder}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      Placeholder
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Compose an inquiry using your local mail application (<code className="font-mono text-xs">mailto:</code> fallback).
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Role opportunity, SAP B1 integration, or consultation"
                  className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-wide text-slate-700 uppercase dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Share details about the engineering role, project scope, or timeline..."
                  className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:shadow-indigo-500/40"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-500/50 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      Copied Draft
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Message Text
                    </>
                  )}
                </button>
              </div>

              {submissionNote && (
                <div
                  role="status"
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm ${
                    submissionNote.type === 'configured'
                      ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-800 dark:text-indigo-200'
                      : 'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200'
                  }`}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p>{submissionNote.text}</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
