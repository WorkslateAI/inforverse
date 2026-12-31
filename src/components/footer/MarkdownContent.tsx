import type { ReactNode } from 'react'

type Block =
  | { kind: 'heading'; level: number; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'quote'; text: string }
  | { kind: 'list'; ordered: boolean; items: string[] }
  | { kind: 'rule' }

function unescape(text: string): string {
  return text.replace(/\\([\[\]\\*])/g, '$1')
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g
  let key = 0
  for (const part of unescape(text).split(pattern)) {
    if (!part) continue
    if (part.startsWith('**') && part.endsWith('**')) {
      nodes.push(<strong key={key++}>{part.slice(2, -2)}</strong>)
    } else if (part.startsWith('*') && part.endsWith('*')) {
      nodes.push(<em key={key++}>{part.slice(1, -1)}</em>)
    } else {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link) {
        nodes.push(
          <a key={key++} href={link[2]} target="_blank" rel="noreferrer">
            {link[1]}
          </a>,
        )
      } else {
        nodes.push(part)
      }
    }
  }
  return nodes
}

export function parseMarkdown(markdown: string): Block[] {
  const blocks: Block[] = []
  let list: { ordered: boolean; items: string[] } | null = null

  const flushList = () => {
    if (list) {
      blocks.push({ kind: 'list', ordered: list.ordered, items: list.items })
      list = null
    }
  }

  for (const rawLine of markdown.split('\n')) {
    const line = rawLine.trimEnd()
    const trimmed = line.trim()

    const unordered = trimmed.match(/^[-*]\s+(.*)$/)
    const ordered = trimmed.match(/^\d+[.)]\s+(.*)$/)
    if (unordered || ordered) {
      const item = (unordered ?? ordered)![1]
      const isOrdered = Boolean(ordered)
      if (!list || list.ordered !== isOrdered) {
        flushList()
        list = { ordered: isOrdered, items: [] }
      }
      list.items.push(item)
      continue
    }
    flushList()

    if (!trimmed) continue
    if (/^-{3,}$/.test(trimmed)) {
      blocks.push({ kind: 'rule' })
      continue
    }
    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      blocks.push({ kind: 'heading', level: heading[1].length, text: heading[2] })
      continue
    }
    const quote = trimmed.match(/^>\s?(.*)$/)
    if (quote) {
      blocks.push({ kind: 'quote', text: quote[1] })
      continue
    }
    blocks.push({ kind: 'paragraph', text: trimmed })
  }
  flushList()
  return blocks
}

export default function MarkdownContent({ markdown }: { markdown: string }) {
  const blocks = parseMarkdown(markdown)
  return (
    <div className="markdown-content">
      {blocks.map((block, index) => {
        switch (block.kind) {
          case 'heading': {
            const Tag = `h${Math.min(block.level + 1, 6)}` as 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
            return <Tag key={index}>{renderInline(block.text)}</Tag>
          }
          case 'quote':
            return <blockquote key={index}>{renderInline(block.text)}</blockquote>
          case 'rule':
            return <hr key={index} />
          case 'list':
            return block.ordered ? (
              <ol key={index}>
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ol>
            ) : (
              <ul key={index}>
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ul>
            )
          default:
            return <p key={index}>{renderInline(block.text)}</p>
        }
      })}
    </div>
  )
}
