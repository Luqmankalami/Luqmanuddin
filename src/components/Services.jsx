import { motion } from 'framer-motion'
import {
  Code2,
  Compass,
  Database,
  GitMerge,
  Layout,
  Server,
  Store,
  Webhook,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { personalInfo } from '../data/personalInfo'

const SERVICE_ICONS = {
  Code2,
  Server,
  Webhook,
  GitMerge,
  Store,
  Database,
  Layout,
  Compass,
}

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Engineering"
          highlight="Services"
          description="End-to-end delivery across enterprise .NET architectures, SAP Business One integrations, ERP/POS solutions, and modern React interfaces."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {personalInfo.services.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon] || Code2
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: index * 0.05 }}
                className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-purple-500/20 text-indigo-600 dark:text-indigo-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
