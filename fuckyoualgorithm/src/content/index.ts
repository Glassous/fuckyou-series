import { parseFrontmatter, defaultMarkdown, toPlainText, type Heading } from '@fuckyou/template/markdown'
import { CHAPTERS, type ChapterMeta } from './chapters'

const rawModules = import.meta.glob('./**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export interface Article {
  /** 路由路径，如 ch03/02-matrix-chain */
  slug: string
  chapterId: string
  order: number
  title: string
  desc: string
  tags: string[]
  /** 原始 markdown 正文 */
  body: string
  /** 纯文本，用于搜索与字数统计 */
  plain: string
  words: number
}

export interface Chapter extends ChapterMeta {
  articles: Article[]
  words: number
}

function countWords(text: string): number {
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length
  const latin = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) ?? []).length
  return cjk + latin
}

export const articles: Article[] = Object.entries(rawModules)
  .map(([path, raw]) => {
    const slug = path.replace(/^\.\//, '').replace(/\.md$/, '')
    const { data, content } = parseFrontmatter(raw)
    const plain = toPlainText(content)
    const tags = data.tags
    return {
      slug,
      chapterId: slug.split('/')[0] ?? '',
      order: typeof data.order === 'number' ? data.order : 999,
      title: String(data.title ?? slug),
      desc: String(data.desc ?? ''),
      tags: Array.isArray(tags) ? tags : typeof tags === 'string' ? [tags] : [],
      body: content,
      plain,
      words: countWords(plain),
    }
  })
  .sort((a, b) => a.slug.localeCompare(b.slug))

export const chapters: Chapter[] = CHAPTERS.map((meta) => {
  const list = articles
    .filter((a) => a.chapterId === meta.id)
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug))
  return { ...meta, articles: list, words: list.reduce((sum, a) => sum + a.words, 0) }
}).filter((c) => c.articles.length > 0)

/** 按「章节顺序 → 章节内顺序」排好的全篇线性序列 */
export const flatArticles: Article[] = chapters.flatMap((c) => c.articles)

const bySlug = new Map(flatArticles.map((a) => [a.slug, a]))
const chapterById = new Map(chapters.map((c) => [c.id, c]))

export function getArticle(slug: string): Article | undefined {
  return bySlug.get(slug)
}

export function getChapter(id: string): Chapter | undefined {
  return chapterById.get(id)
}

export function getNeighbors(slug: string): { prev?: Article; next?: Article } {
  const i = flatArticles.findIndex((a) => a.slug === slug)
  if (i === -1) return {}
  return { prev: flatArticles[i - 1], next: flatArticles[i + 1] }
}

export function getFirstArticle(chapterId: string): Article | undefined {
  return chapterById.get(chapterId)?.articles[0]
}

const renderCache = new Map<string, { html: string; headings: Heading[] }>()

/** 按需渲染并缓存，避免启动时把全部正文渲染一遍 */
export function getRendered(article: Article): { html: string; headings: Heading[] } {
  let cached = renderCache.get(article.slug)
  if (!cached) {
    cached = defaultMarkdown.render(article.body)
    renderCache.set(article.slug, cached)
  }
  return cached
}

export const totalWords = flatArticles.reduce((sum, a) => sum + a.words, 0)
