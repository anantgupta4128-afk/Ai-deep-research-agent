import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Compass,
  FileSearch,
  Globe,
  Newspaper,
  Scale,
  Sparkles,
} from 'lucide-react'

const STARTERS = [
  {
    icon: Scale,
    category: 'Compare',
    title: 'LangGraph vs CrewAI vs AutoGen',
    prompt:
      'Compare LangGraph, CrewAI, and AutoGen for production AI agents in 2026. Include strengths, trade-offs, and a summary table.',
  },
  {
    icon: Newspaper,
    category: 'Latest Brief',
    title: 'Top recent AI agent breakthroughs',
    prompt:
      'Research the most important recent developments in autonomous AI research agents and summarize key takeaways with sources.',
  },
  {
    icon: Globe,
    category: 'Deep Dive',
    title: 'How web grounding reduces hallucinations',
    prompt:
      'Explain how web search grounding and URL content extraction reduce LLM hallucinations, with real-world best practices.',
  },
  {
    icon: FileSearch,
    category: 'Technical',
    title: 'Best practices for React 19 & Tailwind v4',
    prompt:
      'Research the key architectural changes and best practices when building apps with React 19 and Tailwind CSS v4.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function WelcomeScreen({ onSelectPrompt }) {
  return (
    <div className="relative flex min-h-full flex-col items-center justify-center px-4 py-10 sm:px-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-2xl"
      >
        {/* Emblem */}
        <motion.div
          variants={itemVariants}
          className="mb-6 flex justify-center"
        >
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-500/30 bg-gradient-to-br from-teal-500/15 via-sky-500/10 to-transparent text-teal-600 shadow-lg shadow-teal-500/10 dark:text-teal-400">
            <Compass className="h-7 w-7" />
            <motion.span
              animate={{ opacity: [0.35, 0.85, 0.35], scale: [0.96, 1.06, 0.96] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-2 rounded-3xl border border-teal-500/20"
            />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div variants={itemVariants} className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            What would you like to research?
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-400">
            Ask a complex question. Your LangGraph agent searches the live web,
            reads source pages, and synthesizes a clear answer.
          </p>
        </motion.div>

        {/* Capability strip */}
        <motion.div
          variants={itemVariants}
          className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/80 px-3 py-1 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
            <Globe className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            Live Web Search
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/80 px-3 py-1 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
            <FileSearch className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            URL Extraction
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/80 px-3 py-1 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/70">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            Gemini Reasoning
          </span>
        </motion.div>

        {/* Starter cards */}
        <motion.div
          variants={itemVariants}
          className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {STARTERS.map((starter) => {
            const Icon = starter.icon
            return (
              <motion.button
                key={starter.title}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectPrompt(starter.prompt)}
                className="group flex flex-col items-start rounded-2xl border border-slate-200/90 bg-white/85 p-4 text-left shadow-xs backdrop-blur-sm transition-colors hover:border-teal-500/40 hover:bg-white cursor-pointer dark:border-slate-800/90 dark:bg-[#131720]/85 dark:hover:border-teal-500/40 dark:hover:bg-[#171c27]"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    <Icon className="h-3.5 w-3.5" />
                    {starter.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-500" />
                </div>
                <p className="mt-2.5 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {starter.title}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {starter.prompt}
                </p>
              </motion.button>
            )
          })}
        </motion.div>
      </motion.div>
    </div>
  )
}
