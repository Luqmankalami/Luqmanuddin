import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Download,
  Github,
  Globe2,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

function useTypewriter(phrases, typingSpeed = 65, deletingSpeed = 35, pauseMs = 1700) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setCharIndex(phrases[0].length)
      return undefined
    }

    const currentPhrase = phrases[phraseIndex]
    let timeout

    if (!isDeleting && charIndex < currentPhrase.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), typingSpeed)
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), deletingSpeed)
    } else {
      setIsDeleting(false)
      setPhraseIndex((idx) => (idx + 1) % phrases.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deletingSpeed, isDeleting, pauseMs, phraseIndex, phrases, typingSpeed])

  return phrases[phraseIndex].slice(0, charIndex)
}

export default function Hero() {
  const typedRole = useTypewriter(personalInfo.typingRoles)
  const cvHref = `${import.meta.env.BASE_URL}${personalInfo.cv.path}`
  const profileSrc = `${import.meta.env.BASE_URL}${personalInfo.profileImage.src}`

  const { github, linkedin, email } = personalInfo.contact

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Global Availability Pill */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1.5 text-[11px] font-medium text-indigo-700 sm:px-4 sm:text-xs dark:text-indigo-300">
              <Globe2 className="h-3.5 w-3.5 shrink-0 text-blue-500" aria-hidden="true" />
              <span>Open to Global Software Engineering &amp; Remote Opportunities</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {personalInfo.name}
            </h1>

            <p className="mt-3 text-xl font-semibold text-slate-800 sm:text-2xl dark:text-slate-100">
              {personalInfo.roleHeadline}
            </p>
            <p className="mt-1 text-base font-medium text-indigo-600 sm:text-lg dark:text-indigo-300">
              {personalInfo.roleSubheadline}
            </p>

            {/* Typing Effect */}
            <div
              className="mt-5 flex min-h-11 items-center rounded-xl border border-slate-200/80 bg-white/75 px-4 py-2 font-mono text-sm text-slate-800 shadow-sm backdrop-blur-md sm:inline-flex sm:text-base dark:border-slate-700/70 dark:bg-slate-900/75 dark:text-slate-100"
              aria-label={`Specialties: ${personalInfo.typingRoles.join(', ')}`}
            >
              <span className="mr-2 text-blue-500" aria-hidden="true">
                &gt;_
              </span>
              <span className="gradient-text font-semibold">{typedRole}</span>
              <span
                className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-indigo-500"
                aria-hidden="true"
              />
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {personalInfo.heroIntro}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={cvHref}
                download={personalInfo.cv.fileName}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5 hover:shadow-indigo-500/40"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download My CV
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/85 px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-100 dark:hover:border-indigo-400/60 dark:hover:text-indigo-300"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-5 py-3 text-sm font-semibold text-indigo-700 transition-all hover:-translate-y-0.5 hover:bg-indigo-500/20 dark:text-indigo-300"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>

              {linkedin.isConfigured && linkedin.url ? (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
              ) : (
                <a
                  href="#contact"
                  title="LinkedIn URL placeholder — configure in src/data/personalInfo.js"
                  className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/60 px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400 dark:hover:text-indigo-300"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn (Placeholder)
                </a>
              )}

              {email.isConfigured && email.value ? (
                <a
                  href={`mailto:${email.value}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/75 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email
                </a>
              ) : (
                <a
                  href="#contact"
                  title="Email placeholder — use contact form or configure in src/data/personalInfo.js"
                  className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/60 px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400 dark:hover:text-indigo-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email (Placeholder)
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative mx-auto max-w-md rounded-3xl p-5 sm:p-6">
              <div
                className="pointer-events-none absolute -inset-0.5 -z-10 rounded-3xl bg-gradient-to-br from-blue-500/25 via-indigo-500/15 to-purple-600/25 blur-xl"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-950/90 dark:border-slate-700/60">
                <img
                  src={profileSrc}
                  alt={personalInfo.profileImage.alt}
                  width={413}
                  height={531}
                  className="aspect-[4/4.5] w-full object-cover object-top"
                />
                {personalInfo.profileImage.isPlaceholder && (
                  <span className="absolute top-3 right-3 rounded-full border border-indigo-400/40 bg-slate-950/85 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200 backdrop-blur-md">
                    Portrait Placeholder
                  </span>
                )}
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-indigo-600 dark:text-indigo-300">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
                        Current Role
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                        {personalInfo.currentRoleLabel}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['4+ Years Experience', 'ASP.NET Core', 'SAP Business One', 'React.js'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
