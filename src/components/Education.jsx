import { motion } from 'framer-motion'
import { CalendarCheck2, GraduationCap, Landmark } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { personalInfo } from '../data/personalInfo'

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Background"
          title="Formal"
          highlight="Education"
          description="Academic foundation in computer science and software engineering principles."
        />

        <div className="space-y-6">
          {personalInfo.education.map((edu) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 sm:text-base dark:text-indigo-300">
                      <Landmark className="h-4 w-4" aria-hidden="true" />
                      {edu.institution}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {edu.details}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                  <span className="inline-flex items-center gap-2 rounded-2xl border border-indigo-500/25 bg-indigo-500/10 px-4 py-2 font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                    <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                    {edu.graduationYear}
                  </span>
                  {edu.cgpa && (
                    <span className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      CGPA: {edu.cgpa}
                    </span>
                  )}
                </div>
              </div>
              {edu.languages && edu.languages.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                  <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    Languages:
                  </span>
                  {edu.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
