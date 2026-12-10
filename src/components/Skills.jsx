import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Database,
  MonitorSmartphone,
  Network,
  Server,
  Wrench,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { skillCategories } from '../data/skills'

const CATEGORY_ICONS = {
  Server,
  MonitorSmartphone,
  Database,
  Network,
  Wrench,
}

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory)

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Core Technologies &"
          highlight="Enterprise Capabilities"
          description="Structured engineering capabilities across .NET backends, modern React.js interfaces, SQL databases, and SAP Business One ERP integrations."
        />

        {/* Category Filter Tabs */}
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter technical skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                : 'border border-slate-200/80 bg-white/70 text-slate-600 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300'
            }`}
          >
            All Categories
          </button>

          {skillCategories.map((cat) => {
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                    : 'border border-slate-200/80 bg-white/70 text-slate-600 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300'
                }`}
              >
                {cat.category}
              </button>
            )
          })}
        </div>

        {/* Skills Cards Grid — progress-free visual indicators */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon] || Server
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="glass-panel glass-panel-hover flex flex-col rounded-3xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} text-white shadow-md shadow-indigo-500/20`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {category.category}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="mt-6 grid gap-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white/70 px-3.5 py-2.5 transition-colors hover:border-indigo-500/40 dark:border-slate-800/90 dark:bg-slate-900/65 dark:hover:border-indigo-400/40"
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-100">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-indigo-500"
                          aria-hidden="true"
                        />
                        {skill.name}
                      </span>
                      <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                        {skill.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
