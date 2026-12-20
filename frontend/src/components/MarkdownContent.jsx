import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Check, Copy, ExternalLink } from 'lucide-react'

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore clipboard failures
    }
  }

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100 dark:border-slate-800/90 dark:bg-[#090c10]">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs text-slate-400">
        <span className="font-mono uppercase tracking-wider text-[11px]">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-teal-400" />
              <span className="text-teal-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="custom-scrollbar overflow-x-auto p-4 text-[13px] leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default function MarkdownContent({ content }) {
  return (
    <div className="prose-research text-slate-800 dark:text-slate-200">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre({ children }) {
            return <>{children}</>
          },
          code({ className, children, ...props }) {
            const match = /language-([\w-]+)/.exec(className || '')
            const rawCode = String(children).replace(/\n$/, '')
            const isBlock = Boolean(match) || rawCode.includes('\n')

            if (isBlock) {
              return <CodeBlock language={match?.[1]} code={rawCode} />
            }

            return (
              <code
                className="rounded-md bg-slate-200/75 px-1.5 py-0.5 font-mono text-[0.84em] text-teal-800 dark:bg-slate-800 dark:text-teal-300"
                {...props}
              >
                {children}
              </code>
            )
          },
          a({ href, children, ...props }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-baseline gap-0.5 font-medium text-teal-700 underline decoration-teal-500/40 underline-offset-2 transition-colors hover:text-teal-600 hover:decoration-teal-500 dark:text-teal-400 dark:hover:text-teal-300"
                {...props}
              >
                <span>{children}</span>
                <ExternalLink className="inline h-3 w-3 shrink-0 translate-y-[1px] opacity-75" />
              </a>
            )
          },
          table({ children }) {
            return (
              <div className="custom-scrollbar my-4 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full border-collapse text-left text-sm">
                  {children}
                </table>
              </div>
            )
          },
          thead({ children }) {
            return (
              <thead className="bg-slate-100/90 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                {children}
              </thead>
            )
          },
          th({ children }) {
            return (
              <th className="border-b border-slate-200 px-3.5 py-2.5 dark:border-slate-800">
                {children}
              </th>
            )
          },
          td({ children }) {
            return (
              <td className="border-b border-slate-100 px-3.5 py-2.5 align-top last:border-b-0 dark:border-slate-800/60">
                {children}
              </td>
            )
          },
          tr({ children }) {
            return (
              <tr className="transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-900/40">
                {children}
              </tr>
            )
          },
          h1({ children }) {
            return (
              <h1 className="text-slate-950 dark:text-white">{children}</h1>
            )
          },
          h2({ children }) {
            return (
              <h2 className="border-b border-slate-200/80 pb-1.5 text-slate-900 dark:border-slate-800/80 dark:text-slate-50">
                {children}
              </h2>
            )
          },
          h3({ children }) {
            return (
              <h3 className="text-slate-900 dark:text-slate-100">{children}</h3>
            )
          },
          blockquote({ children }) {
            return (
              <blockquote className="text-slate-700 dark:text-slate-300">
                {children}
              </blockquote>
            )
          },
          strong({ children }) {
            return (
              <strong className="text-slate-950 dark:text-white">
                {children}
              </strong>
            )
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
