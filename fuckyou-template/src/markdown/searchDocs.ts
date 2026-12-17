import type { SearchDoc } from '../site/types'
import { slugify, toPlainText } from './core'

export interface SearchableArticle {
  id: string
  title: string
  /** Route path, e.g. /ch03/02-matrix-chain */
  path: string
  /** Breadcrumb group shown in results, e.g. chapter title. */
  group?: string
  summary?: string
  tags?: string[]
  /** Raw Markdown body (without frontmatter). */
  body: string
}

function sectionTexts(body: string) {
  const lines = body.replace(/\r\n/g, '\n').split('\n')
  const sections: { title: string; level: number; id: string; lines: string[] }[] = []
  let inFence = false
  let current: { title: string; level: number; id: string; lines: string[] } | null = null

  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence
    const heading = !inFence ? /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line) : null
    if (heading) {
      const title = heading[2]!.replace(/\s*\{#[^}]+\}\s*$/, '').trim()
      current = {
        title,
        level: heading[1]!.length,
        id: slugify(title),
        lines: [],
      }
      sections.push(current)
      continue
    }
    if (current) current.lines.push(line)
  }

  return sections.map((section) => ({
    ...section,
    text: toPlainText(section.lines.join('\n')),
  }))
}

/**
 * Build SearchDoc entries (one document entry plus one per h2/h3 section)
 * from articles whose bodies are Markdown.
 */
export function buildSearchDocs(
  articles: SearchableArticle[],
  options: { includeSections?: boolean } = {},
): SearchDoc[] {
  const includeSections = options.includeSections !== false
  const docs: SearchDoc[] = []
  for (const article of articles) {
    const meta = [article.summary ?? '', ...(article.tags ?? [])].join(' ')
    const plain = toPlainText(article.body)
    docs.push({
      id: `${article.id}:doc`,
      title: article.title,
      group: article.group,
      text: `${meta} ${plain}`.trim(),
      path: article.path,
      snippet: article.summary,
      kind: 'doc',
    })
    if (!includeSections) continue
    for (const section of sectionTexts(article.body)) {
      docs.push({
        id: `${article.id}:${section.id}`,
        title: section.title,
        group: article.group,
        section: article.title,
        text: section.text || section.title,
        path: article.path,
        hash: section.id,
        kind: 'section',
      })
    }
  }
  return docs
}
