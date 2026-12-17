import { describe, expect, it } from 'vitest'
import { createReviewSite } from '../src/site/createReviewSite'
import { searchInternals } from '../src/site/search'
import type { SearchDoc } from '../src/site/types'

const docs: SearchDoc[] = [
  {
    id: 'a:doc',
    title: '矩阵连乘',
    group: '动态规划',
    text: '区间划分 最优子结构 矩阵连乘 递推式',
    path: '/ch03/matrix-chain',
    kind: 'doc',
  },
  {
    id: 'a:s1',
    title: '递推式',
    group: '动态规划',
    section: '矩阵连乘',
    text: 'm[i][j] 等于枚举分割点',
    path: '/ch03/matrix-chain',
    hash: '递推式',
    kind: 'section',
  },
  {
    id: 'a:s2',
    title: '贪心选择',
    group: '贪心',
    section: '活动安排',
    text: '按结束时间排序',
    path: '/ch01/activity',
    hash: '贪心选择',
    kind: 'section',
  },
]

describe('search ranking', () => {
  it('prefers title matches and supports loose punctuation matching', () => {
    const hits = searchInternals.rankDocs(docs, '矩阵连乘', 3, 24)
    expect(hits[0]?.path).toBe('/ch03/matrix-chain')
    const loose = searchInternals.rankDocs(docs, 'mij', 3, 24)
    expect(loose.some((hit) => hit.id === 'a:s1')).toBe(true)
  })

  it('caps hits per document', () => {
    const many: SearchDoc[] = ['1', '2', '3', '4'].map((n) => ({
      ...docs[0]!,
      id: `a:${n}`,
      title: `矩阵连乘 ${n}`,
    }))
    const hits = searchInternals.rankDocs(many, '矩阵连乘', 2, 24)
    expect(hits).toHaveLength(2)
  })
})

describe('review site progress', () => {
  it('tracks visits against navigation items only', () => {
    const site = createReviewSite({
      appId: 'test-app',
      brand: { title: '测试' },
      navigation: {
        groups: [
          {
            id: 'ch01',
            title: '第一章',
            items: [
              { id: 'one', title: '一', to: '/one' },
              { id: 'two', title: '二', to: '/two' },
            ],
          },
        ],
        links: [{ id: 'practice', title: '刷题', to: '/practice', progress: false }],
      },
    })
    expect(site.progress.overall.value).toEqual({ done: 0, total: 2, ratio: 0 })
    site.progress.markRead('one')
    expect(site.progress.isRead('one')).toBe(true)
    expect(site.progress.overall.value.done).toBe(1)
    site.progress.toggle('one')
    expect(site.progress.isRead('one')).toBe(false)
    site.progress.markRead('practice')
    expect(site.progress.overall.value.done).toBe(0)
  })
})
