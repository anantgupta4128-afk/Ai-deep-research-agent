const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

/**
 * Safely normalizes the backend `response` field into plain Markdown text.
 * `@langchain/google` usually returns a string, but can occasionally return
 * an array of structured content parts (e.g., [{ type: 'text', text: '...' }]).
 */
export function normalizeAgentContent(raw) {
  if (typeof raw === 'string') return raw.trim()

  if (Array.isArray(raw)) {
    return raw
      .map((part) => {
        if (typeof part === 'string') return part
        if (part && typeof part === 'object') {
          if (typeof part.text === 'string') return part.text
          if (typeof part.content === 'string') return part.content
        }
        return ''
      })
      .filter(Boolean)
      .join('\n')
      .trim()
  }

  if (raw && typeof raw === 'object') {
    if (typeof raw.text === 'string') return raw.text.trim()
    if (typeof raw.content === 'string') return raw.content.trim()
    return '```json\n' + JSON.stringify(raw, null, 2) + '\n```'
  }

  return ''
}

/**
 * Calls the Express backend endpoint `POST /chat` with `{ prompt }`.
 * Returns `{ content, durationMs }`.
 */
export async function sendChatPrompt(prompt, { signal } = {}) {
  const startedAt = performance.now()
  const endpoint = `${API_BASE_URL}/chat`

  let res
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
      signal,
    })
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw err
    }
    throw new Error(
      'Unable to reach the research backend on port 8000. Make sure the backend server is running (npm start inside backend/).',
    )
  }

  if (!res.ok) {
    let detail = ''
    try {
      const text = await res.text()
      detail = text ? text.slice(0, 220) : ''
    } catch {
      // ignore body read errors
    }
    throw new Error(
      `Backend returned HTTP ${res.status}${detail ? `: ${detail}` : '. Check backend logs for details.'}`,
    )
  }

  let data
  try {
    data = await res.json()
  } catch {
    throw new Error('Backend returned an invalid JSON response.')
  }

  const content = normalizeAgentContent(data?.response)
  if (!content) {
    throw new Error('The research agent returned an empty response. Try rephrasing your prompt.')
  }

  return {
    content,
    durationMs: Math.round(performance.now() - startedAt),
  }
}
