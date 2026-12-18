import { computed } from 'vue'
import { createReviewSite } from '@fuckyou/template'
import { buildSearchDocs } from '@fuckyou/template/markdown'
import BrandMark from '@/components/BrandMark.vue'
import { chapters, flatArticles, getChapter } from '@/content'
import { WEIGHT_TEXT } from '@/content/chapters'

export const site = createReviewSite({
  appId: 'algo-review',
  brand: {
    title: '算法设计与分析',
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
        tag: article.tags.includes('超重要')
          ? { text: '超重要', tone: 'super' as const }
          : undefined,
      })),
    })),
  })),
  search: {
    placeholder: '搜索考点、公式、题目，例如：矩阵连乘 / 上界函数 / 甘特图',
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
