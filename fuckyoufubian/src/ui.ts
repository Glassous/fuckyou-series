import { computed } from 'vue'
import { createReviewSite, type NavItem } from '@fuckyou/template'
import { buildSearchDocs } from '@fuckyou/template/markdown'
import BrandMark from '@/components/BrandMark.vue'
import { articles, groupedModules } from '@/content'
import type { ModuleMeta } from '@/content/modules'

const moduleIcons: Record<string, string> = {
  basics: 'Compass',
  analytic: 'SquareFunction',
  integral: 'Sigma',
  series: 'Layers',
  residue: 'Target',
  transform: 'Repeat',
  exam: 'FileCheck',
  appendix: 'Bookmark',
}

export const site = createReviewSite({
  appId: 'fufubian',
  brand: {
    title: '复变函数与积分变换',
    subtitle: '期末复习手册',
    mark: BrandMark,
  },
  theme: {
    legacyKeys: ['fufubian.theme.v1'],
  },
  progress: {
    markOnVisit: true,
    legacy: {
      keys: ['fufubian.progress.v1'],
      parse: (raw) => {
        try {
          const parsed = JSON.parse(raw) as { visited?: unknown }
          return Array.isArray(parsed.visited)
            ? parsed.visited.filter((id): id is string => typeof id === 'string')
            : null
        } catch {
          return null
        }
      },
    },
  },
  navigation: computed(() => ({
    home: { title: '总目录 · 复习地图' },
    groupsLabel: '模块目录',
    groups: groupedModules
      .filter((module) => module.articles.length > 0)
      .map((module) => ({
        id: module.id,
        label: `模块 ${module.numeral}`,
        title: module.name,
        icon: moduleIcons[module.id] ?? 'BookOpen',
        items: module.articles.map<NavItem>((article) => ({
          id: article.id,
          title: article.title,
          to: `/article/${article.id}`,
        })),
      })),
  })),
  search: {
    placeholder: '搜索标题、关键词或小节：留数、收敛半径、2026…',
    docs: () =>
      buildSearchDocs(
        articles.map((article) => ({
          id: article.id,
          title: article.title,
          path: `/article/${article.id}`,
          group: moduleOf(article.moduleId)?.name,
          summary: `${article.summary} ${article.keywords.join(' ')}`,
          tags: article.tags,
          body: article.body,
        })),
      ),
  },
})

function moduleOf(moduleId: string): ModuleMeta | undefined {
  return groupedModules.find((module) => module.id === moduleId)
}
