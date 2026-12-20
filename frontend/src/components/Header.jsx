import { useState } from 'react'
import {
  Check,
  Download,
  FileSearch,
  Globe,
  PanelLeft,
  SquarePen,
} from 'lucide-react'

export default function Header({
  title,
  hasMessages,
  onToggleSidebar,
  onNewChat,
  onExportMarkdown,
}) {
  const [exported, setExported] = useState(false)

  const handleExport = () => {
    const ok = onExportMarkdown()
    if (ok) {
      setExported(true)
      setTimeout(() => setExported(false), 1800)
    }
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-200/85 bg-white/75 px-3 backdrop-blur-md sm:px-4 dark:border-slate-800/85 dark:bg-[#0e1117]/80">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
        >
          <PanelLeft className="h-[18px] w-[18px]" />
        </button>

        <h2 className="truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          {title}
        </h2>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div className="hidden items-center gap-1.5 md:flex">
          <span className="inline-flex items-center gap-1 rounded-full border border-teal-500/20 bg-teal-500/8 px-2.5 py-0.5 text-[11px] font-medium text-teal-700 dark:text-teal-300">
            <Globe className="h-3 w-3" />
            Search
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/20 bg-sky-500/8 px-2.5 py-0.5 text-[11px] font-medium text-sky-700 dark:text-sky-300">
            <FileSearch className="h-3 w-3" />
            Fetch
          </span>
        </div>

        {hasMessages && (
          <button
            type="button"
            onClick={handleExport}
            title="Download conversation as Markdown"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {exported ? (
              <>
                <Check className="h-3.5 w-3.5 text-teal-500" />
                <span className="hidden sm:inline text-teal-600 dark:text-teal-400">
                  Saved
                </span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Export</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={onNewChat}
          title="New research session"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-500/40 hover:bg-teal-50/70 hover:text-teal-700 cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-500/40 dark:hover:bg-teal-950/40 dark:hover:text-teal-300"
        >
          <SquarePen className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">New</span>
        </button>
      </div>
    </header>
  )
}
