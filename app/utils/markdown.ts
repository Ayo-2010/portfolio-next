import MarkdownIt from 'markdown-it'

export interface Heading {
  level: number
  id: string
  text: string
}

const markdown = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  breaks: false
})

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
}

/**
 * Renders an essay body to HTML and returns the heading outline for the
 * on-page table of contents. Heading ids are deterministic and unique.
 */
export function renderMarkdown(body: string): { html: string; headings: Heading[] } {
  const tokens = markdown.parse(body, {})
  const seen = new Map<string, number>()
  const headings: Heading[] = []

  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]
    if (!token || token.type !== 'heading_open') continue

    const inline = tokens[index + 1]
    const text = inline?.content ?? ''
    const base = slugify(text) || 'section'
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)

    const id = count === 0 ? base : `${base}-${count + 1}`
    token.attrSet('id', id)
    headings.push({ level: Number(token.tag.replace('h', '')), id, text })
  }

  return {
    // Long code samples scroll horizontally on narrow screens, so the block
    // needs to be reachable by keyboard (WCAG 2.1.1).
    html: markdown.renderer.render(tokens, markdown.options, {}).replace(/<pre>/g, '<pre tabindex="0">'),
    headings: headings.filter((heading) => heading.level === 2)
  }
}
