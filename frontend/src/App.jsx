import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import WelcomeScreen from './components/WelcomeScreen'
import MessageItem from './components/MessageItem'
import ResearchLoader from './components/ResearchLoader'
import Composer from './components/Composer'
import { sendChatPrompt } from './services/chatApi'
import {
  buildThreadTitle,
  createEmptyThread,
  createId,
  exportThreadAsMarkdown,
  loadTheme,
  loadThreads,
  saveTheme,
  saveThreads,
} from './utils/storage'

export default function App() {
  const [theme, setTheme] = useState(() => loadTheme())
  const [threads, setThreads] = useState(() => {
    const saved = loadThreads()
    return saved.length > 0 ? saved : [createEmptyThread()]
  })
  const [activeThreadId, setActiveThreadId] = useState(() => threads[0].id)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  )
  const [showScrollBottom, setShowScrollBottom] = useState(false)

  const abortRef = useRef(null)
  const scrollContainerRef = useRef(null)
  const bottomRef = useRef(null)

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) || threads[0],
    [threads, activeThreadId],
  )

  // Sync dark/light class onto <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    saveTheme(theme)
  }, [theme])

  // Persist non-empty threads (keep active empty thread in memory only)
  useEffect(() => {
    const toPersist = threads.filter((t) => t.messages.length > 0)
    saveThreads(toPersist)
  }, [threads])

  // Clean up any in-flight request on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort()
    }
  }, [])

  const scrollToBottom = useCallback((behavior = 'smooth') => {
    bottomRef.current?.scrollIntoView({ behavior, block: 'end' })
  }, [])

  useEffect(() => {
    if (activeThread?.messages?.length > 0 || isLoading) {
      scrollToBottom('smooth')
    }
  }, [activeThread?.messages?.length, isLoading, scrollToBottom])

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current
    if (!el) return
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight
    setShowScrollBottom(distanceFromBottom > 180)
  }, [])

  const appendMessage = useCallback((threadId, message, maybeTitle) => {
    setThreads((prev) =>
      prev.map((thread) => {
        if (thread.id !== threadId) return thread
        return {
          ...thread,
          title: maybeTitle || thread.title,
          updatedAt: Date.now(),
          messages: [...thread.messages, message],
        }
      }),
    )
  }, [])

  const submitPrompt = useCallback(
    async (rawPrompt, { skipUserMessage = false } = {}) => {
      const prompt = rawPrompt.trim()
      if (!prompt || isLoading || !activeThread) return

      const threadId = activeThread.id
      const isFirstMessage = activeThread.messages.length === 0

      if (!skipUserMessage) {
        const userMessage = {
          id: createId(),
          role: 'user',
          content: prompt,
          createdAt: Date.now(),
        }
        appendMessage(
          threadId,
          userMessage,
          isFirstMessage ? buildThreadTitle(prompt) : undefined,
        )
        setInput('')
      }

      const controller = new AbortController()
      abortRef.current = controller
      setIsLoading(true)

      try {
        const { content, durationMs } = await sendChatPrompt(prompt, {
          signal: controller.signal,
        })

        appendMessage(threadId, {
          id: createId(),
          role: 'assistant',
          content,
          durationMs,
          retryPrompt: prompt,
          createdAt: Date.now(),
        })
      } catch (err) {
        if (err?.name === 'AbortError') {
          return
        }
        appendMessage(threadId, {
          id: createId(),
          role: 'assistant',
          isError: true,
          content:
            err?.message ||
            'Something went wrong while communicating with the research agent.',
          retryPrompt: prompt,
          createdAt: Date.now(),
        })
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null
        }
        setIsLoading(false)
      }
    },
    [activeThread, appendMessage, isLoading],
  )

  const handleStop = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    setIsLoading(false)
  }, [])

  const handleNewChat = useCallback(() => {
    if (isLoading) handleStop()
    const existingEmpty = threads.find((t) => t.messages.length === 0)
    if (existingEmpty) {
      setActiveThreadId(existingEmpty.id)
      setInput('')
      return
    }
    const fresh = createEmptyThread()
    setThreads((prev) => [fresh, ...prev])
    setActiveThreadId(fresh.id)
    setInput('')
  }, [handleStop, isLoading, threads])

  const handleSelectThread = useCallback(
    (id) => {
      if (id === activeThreadId) return
      if (isLoading) handleStop()
      setActiveThreadId(id)
    },
    [activeThreadId, handleStop, isLoading],
  )

  const handleDeleteThread = useCallback(
    (id) => {
      if (id === activeThreadId && isLoading) {
        handleStop()
      }
      setThreads((prev) => {
        const next = prev.filter((t) => t.id !== id)
        if (next.length === 0) {
          const fresh = createEmptyThread()
          setActiveThreadId(fresh.id)
          return [fresh]
        }
        if (id === activeThreadId) {
          setActiveThreadId(next[0].id)
        }
        return next
      })
    },
    [activeThreadId, handleStop, isLoading],
  )

  const handleExportMarkdown = useCallback(() => {
    const md = exportThreadAsMarkdown(activeThread)
    if (!md) return false
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    const slug = activeThread.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    a.download = `${slug || 'research-chat'}.md`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    return true
  }, [activeThread])

  const hasMessages = (activeThread?.messages?.length || 0) > 0

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-dvh w-full overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#0b0d12] dark:text-slate-100">
        <Sidebar
          isOpen={sidebarOpen}
          onCloseMobile={() => setSidebarOpen(false)}
          threads={threads}
          activeThreadId={activeThread?.id}
          onSelectThread={handleSelectThread}
          onNewChat={handleNewChat}
          onDeleteThread={handleDeleteThread}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
        />

        <div className="relative flex min-w-0 flex-1 flex-col">
          <Header
            title={hasMessages ? activeThread.title : 'Deep Research Agent'}
            hasMessages={hasMessages}
            onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
            onNewChat={handleNewChat}
            onExportMarkdown={handleExportMarkdown}
          />

          <main
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className={`custom-scrollbar relative flex-1 overflow-y-auto ${
              !hasMessages && !isLoading ? 'ambient-grid' : ''
            }`}
          >
            {!hasMessages && !isLoading ? (
              <WelcomeScreen onSelectPrompt={(prompt) => submitPrompt(prompt)} />
            ) : (
              <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
                {activeThread.messages.map((msg) => (
                  <MessageItem
                    key={msg.id}
                    message={msg}
                    isLoading={isLoading}
                    onRetry={(retryPrompt) =>
                      submitPrompt(retryPrompt, { skipUserMessage: true })
                    }
                  />
                ))}

                <AnimatePresence>
                  {isLoading && <ResearchLoader key="loader" />}
                </AnimatePresence>

                <div ref={bottomRef} className="h-2 shrink-0" />
              </div>
            )}
          </main>

          {/* Scroll to bottom floating pill */}
          <AnimatePresence>
            {showScrollBottom && hasMessages && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.9 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => scrollToBottom('smooth')}
                aria-label="Scroll to latest message"
                className="fixed right-6 bottom-32 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-lg transition-colors hover:border-teal-500/40 hover:text-teal-600 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-teal-400"
              >
                <ArrowDown className="h-4 w-4" />
              </motion.button>
            )}
          </AnimatePresence>

          <Composer
            value={input}
            onChange={setInput}
            onSubmit={() => submitPrompt(input)}
            onStop={handleStop}
            isLoading={isLoading}
          />
        </div>
      </div>
    </MotionConfig>
  )
}
