import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass, FileSearch, Globe, Sparkles } from 'lucide-react'

const STAGES = [
  {
    icon: Compass,
    label: 'Planning research approach…',
    sub: 'Breaking down your query with Gemini',
  },
  {
    icon: Globe,
    label: 'Searching the web…',
    sub: 'Querying live sources via Ateve Search',
  },
  {
    icon: FileSearch,
    label: 'Reading & extracting pages…',
    sub: 'Pulling detailed content from relevant links',
  },
  {
    icon: Sparkles,
    label: 'Synthesizing final report…',
    sub: 'Cross-checking findings into a structured answer',
  },
]

export default function ResearchLoader() {
  const [stageIdx, setStageIdx] = useState(0)
  const [elapsedMs, setElapsedMs] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(() => {
      setElapsedMs(Date.now() - start)
    }, 100)

    const stageTimer = setInterval(() => {
      setStageIdx((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev))
    }, 3400)

    return () => {
      clearInterval(timer)
      clearInterval(stageTimer)
    }
  }, [])

  const stage = STAGES[stageIdx]
  const StageIcon = stage.icon
  const seconds = (elapsedMs / 1000).toFixed(1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-3.5 sm:gap-4"
    >
      {/* Pulsing avatar */}
      <div className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-400">
        <motion.span
          animate={{ scale: [1, 1.45, 1], opacity: [0.55, 0, 0.55] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-xl border border-teal-500/40"
        />
        <Compass className="h-4 w-4 animate-spin [animation-duration:6s]" />
      </div>

      {/* Status Card */}
      <div className="min-w-0 flex-1 rounded-2xl border border-slate-200/90 bg-white/80 p-4 shadow-sm backdrop-blur-sm dark:border-slate-800/90 dark:bg-[#131720]/90">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={stageIdx}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="flex items-center gap-2.5"
            >
              <StageIcon className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {stage.label}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {stage.sub}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            {seconds}s
          </span>
        </div>

        {/* Step dots */}
        <div className="mt-3.5 flex items-center gap-1.5">
          {STAGES.map((s, idx) => (
            <div
              key={s.label}
              className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800"
            >
              <motion.div
                initial={false}
                animate={{
                  width: idx < stageIdx ? '100%' : idx === stageIdx ? '65%' : '0%',
                  opacity: idx <= stageIdx ? 1 : 0.4,
                }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className={`h-full rounded-full ${
                  idx === stageIdx
                    ? 'bg-gradient-to-r from-teal-500 to-sky-500'
                    : 'bg-teal-500/75'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Subtle skeleton lines */}
        <div className="mt-4 space-y-2.5">
          <div className="shimmer-bar h-3 w-[88%] rounded-full" />
          <div className="shimmer-bar h-3 w-[74%] rounded-full" />
          <div className="shimmer-bar h-3 w-[56%] rounded-full" />
        </div>
      </div>
    </motion.div>
  )
}
