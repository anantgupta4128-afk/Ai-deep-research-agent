import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Check,
  Clock,
  Compass,
  Copy,
  RotateCcw,
} from 'lucide-react'
import MarkdownContent from './MarkdownContent'
import { formatTime } from '../utils/storage'

export default function MessageItem({ message, onRetry, isLoading }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore
    }
  }

  if (message.role === 'user') {
    return (
      <motion.div
        layout="position"
        initial={{ opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-end gap-1"
      >
        <div className="max-w-[88%] rounded-2xl rounded-br-md border border-teal-600/20 bg-slate-900 px-4 py-3 text-[15px] leading-relaxed text-slate-50 shadow-sm sm:max-w-[78%] dark:border-teal-500/25 dark:bg-gradient-to-br dark:from-teal-600/90 dark:to-teal-700/90 dark:text-white">
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>
        <span className="px-1 text-[11px] text-slate-400 dark:text-slate-500">
          {formatTime(message.createdAt)}
        </span>
      </motion.div>
    )
  }

  if (message.isError) {
    return (
      <motion.div
        layout="position"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
        className="flex gap-3.5 sm:gap-4"
      >
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <AlertTriangle className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1 rounded-2xl border border-amber-500/25 bg-amber-50/80 p-4 text-sm dark:border-amber-500/25 dark:bg-amber-950/25">
          <p className="font-medium text-amber-900 dark:text-amber-200">
            Couldn&apos;t complete research
          </p>
          <p className="mt-1 leading-relaxed text-amber-800/90 dark:text-amber-300/90">
            {message.content}
          </p>
          {onRetry && (
            <button
              type="button"
              disabled={isLoading}
              onClick={() => onRetry(message.retryPrompt)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 transition-colors hover:bg-amber-100/70 disabled:opacity-50 cursor-pointer dark:bg-amber-900/30 dark:text-amber-100 dark:hover:bg-amber-900/50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Try again
            </button>
          )}
        </div>
      </motion.div>
    )
  }

  const durationSec =
    typeof message.durationMs === 'number'
      ? `${(message.durationMs / 1000).toFixed(1)}s`
      : null

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group flex gap-3.5 sm:gap-4"
    >
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-teal-500/25 bg-teal-500/10 text-teal-600 shadow-xs dark:text-teal-400">
        <Compass className="h-4 w-4" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="text-xs font-semibold tracking-tight text-slate-800 dark:text-slate-200">
            Deep Research Agent
          </span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            {formatTime(message.createdAt)}
          </span>
          {durationSec && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              <Clock className="h-2.5 w-2.5" />
              {durationSec}
            </span>
          )}
        </div>

        <div className="rounded-2xl rounded-tl-md border border-slate-200/85 bg-white px-4 py-3.5 shadow-sm sm:px-5 sm:py-4 dark:border-slate-800/90 dark:bg-[#131720]">
          <MarkdownContent content={message.content} />
        </div>

        <div className="mt-2 flex items-center gap-1 px-0.5 opacity-80 transition-opacity group-hover:opacity-100">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-800 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                <span className="text-teal-600 dark:text-teal-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          {onRetry && message.retryPrompt && (
            <button
              type="button"
              disabled={isLoading}
              onClick={() => onRetry(message.retryPrompt)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-800 disabled:opacity-40 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Regenerate</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
