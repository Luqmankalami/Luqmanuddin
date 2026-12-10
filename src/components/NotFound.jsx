import { ArrowLeft } from 'lucide-react'

export default function NotFound({ onGoHome }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-20">
      <div className="glass-panel max-w-lg rounded-3xl p-8 text-center sm:p-10">
        <p className="gradient-text font-mono text-6xl font-extrabold">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The requested path does not exist on Eng. Luqman Uddin&rsquo;s developer portfolio.
          Return to the home page to explore experience, technical skills, and enterprise projects.
        </p>
        <a
          href={import.meta.env.BASE_URL}
          onClick={onGoHome}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Portfolio
        </a>
      </div>
    </main>
  )
}
