import { computed } from 'vue'
import { createReviewSite } from '@fuckyou/template'
import { buildSearchDocs } from '@fuckyou/template/markdown'
import BrandMark from '@/components/BrandMark.vue'
import { chapters, flatArticles, getChapter } from '@/content'
import { WEIGHT_TEXT } from '@/content/chapters'

export const site = createReviewSite({
  appId: 'python-review',
  brand: {
    title: 'Python 程序设计',
    subtitle: '期末速成与复习',
    mark: BrandMark,
  },
  navigation: computed(() => ({
    home: { title: '总目录 · 复习路线' },
    links: [{ id: 'practice', title: '刷题练习', to: '/practice', icon: 'Zap', progress: false }],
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
      })),
    })),
  })),
  search: {
    placeholder: '搜索考点、函数、题目，例如：axis / loc / 水仙花数 / 文件模式',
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
