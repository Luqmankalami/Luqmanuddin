import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Eye, Github } from 'lucide-react'
import SectionHeader from './SectionHeader'
import ProjectModal from './ProjectModal'
import { projects } from '../data/projects'

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)))
    return ['All', ...unique]
  }, [])

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects
    return projects.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured"
          highlight="Enterprise Projects"
          description="Production-oriented business management applications, POS terminals, ERP suites, and SAP Business One integrations."
        />

        {/* Category Filter */}
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-indigo-500/25'
                    : 'border border-slate-200/80 bg-white/70 text-slate-600 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Preview Image (16:9 responsive cover with hover zoom & subtle overlay) */}
              <div className="p-3 pb-0">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950 dark:border-slate-800/80">
                  <img
                    src={`${import.meta.env.BASE_URL}${project.image}`}
                    alt={project.imageAlt}
                    width={1920}
                    height={1080}
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-indigo-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute right-3 bottom-3 translate-y-1 rounded-full border border-white/20 bg-slate-950/80 px-3 py-1 font-mono text-[11px] font-medium text-indigo-200 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    16:9 Showcase
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-2.5 inline-flex w-fit rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.tagline}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Actions */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600/90 to-indigo-600/90 px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Details
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300/80 px-3 py-2 text-xs font-medium text-slate-700 hover:border-indigo-500/60 dark:border-slate-700 dark:text-slate-200"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Code
                      </a>
                    ) : (
                      <span
                        title={project.linkNote}
                        className="inline-flex items-center gap-1 rounded-xl border border-dashed border-slate-300/90 px-2.5 py-1.5 font-mono text-[11px] text-slate-500 dark:border-slate-700 dark:text-slate-400"
                      >
                        <Github className="h-3 w-3" aria-hidden="true" />
                        Pending
                      </span>
                    )}

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex items-center gap-1 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-3 py-2 text-xs font-medium text-indigo-700 hover:bg-indigo-500/20 dark:text-indigo-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Demo
                      </a>
                    ) : (
                      <span
                        title={project.linkNote}
                        className="inline-flex items-center gap-1 rounded-xl border border-dashed border-slate-300/90 px-2.5 py-1.5 font-mono text-[11px] text-slate-500 dark:border-slate-700 dark:text-slate-400"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        Demo N/A
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
