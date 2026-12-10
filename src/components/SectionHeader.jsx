import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, highlight, description, align = 'center' }) {
  const isCentered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={isCentered ? 'mx-auto mb-14 max-w-3xl text-center' : 'mb-12 max-w-3xl'}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-indigo-600 uppercase dark:text-indigo-300">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" aria-hidden="true" />
          {eyebrow}
        </span>
      )}

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {description}
        </p>
      )}
    </motion.div>
  )
}
