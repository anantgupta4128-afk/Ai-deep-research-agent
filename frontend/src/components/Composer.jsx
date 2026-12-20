import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Square } from 'lucide-react'

export default function Composer({
  value,
  onChange,
  onSubmit,
  onStop,
  isLoading,
}) {
  const textareaRef = useRef(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`
  }, [value])

  const canSend = value.trim().length > 0 && !isLoading

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (canSend) {
        onSubmit()
      }
    }
  }

  return (
    <div className="shrink-0 bg-gradient-to-t from-slate-50 via-slate-50/95 to-transparent px-4 pt-3 pb-4 sm:px-6 dark:from-[#0b0d12] dark:via-[#0b0d12]/95">
      <div className="mx-auto max-w-3xl">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (canSend) onSubmit()
          }}
          className="relative flex flex-col rounded-2xl border border-slate-200/95 bg-white shadow-lg shadow-slate-900/5 transition-colors focus-within:border-teal-500/60 focus-within:ring-2 focus-within:ring-teal-500/15 dark:border-slate-800 dark:bg-[#131720] dark:shadow-black/30 dark:focus-within:border-teal-500/50"
        >
          <textarea
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isLoading
                ? 'Researching in progress…'
                : 'Ask a question to research the web…'
            }
            aria-label="Research prompt"
            className="custom-scrollbar max-h-[180px] min-h-[52px] w-full resize-none bg-transparent px-4 pt-3.5 pr-14 pb-3 text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
          />

          <div className="flex items-center justify-between px-3.5 pb-2.5">
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-400">
                Enter
              </kbd>{' '}
              to send ·{' '}
              <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-400">
                Shift+Enter
              </kbd>{' '}
              new line
            </span>

            <AnimatePresence mode="wait" initial={false}>
              {isLoading ? (
                <motion.button
                  key="stop"
                  type="button"
                  onClick={onStop}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  whileTap={{ scale: 0.92 }}
                  title="Stop researching"
                  aria-label="Stop researching"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500 text-white shadow-sm transition-colors hover:bg-rose-600 cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                </motion.button>
              ) : (
                <motion.button
                  key="send"
                  type="submit"
                  disabled={!canSend}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  whileHover={canSend ? { scale: 1.04 } : undefined}
                  whileTap={canSend ? { scale: 0.92 } : undefined}
                  title="Send prompt"
                  aria-label="Send prompt"
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-all ${
                    canSend
                      ? 'bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-md shadow-teal-500/25 hover:from-teal-400 hover:to-teal-500 cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed dark:bg-slate-800 dark:text-slate-500'
                  }`}
                >
                  <ArrowUp className="h-4.5 w-4.5 stroke-[2.25]" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </form>

        <p className="mt-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
          Powered by LangGraph · Ateve Web Search &amp; Fetch · Gemini 3.5 Flash Lite
        </p>
      </div>
    </div>
  )
}
