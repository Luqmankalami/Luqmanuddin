import { motion } from 'framer-motion'
import { Globe, Layers, Network, Users, Workflow } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { personalInfo } from '../data/personalInfo'

const ICON_MAP = {
  Layers,
  Workflow,
  Network,
  Users,
}

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Reliable"
          highlight="Enterprise Systems"
          description="Combining backend precision, clean software architecture, and practical ERP leadership to deliver business-critical platforms."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Senior Full Stack .NET Developer &amp; Product Team Lead
            </h3>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {personalInfo.summaryParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Career Objective Callout */}
            <div className="mt-6 rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    International Career Objective
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Seeking software engineering, technical leadership, and SAP Business One
                    integration roles with innovative enterprises in{' '}
                    <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                      Saudi Arabia, Qatar, UAE, and the broader Gulf region
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Engineering Pillars Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            {personalInfo.aboutPillars.map((pillar, index) => {
              const Icon = ICON_MAP[pillar.icon] || Layers
              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-indigo-600 dark:text-indigo-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
