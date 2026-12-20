import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Compass,
  MessageSquare,
  Moon,
  Plus,
  Search,
  Sun,
  Trash2,
  X,
} from 'lucide-react'
import { formatRelativeGroup } from '../utils/storage'

function SidebarInner({
  threads,
  activeThreadId,
  onSelectThread,
  onNewChat,
  onDeleteThread,
  theme,
  onToggleTheme,
  onCloseMobile,
}) {
  const [query, setQuery] = useState('')

  const groupedThreads = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = threads
      .filter((t) => t.messages.length > 0 || t.id === activeThreadId)
      .filter((t) => {
        if (!q) return true
        return (
          t.title.toLowerCase().includes(q) ||
          t.messages.some((m) => m.content.toLowerCase().includes(q))
        )
      })
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))

    const groups = new Map()
    for (const thread of filtered) {
      const group = formatRelativeGroup(thread.updatedAt)
      if (!groups.has(group)) groups.set(group, [])
      groups.get(group).push(thread)
    }
    return Array.from(groups.entries())
  }, [threads, activeThreadId, query])

  return (
    <div className="flex h-full w-72 flex-col border-r border-slate-200/85 bg-slate-100/85 backdrop-blur-md dark:border-slate-800/85 dark:bg-[#0e1117]">
      {/* Brand header */}
      <div className="flex h-14 shrink-0 items-center justify-between px-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-sky-600 text-white shadow-sm shadow-teal-500/25">
            <Compass className="h-4.5 w-4.5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
              DeepSearch
            </p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-teal-700 dark:text-teal-400">
              Research Agent
            </p>
          </div>
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* New Chat Button */}
      <div className="px-3 pb-2.5">
        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            onNewChat()
            onCloseMobile?.()
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800 cursor-pointer dark:bg-gradient-to-r dark:from-teal-600 dark:to-teal-500 dark:hover:from-teal-500 dark:hover:to-teal-400"
        >
          <Plus className="h-4 w-4" />
          New research
        </motion.button>
      </div>

      {/* Search threads */}
      <div className="px-3 pb-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search history…"
            aria-label="Search research history"
            className="w-full rounded-xl border border-slate-200/90 bg-white/80 py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-teal-500/50 focus:outline-none dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* History List */}
      <div className="custom-scrollbar flex-1 overflow-y-auto px-2.5 pb-3">
        {groupedThreads.length === 0 ? (
          <div className="px-3 py-8 text-center text-xs text-slate-400 dark:text-slate-500">
            {query ? 'No matching conversations' : 'Your research history will appear here'}
          </div>
        ) : (
          <div className="space-y-4">
            {groupedThreads.map(([groupLabel, items]) => (
              <div key={groupLabel}>
                <p className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {groupLabel}
                </p>
                <div className="space-y-0.5">
                  {items.map((thread) => {
                    const isActive = thread.id === activeThreadId
                    return (
                      <div
                        key={thread.id}
                        className={`group relative flex items-center rounded-xl transition-colors ${
                          isActive
                            ? 'bg-white text-slate-950 shadow-xs ring-1 ring-slate-200/90 dark:bg-slate-800/85 dark:text-white dark:ring-slate-700/70'
                            : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/45 dark:hover:text-slate-200'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectThread(thread.id)
                            onCloseMobile?.()
                          }}
                          className="flex min-w-0 flex-1 items-center gap-2.5 px-2.5 py-2 text-left text-[13px] cursor-pointer"
                        >
                          <MessageSquare
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isActive
                                ? 'text-teal-600 dark:text-teal-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          />
                          <span className="truncate font-medium">
                            {thread.title}
                          </span>
                        </button>

                        {thread.messages.length > 0 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              onDeleteThread(thread.id)
                            }}
                            title="Delete conversation"
                            aria-label={`Delete ${thread.title}`}
                            className="mr-1.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 opacity-0 transition-all hover:bg-rose-500/10 hover:text-rose-500 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Backend info + theme toggle */}
      <div className="shrink-0 space-y-2 border-t border-slate-200/85 p-3 dark:border-slate-800/85">
        <div className="flex items-center justify-between rounded-xl border border-slate-200/90 bg-white/80 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              API · POST /chat
            </span>
          </div>
          <span className="font-mono text-[10px] text-slate-400">:8000</span>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100"
        >
          <span>{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
          {theme === 'dark' ? (
            <Moon className="h-4 w-4 text-teal-400" />
          ) : (
            <Sun className="h-4 w-4 text-amber-500" />
          )}
        </button>
      </div>
    </div>
  )
}

export default function Sidebar({ isOpen, onCloseMobile, ...props }) {
  return (
    <>
      {/* Desktop collapsible sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 288 : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="hidden h-full shrink-0 overflow-hidden lg:block"
      >
        <SidebarInner {...props} />
      </motion.aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: -288 }}
              animate={{ x: 0 }}
              exit={{ x: -288 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 h-full shadow-2xl"
            >
              <SidebarInner {...props} onCloseMobile={onCloseMobile} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
