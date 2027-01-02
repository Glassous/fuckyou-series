import { computed } from 'vue'
import { createReviewSite } from '@fuckyou/template'
import { buildSearchDocs } from '@fuckyou/template/markdown'
import BrandMark from '@/components/BrandMark.vue'
import { chapters, flatArticles, getChapter } from '@/content'
import { WEIGHT_TEXT } from '@/content/chapters'

function articleTag(tags: string[]) {
  if (tags.includes('超重要')) return { text: '超重要', tone: 'super' as const }
  if (tags.includes('重点')) return { text: '重点', tone: 'danger' as const }
  return undefined
}

export const site = createReviewSite({
  appId: 'arch-review',
  brand: {
    title: '软件体系结构与设计模式',
    subtitle: '期末复习手册',
    mark: BrandMark,
  },
  navigation: computed(() => ({
    home: { title: '总目录 · 复习路线' },
    groupsLabel: '章节目录',
    groups: chapters.map((chapter) => ({
      id: chapter.id,
      label: chapter.label,
      title: chapter.title,
      icon: chapter.icon,
      tag: {
        text: WEIGHT_TEXT[chapter.weight] ?? '',
        tone: chapter.weight === 3 ? 'danger' : chapter.weight === 2 ? 'key' : 'muted',
      },
      items: chapter.articles.map((article) => ({
        id: article.slug,
        title: article.title,
        to: `/${article.slug}`,
        tag: articleTag(article.tags),
      })),
    })),
  })),
  search: {
    placeholder: '搜索考点、风格或模式，例如：B/S / 管道过滤器 / 工厂方法 / 抽象工厂 / 双生命周期 / Client',
    docs: () =>
      buildSearchDocs(
        flatArticles.map((article) => ({
          id: article.slug,
          title: article.title,
          path: `/${article.slug}`,
          group: getChapter(article.chapterId)?.title,
          summary: article.desc,
          tags: article.tags,
          body: article.body,
        })),
      ),
  },
})
