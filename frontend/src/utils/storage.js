const THREADS_KEY = 'deep-research-agent:threads:v1'
const THEME_KEY = 'deep-research-agent:theme:v1'

export function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export function createEmptyThread() {
  const now = Date.now()
  return {
    id: createId(),
    title: 'New research',
    createdAt: now,
    updatedAt: now,
    messages: [],
  }
}

export function buildThreadTitle(prompt) {
  const cleaned = prompt.trim().replace(/\s+/g, ' ')
  if (!cleaned) return 'New research'
  return cleaned.length > 48 ? `${cleaned.slice(0, 48).trim()}…` : cleaned
}

export function loadThreads() {
  try {
    const raw = localStorage.getItem(THREADS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (t) => t && typeof t.id === 'string' && Array.isArray(t.messages),
    )
  } catch {
    return []
  }
}

export function saveThreads(threads) {
  try {
    localStorage.setItem(THREADS_KEY, JSON.stringify(threads.slice(0, 50)))
  } catch {
    // ignore storage quota failures
  }
}

export function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore
  }
  return 'dark'
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // ignore
  }
}

export function formatTime(ts) {
  if (!ts) return ''
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(ts))
  } catch {
    return ''
  }
}

export function formatRelativeGroup(ts) {
  if (!ts) return 'Earlier'
  const diffMs = Date.now() - ts
  const dayMs = 24 * 60 * 60 * 1000
  if (diffMs < dayMs && new Date(ts).getDate() === new Date().getDate()) {
    return 'Today'
  }
  if (diffMs < 2 * dayMs) {
    return 'Yesterday'
  }
  if (diffMs < 7 * dayMs) {
    return 'Previous 7 days'
  }
  return 'Earlier'
}

export function exportThreadAsMarkdown(thread) {
  if (!thread || !thread.messages.length) return ''
  const lines = [`# ${thread.title}`, '']
  for (const msg of thread.messages) {
    if (msg.role === 'user') {
      lines.push(`## You`, '', msg.content, '')
    } else if (msg.role === 'assistant' && !msg.isError) {
      lines.push(`## Deep Research Agent`, '', msg.content, '')
    }
  }
  return lines.join('\n').trim()
}
