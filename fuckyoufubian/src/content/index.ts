import {
  frontmatterStrings,
  parseFrontmatter,
  toPlainText,
  type Frontmatter,
} from '@fuckyou/template/markdown'
import { modules, type ModuleMeta } from './modules'

const rawModules = import.meta.glob('./*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export interface FubianArticle {
  id: string
  moduleId: string
  title: string
  summary: string
  tags: string[]
  keywords: string[]
  goals: string[]
  relatedIds: string[]
  order: number
  body: string
  plain: string
  words: number
}

function countWords(text: string): number {
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length
  const latin = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) ?? []).length
  return cjk + latin
}

function text(data: Frontmatter, key: string): string {
  const value = data[key]
  return value === undefined ? '' : Array.isArray(value) ? value.join(' ') : String(value)
}

export const articles: FubianArticle[] = Object.entries(rawModules)
  .map(([path, raw]) => {
    const { data, content } = parseFrontmatter(raw)
    const id = text(data, 'id') || path.replace(/^\.\//, '').replace(/\.md$/, '')
    const plain = toPlainText(content)
    return {
      id,
      moduleId: text(data, 'moduleId'),
      title: text(data, 'title') || id,
      summary: text(data, 'summary'),
      tags: frontmatterStrings(data.tags),
      keywords: frontmatterStrings(data.keywords),
      goals: frontmatterStrings(data.goals),
      relatedIds: frontmatterStrings(data.relatedIds),
      order: typeof data.order === 'number' ? data.order : 999,
      body: content,
      plain,
      words: countWords(plain),
    }
  })
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id))

const byId = new Map(articles.map((article) => [article.id, article]))
const orderIndex = new Map(articles.map((article, index) => [article.id, index]))

export const articleCount = articles.length

export function getArticle(id: string): FubianArticle | undefined {
  return byId.get(id)
}

export function articleIndexOf(id: string): number {
  return orderIndex.get(id) ?? -1
}

/** 目次与页眉用的编号，01–28 */
export function articleNumber(id: string): string {
  const index = articleIndexOf(id)
  return index < 0 ? '--' : String(index + 1).padStart(2, '0')
}

export function exampleCount(article: FubianArticle): number {
  return (article.body.match(/^::: island Example /gm) ?? []).length
}

export const totalExamples = articles.reduce((sum, article) => sum + exampleCount(article), 0)

export function readingMinutes(article: FubianArticle): number {
  return Math.max(3, Math.round(article.words / 320))
}

export const totalMinutes = articles.reduce((sum, article) => sum + readingMinutes(article), 0)

export function articlesOfModule(moduleId: string): FubianArticle[] {
  return articles.filter((article) => article.moduleId === moduleId)
}

export const groupedModules: (ModuleMeta & { articles: FubianArticle[] })[] = modules.map(
  (module) => ({
    ...module,
    articles: articlesOfModule(module.id),
  }),
)

export function neighborsOf(id: string): {
  prev?: FubianArticle
  next?: FubianArticle
} {
  const index = articleIndexOf(id)
  if (index < 0) return {}
  return {
    prev: index > 0 ? articles[index - 1] : undefined,
    next: index < articles.length - 1 ? articles[index + 1] : undefined,
  }
}
