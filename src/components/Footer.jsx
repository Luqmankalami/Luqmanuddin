import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { github, linkedin, email } = personalInfo.contact

  return (
    <footer className="border-t border-slate-200/70 bg-white/50 py-12 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#040612]/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 font-mono text-xs font-bold text-white">
                LU
              </span>
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {personalInfo.name}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Full Stack .NET Developer | SAP Integration Specialist
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium text-slate-600 transition-colors hover:text-indigo-600 sm:text-sm dark:text-slate-400 dark:hover:text-indigo-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={linkedin.isConfigured && linkedin.url ? linkedin.url : '#contact'}
              target={linkedin.isConfigured && linkedin.url ? '_blank' : undefined}
              rel={linkedin.isConfigured && linkedin.url ? 'noopener noreferrer' : undefined}
              aria-label={linkedin.isConfigured ? 'LinkedIn profile' : 'LinkedIn placeholder in contact section'}
              title={linkedin.isConfigured ? 'LinkedIn' : 'LinkedIn URL placeholder'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={email.isConfigured && email.value ? `mailto:${email.value}` : '#contact'}
              aria-label={email.isConfigured ? 'Send email' : 'Contact section'}
              title={email.isConfigured ? 'Email' : 'Email placeholder — open contact form'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200/60 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/70 dark:text-slate-500">
          <p>© {currentYear} {personalInfo.name}. All Rights Reserved. Engineering Excellence Through Innovation.</p>
          <p>Building Technology. Creating Opportunities. Delivering Excellence.</p>
        </div>
      </div>
    </footer>
  )
}
