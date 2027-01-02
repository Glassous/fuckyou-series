/// <reference path="../env.d.ts" />
import MarkdownIt from 'markdown-it'
import type { MarkdownIt as MarkdownItType } from 'markdown-it'
import anchor from 'markdown-it-anchor'
import container from 'markdown-it-container'
import katexCtor from '@vscode/markdown-it-katex'
import hljs from 'highlight.js/lib/core'
import bash from 'highlight.js/lib/languages/bash'
import c from 'highlight.js/lib/languages/c'
import cpp from 'highlight.js/lib/languages/cpp'
import css from 'highlight.js/lib/languages/css'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import python from 'highlight.js/lib/languages/python'
import sql from 'highlight.js/lib/languages/sql'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'

export interface Heading {
  level: number
  text: string
  id: string
}

export interface MarkdownOptions {
  /** Enable KaTeX ($...$ and $$...$$). Default true. */
  math?: boolean
  /** Highlight fenced code blocks. Default true. */
  highlight?: boolean
  /** Built-in callout containers (tip/key/warning/note/exam/answer/template). Default true. */
  callouts?: boolean
  /** Collapsible `::: details` container. Default true. */
  details?: boolean
  /** Heading ids and hover anchors for headings present in the source. Default true. */
  anchor?: boolean
}

export interface IslandDescriptor {
  id: string
  name: string
  props: Record<string, unknown>
  body: string
  bodyHtml: string
  error?: string
}

export type MarkdownPart =
  | { kind: 'html'; html: string }
  | ({ kind: 'island' } & IslandDescriptor)

export interface MarkdownRenderer {
  md: MarkdownItType
  render: (source: string) => { html: string; headings: Heading[] }
  renderParts: (source: string) => { parts: MarkdownPart[]; headings: Heading[] }
  renderInline: (source: string) => string
  plain: (source: string) => string
}

export function slugify(text: string): string {
  return (
    text
      .trim()
      .toLowerCase()
      .replace(/<[^>]+>/g, '')
      .replace(/[\s]+/g, '-')
      .replace(/[^\p{L}\p{N}\-_]/gu, '')
      .replace(/-{2,}/g, '-')
      .replace(/^-+|-+$/g, '') || 'section'
  )
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Unwrap a CJS default export produced by Vite's interop. */
function unwrapDefault<T>(mod: T): T {
  const inner = (mod as { default?: T }).default
  return typeof inner === 'function' ? inner : mod
}

interface CalloutSpec {
  cls: string
  label: string
  icon: string
}

const CALLOUTS: Record<string, CalloutSpec> = {
  tip: { cls: 'callout-tip', label: '考点', icon: 'target' },
  key: { cls: 'callout-key', label: '必背', icon: 'bookmark' },
  warning: { cls: 'callout-warning', label: '易错', icon: 'alert' },
  note: { cls: 'callout-note', label: '补充', icon: 'info' },
  exam: { cls: 'callout-exam', label: '真题', icon: 'file' },
  pta: { cls: 'callout-pta', label: 'PTA 例题', icon: 'file' },
  answer: { cls: 'callout-answer', label: '解析', icon: 'check' },
  template: { cls: 'callout-template', label: '答题模板', icon: 'clipboard' },
}

const ICONS: Record<string, string> = {
  target:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  bookmark:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
  alert:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6"/><path d="M9 17h6"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>',
  clipboard:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>',
}

/** Parse the info string of an `::: island Name {...}` container. */
export function parseIslandInfo(info: string): {
  name: string
  rawProps: string
  props: Record<string, unknown>
  error?: string
} | null {
  const trimmed = info.trim()
  if (!trimmed.startsWith('island')) return null
  const rest = trimmed.slice('island'.length).trim()
  const match = /^([A-Za-z_][\w-]*)(?:\s+([\s\S]*))?$/.exec(rest)
  if (!match) return null
  const name = match[1]!
  const rawProps = (match[2] ?? '').trim()
  if (!rawProps) return { name, rawProps, props: {} }
  try {
    const parsed: unknown = JSON.parse(rawProps)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { name, rawProps, props: parsed as Record<string, unknown> }
    }
    return { name, rawProps, props: {}, error: '岛组件属性必须是 JSON 对象' }
  } catch {
    return { name, rawProps, props: {}, error: '岛组件属性不是合法 JSON' }
  }
}

export function createMarkdown(options: MarkdownOptions = {}): MarkdownRenderer {
  const {
    math = true,
    highlight = true,
    callouts = true,
    details = true,
    anchor: anchorEnabled = true,
  } = options

  if (highlight) {
    hljs.registerLanguage('bash', bash)
    hljs.registerLanguage('c', c)
    hljs.registerLanguage('cpp', cpp)
    hljs.registerLanguage('css', css)
    hljs.registerLanguage('java', java)
    hljs.registerLanguage('javascript', javascript)
    hljs.registerLanguage('json', json)
    hljs.registerLanguage('python', python)
    hljs.registerLanguage('sql', sql)
    hljs.registerLanguage('typescript', typescript)
    hljs.registerLanguage('xml', xml)
  }

  const md = new MarkdownIt({
    html: true,
    linkify: false,
    typographer: false,
    highlight: highlight
      ? (code, lang, langAttrs) => {
          const normalizedLang = (lang || '').trim().toLowerCase()
          if (normalizedLang === 'mermaid') {
            return `<pre class="mermaid">${escapeHtml(code)}</pre>`
          }
          const titleMatch = /(?:^|\s)title=(?:"([^"]+)"|'([^']+)'|(\S+))/.exec(langAttrs || '')
          const title = titleMatch?.[1] ?? titleMatch?.[2] ?? titleMatch?.[3] ?? ''
          const dataLang = normalizedLang ? ` data-lang="${escapeHtml(normalizedLang)}"` : ''
          const dataTitle = title ? ` data-title="${escapeHtml(title)}"` : ''
          if (normalizedLang && hljs.getLanguage(normalizedLang)) {
            const highlighted = hljs.highlight(code, {
              language: normalizedLang,
              ignoreIllegals: true,
            }).value
            return `<pre class="hljs"${dataLang}${dataTitle}><code class="language-${escapeHtml(normalizedLang)}">${highlighted}</code></pre>`
          }
          const cls = normalizedLang ? ` class="language-${escapeHtml(normalizedLang)}"` : ''
          return `<pre class="hljs"${dataLang}${dataTitle}><code${cls}>${escapeHtml(code)}</code></pre>`
        }
      : undefined,
  })

  if (anchorEnabled) {
    md.use(anchor, {
      level: [2, 3],
      slugify,
      permalink: anchor.permalink.linkInsideHeader({
        symbol: '#',
        placement: 'after',
        class: 'heading-anchor',
        ariaHidden: true,
      }),
    })
  }

  if (math) {
    md.use(unwrapDefault(katexCtor), { throwOnError: false, enableFencedBlocks: true })
  }

  md.renderer.rules.table_open = () => '<div class="table-wrap"><table>'
  md.renderer.rules.table_close = () => '</table></div>'

  if (callouts) {
    for (const [name, spec] of Object.entries(CALLOUTS)) {
      md.use(container, name, {
        render(tokens, idx) {
          const token = tokens[idx]!
          if (token.nesting !== 1) return '</div></div>\n'
          const custom = token.info.trim().slice(name.length).trim()
          const title = custom || spec.label
          return (
            `<div class="callout ${spec.cls}">` +
            `<div class="callout-title"><span class="callout-icon">${ICONS[spec.icon]}</span>` +
            `<span>${md.renderInline(title)}</span></div>` +
            `<div class="callout-body">`
          )
        },
      })
    }
  }

  if (details) {
    md.use(container, 'details', {
      render(tokens, idx) {
        const token = tokens[idx]!
        if (token.nesting !== 1) return '</div></details>\n'
        const title = token.info.trim().slice('details'.length).trim() || '展开查看'
        return (
          `<details class="fold"><summary><span class="fold-chevron"></span>` +
          `<span>${md.renderInline(title)}</span></summary><div class="fold-body">`
        )
      },
    })
  }

  // Islands are intercepted by renderParts before HTML generation. This
  // fallback keeps a readable placeholder for direct md.render() calls.
  md.use(container, 'island', {
    validate(params) {
      return params.trim().startsWith('island')
    },
    render(tokens, idx) {
      const token = tokens[idx]!
      if (token.nesting !== 1) return '</div>\n'
      const parsed = parseIslandInfo(token.info)
      return `<div class="md-island-placeholder" data-island="${escapeHtml(parsed?.name ?? 'unknown')}">`
    },
  })

  function renderWithHeadings(source: string): { html: string; headings: Heading[] } {
    const env: Record<string, unknown> = {}
    const tokens = md.parse(source, env)
    const html = md.renderer.render(tokens, md.options, env)
    const headings: Heading[] = []
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i]!
      if (token.type !== 'heading_open') continue
      const level = Number(token.tag.slice(1))
      const id = token.attrGet('id')
      const inline = tokens[i + 1]
      if ((level !== 2 && level !== 3) || id == null || !inline) continue
      headings.push({ level, text: String(inline.content), id: String(id) })
    }
    return { html, headings }
  }

  function render(source: string): { html: string; headings: Heading[] } {
    return renderWithHeadings(source)
  }

  function renderParts(source: string): { parts: MarkdownPart[]; headings: Heading[] } {
    const normalized = source.replace(/\r\n/g, '\n')
    const lines = normalized.split('\n')
    const env: Record<string, unknown> = {}
    const tokens = md.parse(normalized, env)

    interface Found {
      start: number
      end: number
      info: string
    }
    const found: Found[] = []
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i]!
      if (token.type !== 'container_island_open' || token.level !== 0) continue
      const start = token.map?.[0] ?? 0
      const lastLine = token.map?.[1] ?? start + 1
      const end = Math.min(lines.length, lastLine + 1)
      found.push({ start, end, info: token.info ?? '' })

      // Skip the island's children so nested containers are not treated as top-level islands.
      let depth = 1
      i++
      while (i < tokens.length && depth > 0) {
        const inner = tokens[i]!
        if (inner.type === 'container_island_open') depth++
        else if (inner.type === 'container_island_close') depth--
        i++
      }
      i--
    }

    const parts: MarkdownPart[] = []
    const headings: Heading[] = []
    let cursor = 0
    let serial = 0

    for (const block of found) {
      if (block.start > cursor) {
        const sourceSlice = lines.slice(cursor, block.start).join('\n')
        const rendered = renderWithHeadings(sourceSlice)
        if (rendered.html.trim()) parts.push({ kind: 'html', html: rendered.html })
        headings.push(...rendered.headings)
      }

      const start = Math.max(block.start, cursor)
      const end = Math.max(block.end, start)
      const raw = lines.slice(start, end)
      const bodyLines = raw.slice(1)
      if (bodyLines.length && /^\s*:{3,}\s*$/.test(bodyLines[bodyLines.length - 1] ?? '')) {
        bodyLines.pop()
      }
      const body = bodyLines.join('\n')
      const bodyRendered = renderWithHeadings(body)
      const parsed = parseIslandInfo(block.info)
      const name = parsed?.name ?? 'Unknown'
      parts.push({
        kind: 'island',
        id: `${name.toLowerCase()}-${start}-${serial++}`,
        name,
        props: parsed?.props ?? {},
        body,
        bodyHtml: bodyRendered.html,
        error: parsed?.error ?? (parsed ? undefined : '无法解析岛组件的声明'),
      })
      headings.push(...bodyRendered.headings)
      cursor = end
    }

    if (cursor < lines.length) {
      const rendered = renderWithHeadings(lines.slice(cursor).join('\n'))
      if (rendered.html.trim()) parts.push({ kind: 'html', html: rendered.html })
      headings.push(...rendered.headings)
    }

    return { parts, headings }
  }

  function renderInline(source: string): string {
    return md.renderInline(source)
  }

  return {
    md,
    render,
    renderParts,
    renderInline,
    plain: toPlainText,
  }
}

export const markdownIslandPlaceholderClass = 'md-island-placeholder'

/** Turn common LaTeX into readable text for search snippets. */
export function latexToText(src: string): string {
  return src
    .replace(/\\(?:text|mathrm|mathbf|mathit|mathcal|mathbb|operatorname)\{([^{}]*)\}/g, '$1')
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
    .replace(/\\(?:left|right|big|Big|bigl|bigr)\b/g, '')
    .replace(/\\(?:,|;|!|quad|qquad)/g, ' ')
    .replace(/\\(?:le|leq)\b/g, '≤')
    .replace(/\\(?:ge|geq)\b/g, '≥')
    .replace(/\\(?:ne|neq)\b/g, '≠')
    .replace(/\\times\b/g, '×')
    .replace(/\\cdot\b/g, '·')
    .replace(/\\approx\b/g, '≈')
    .replace(/\\infty\b/g, '∞')
    .replace(/\\(?:rightarrow|to)\b/g, '→')
    .replace(/\\(?:Rightarrow|implies)\b/g, '⇒')
    .replace(/\\(?:leftarrow|gets)\b/g, '←')
    .replace(/\\(?:circ)\b/g, '°')
    .replace(/\\[a-zA-Z]+/g, '')
    .replace(/[{}]/g, '')
}

function collectJsonStrings(value: unknown, out: string[]) {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) for (const item of value) collectJsonStrings(item, out)
  else if (value && typeof value === 'object') {
    for (const item of Object.values(value)) collectJsonStrings(item, out)
  }
}

/** Keep the human-readable content of an island's JSON props out of search noise. */
function islandPropsText(line: string): string {
  const marker = line.indexOf('island')
  if (marker === -1) return ' '
  const rest = line.slice(marker + 'island'.length).trim()
  const match = /^([A-Za-z_][\w-]*)(?:\s+([\s\S]*))?$/.exec(rest)
  if (!match?.[2]) return ' '
  try {
    const out: string[] = []
    collectJsonStrings(JSON.parse(match[2]), out)
    return ` ${out.join(' ')} `
  } catch {
    return ' '
  }
}

/** Plain text for search indexing and word counts. */
export function toPlainText(source: string): string {
  return source
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^[ \t]*:{3,}[ \t]*island\b[^\n]*$/gm, (line) => islandPropsText(line))
    .replace(/:::+[^\n]*/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$([^$\n]+?)\$/g, (_match, tex: string) => ` ${latexToText(tex)} `)
    .replace(/[#*_`>|\-[\]()$\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export const defaultMarkdown = createMarkdown()
