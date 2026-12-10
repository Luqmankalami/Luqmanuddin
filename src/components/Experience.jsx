import { motion } from 'framer-motion'
import { Building2, Calendar, Check } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { experienceItems } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career Journey"
          title="Professional"
          highlight="Experience"
          description="Enterprise software delivery, team leadership, full-stack .NET development, and SAP Business One integrations."
        />

        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Vertical Timeline Axis */}
          <div
            className="absolute top-3 bottom-3 left-2.5 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-600/30 sm:left-4"
            aria-hidden="true"
          />

          {experienceItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                className={`absolute top-7 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-slate-50 sm:-left-[30px] dark:ring-[#050816] ${
                  item.isCurrent
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-indigo-500/50'
                    : 'bg-indigo-500/80'
                }`}
                aria-hidden="true"
              >
                {item.isCurrent && (
                  <span className="h-2 w-2 animate-ping rounded-full bg-white/80" />
                )}
              </span>

              <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-300">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                        {item.company}
                      </span>
                      {item.location && (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          · {item.location}
                        </span>
                      )}
                      <span className="rounded-full border border-slate-200/80 bg-slate-100/80 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                        {item.type}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {item.position}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                      item.isCurrent
                        ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border border-slate-200/80 bg-slate-100/75 text-slate-600 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-400'
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                        aria-hidden="true"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
