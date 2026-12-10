import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Github, Info, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-0.5 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950 dark:border-slate-800">
              <img
                src={`${import.meta.env.BASE_URL}${project.image}`}
                alt={project.imageAlt}
                width={1920}
                height={1080}
                className="aspect-video w-full object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {project.tagline}
            </p>

            <div className="mt-6">
              <h4 className="text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                Core Capabilities
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                Technologies Used
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs font-medium text-indigo-700 dark:text-indigo-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-slate-800">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/85 px-4 py-2 text-xs font-semibold text-slate-800 hover:border-indigo-500/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View Repository
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub Link Placeholder
                </span>
              )}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Demo Link Placeholder
                </span>
              )}
            </div>

            {(!project.githubUrl || !project.demoUrl) && (
              <p className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Info className="h-3.5 w-3.5 shrink-0 text-indigo-400" aria-hidden="true" />
                {project.linkNote}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
