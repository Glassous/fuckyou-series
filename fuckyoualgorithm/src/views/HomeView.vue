<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { AppIcon, useReviewSite } from '@fuckyou/template'
import { chapters, flatArticles, getChapter, getFirstArticle, totalWords } from '@/content'
import { WEIGHT_TEXT } from '@/content/chapters'

const site = useReviewSite()
const { isRead } = site.progress
const overall = site.progress.overall

function chapterProgress(slugs: string[]) {
  const done = slugs.filter((slug) => isRead(slug)).length
  return { done, total: slugs.length, ratio: slugs.length ? done / slugs.length : 0 }
}

onMounted(() => {
  document.title = '算法设计与分析 · 期末复习手册'
})

const stats = computed(() => [
  { label: '复习模块', value: String(chapters.length) },
  { label: '知识页', value: String(flatArticles.length) },
  { label: '总字数', value: `${(totalWords / 10000).toFixed(1)} 万` },
])

const superArticles = computed(() => flatArticles.filter((a) => a.tags.includes('超重要')))

const routes = [
  {
    step: '01',
    title: '先啃 3 道大题',
    score: '50 分',
    desc: '矩阵连乘填表、装载问题两种分支限界、多机调度甘特图。每类手算 3 遍，练到能默写。',
    to: '/ch03/02-matrix-chain',
    icon: 'Target',
  },
  {
    step: '02',
    title: '再背简答题',
    score: '30 分',
    desc: '14 个标准答案的关键词：分治四特征、二分复杂度、DP 四步、DP vs 贪心、回溯 vs 分支限界。',
    to: '/exam/06-short-answers',
    icon: 'PenLine',
  },
  {
    step: '03',
    title: '最后刷填空',
    score: '20 分',
    desc: '名词定义、要素、数据结构、上界函数。原题重复率极高，15 分钟能背完一张速查表。',
    to: '/exam/07-fill-blanks',
    icon: 'Flame',
  },
]

const paperStructure = [
  {
    type: '一、填空题',
    count: '10 空',
    score: '20 分',
    focus: '名词定义、算法要素、数据结构、上界函数剪枝条件',
    tip: '原题重复率极高，背速查表',
  },
  {
    type: '二、简答题',
    count: '3 题',
    score: '30 分',
    focus: '渐进阶排序、二分搜索、DP 步骤、DP vs 贪心、回溯 vs 分支限界',
    tip: '分点作答，按点给分',
  },
  {
    type: '三、算法设计题',
    count: '3 题',
    score: '10 + 20 + 20',
    focus: '多机调度、矩阵连乘、装载问题、0-1 背包、LCS、活动安排',
    tip: '过程比结论值钱，表格必须画全',
  },
]

const weightClass: Record<number, string> = {
  3: 'text-[var(--c-warn)] bg-[var(--c-warn-soft)] border-[var(--c-warn)]/25',
  2: 'text-[var(--c-key)] bg-[var(--c-key-soft)] border-[var(--c-key)]/25',
  1: 'text-muted bg-surface-2 border-line',
}
</script>

<template>
  <div class="mx-auto max-w-[1240px] px-4 pt-8 pb-24 sm:px-8 sm:pt-12">
    <!-- ───────── 头图 ───────── -->
    <section class="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-10">
      <div
        class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-[0.07]"
        style="background: radial-gradient(circle, var(--accent) 0%, transparent 70%)"
      />
      <p class="font-mono text-xs tracking-widest text-accent uppercase">Final Review · 期末复习</p>
      <h1 class="mt-1 max-w-[660px]">
        <span class="sr-only">算法设计与分析</span>
        <!-- 标题字标：O(n) —— 环形 O 中放入线性递增的柱形 -->
        <svg
          viewBox="0 0 660 148"
          class="block h-auto w-full"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="56" cy="74" r="44" fill="none" stroke="var(--accent)" stroke-width="9" />
          <rect x="31" y="88" width="9" height="16" rx="2" fill="var(--accent)" opacity="0.28" />
          <rect x="46" y="76" width="9" height="28" rx="2" fill="var(--accent)" opacity="0.5" />
          <rect x="61" y="64" width="9" height="40" rx="2" fill="var(--accent)" opacity="0.74" />
          <rect x="76" y="52" width="9" height="52" rx="2" fill="var(--accent)" />
          <text
            x="124"
            y="92"
            font-size="42"
            font-weight="700"
            style="font-family: var(--font-mono); fill: var(--ink-2)"
          >
            (n)
          </text>
          <line
            x1="210"
            y1="30"
            x2="210"
            y2="118"
            stroke="var(--line)"
            stroke-width="2"
            stroke-linecap="round"
          />
          <text
            x="238"
            y="84"
            font-size="54"
            font-weight="800"
            letter-spacing="3"
            textLength="398"
            lengthAdjust="spacing"
            style="font-family: var(--font-sans); fill: var(--ink)"
          >
            算法设计与分析
          </text>
          <rect x="238" y="111" width="22" height="4" rx="2" fill="var(--accent)" />
          <text
            x="272"
            y="118"
            font-size="12.5"
            font-weight="600"
            letter-spacing="3"
            textLength="286"
            lengthAdjust="spacing"
            style="font-family: var(--font-mono); fill: var(--muted)"
          >
            ALGORITHM DESIGN &amp; ANALYSIS
          </text>
          <line
            x1="574"
            y1="113"
            x2="636"
            y2="113"
            stroke="var(--line)"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </h1>
      <p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-2">
        这门课考的不是「会不会写代码」，而是<strong>会不会手算过程 + 会不会背概念</strong>。
        三道大题（50 分）几乎年年同型，把过程练到能默写，及格线就稳了。
      </p>

      <div class="mt-6 flex flex-wrap items-center gap-3">
        <RouterLink
          :to="`/${getFirstArticle('guide')?.slug ?? ''}`"
          class="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <AppIcon name="Compass" class="h-4 w-4" />
          <span>从复习导览开始</span>
        </RouterLink>
        <RouterLink
          to="/exam/01-2024-2025"
          class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
        >
          <AppIcon name="FileCheck" class="h-4 w-4" />
          <span>真题演练</span>
        </RouterLink>
        <RouterLink
          to="/ref/03-one-page"
          class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
        >
          <AppIcon name="Bookmark" class="h-4 w-4" />
          <span>考前 30 分钟一页纸</span>
        </RouterLink>
      </div>

      <dl class="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-6 sm:max-w-md">
        <div v-for="s in stats" :key="s.label">
          <dt class="text-xs text-muted">{{ s.label }}</dt>
          <dd class="mt-1 font-mono text-xl font-bold text-ink sm:text-2xl">{{ s.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- ───────── 超重要独立模块 ───────── -->
    <section v-if="superArticles.length" class="mt-12">
      <div class="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="flex items-center gap-2 text-lg font-bold text-ink">
          <span
            class="inline-flex flex-none text-[var(--c-warn)]"
            title="超重要"
            aria-label="超重要"
          >
            <AppIcon name="Flame" class="h-4 w-4" />
          </span>
          <span>独立专题 · 手算全解</span>
        </h2>
        <span class="text-xs text-muted">单独成页 · 优先吃透这 {{ superArticles.length }} 个模块</span>
      </div>
      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <RouterLink
          v-for="article in superArticles"
          :key="article.slug"
          :to="`/${article.slug}`"
          class="card card-hover group flex flex-col border-[var(--c-warn)]/25 p-5"
        >
          <span class="font-mono text-xs text-muted">
            {{ getChapter(article.chapterId)?.label }} · {{ getChapter(article.chapterId)?.title }}
          </span>
          <h3
            class="mt-2 flex items-center gap-1.5 text-base font-semibold text-ink transition group-hover:text-accent"
          >
            <span
              class="inline-flex flex-none text-[var(--c-warn)]"
              title="超重要"
              aria-label="超重要"
            >
              <AppIcon name="Flame" class="h-4 w-4" />
            </span>
            <span>{{ article.title }}</span>
          </h3>
          <p class="mt-2 flex-1 text-[13px] leading-relaxed text-muted">{{ article.desc }}</p>
          <span class="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent">
            <span>开始学习</span>
            <AppIcon
              name="ArrowRight"
              class="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
            />
          </span>
        </RouterLink>
      </div>
    </section>

    <!-- ───────── 复习路线 ───────── -->
    <section class="mt-12">
      <div class="mb-4 flex items-baseline justify-between">
        <h2 class="text-lg font-bold text-ink">三步复习路线</h2>
        <span class="text-xs text-muted">按分值倒排，先拿大头</span>
      </div>
      <div class="grid gap-4 md:grid-cols-3">
        <RouterLink
          v-for="r in routes"
          :key="r.step"
          :to="r.to"
          class="card card-hover group flex flex-col p-5"
        >
          <div class="flex items-center justify-between">
            <span class="font-mono text-2xl font-bold text-line transition group-hover:text-accent">
              {{ r.step }}
            </span>
            <span
              class="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-ink"
            >
              {{ r.score }}
            </span>
          </div>
          <h3 class="mt-3 flex items-center gap-2 text-base font-semibold text-ink">
            <AppIcon :name="r.icon" class="h-4 w-4 text-accent" />
            <span>{{ r.title }}</span>
          </h3>
          <p class="mt-2 flex-1 text-[13px] leading-relaxed text-muted">{{ r.desc }}</p>
        </RouterLink>
      </div>
    </section>

    <!-- ───────── 试卷结构 ───────── -->
    <section class="mt-12">
      <div class="mb-4 flex items-baseline justify-between">
        <h2 class="text-lg font-bold text-ink">试卷结构 · 100 分钟 / 100 分</h2>
        <span class="text-xs text-muted">近三年题型完全同构</span>
      </div>
      <div class="card overflow-hidden">
        <div class="table-wrap !m-0 !border-0 !rounded-none">
          <table>
            <thead>
              <tr>
                <th>题型</th>
                <th>题量</th>
                <th>分值</th>
                <th>考什么</th>
                <th>拿分要点</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in paperStructure" :key="row.type">
                <td class="font-semibold text-ink">{{ row.type }}</td>
                <td class="font-mono text-[13px] text-muted">{{ row.count }}</td>
                <td class="font-mono text-[13px] font-semibold text-accent">{{ row.score }}</td>
                <td class="text-[13.5px] text-ink-2">{{ row.focus }}</td>
                <td class="text-[13px] text-muted">{{ row.tip }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ───────── 总目录 ───────── -->
    <section id="toc" class="mt-12">
      <div class="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="text-lg font-bold text-ink">总目录</h2>
        <span class="text-xs text-muted">
          已读 {{ overall.done }} / {{ overall.total }} 页
        </span>
      </div>

      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="chapter in chapters"
          :key="chapter.id"
          class="card flex flex-col p-5"
        >
          <RouterLink
            :to="`/${chapter.articles[0]?.slug ?? ''}`"
            class="group flex items-start gap-3"
          >
            <span
              class="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-surface-2 text-ink-2 transition group-hover:bg-accent group-hover:text-white"
            >
              <AppIcon :name="chapter.icon" class="h-4 w-4" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="flex items-center gap-2">
                <span class="font-mono text-xs text-muted">{{ chapter.label }}</span>
                <span
                  class="rounded border px-1.5 py-px text-[10px] font-semibold"
                  :class="weightClass[chapter.weight]"
                >
                  {{ WEIGHT_TEXT[chapter.weight] }}
                </span>
              </span>
              <span
                class="mt-0.5 block text-base font-semibold text-ink transition group-hover:text-accent"
              >
                {{ chapter.title }}
              </span>
            </span>
          </RouterLink>

          <p class="mt-3 text-[13px] leading-relaxed text-muted">{{ chapter.focus }}</p>

          <ul class="mt-4 flex-1 space-y-1 border-t border-line pt-3">
            <li v-for="article in chapter.articles" :key="article.slug">
              <RouterLink
                :to="`/${article.slug}`"
                class="flex items-start gap-2 rounded px-1 py-1 text-[13px] leading-snug text-ink-2 transition hover:bg-surface-2 hover:text-accent"
              >
                <span
                  class="mt-1.5 h-1.5 w-1.5 flex-none rounded-full"
                  :class="isRead(article.slug) ? 'bg-accent' : 'bg-line'"
                />
                <span class="min-w-0 flex-1">
                  <span class="flex items-start gap-1.5">
                    <span
                      v-if="article.tags.includes('超重要')"
                      class="mt-0.5 inline-flex flex-none text-[var(--c-warn)]"
                      title="超重要"
                      aria-label="超重要"
                    >
                      <AppIcon name="Flame" class="h-3.5 w-3.5" />
                    </span>
                    <span class="min-w-0 flex-1">{{ article.title }}</span>
                  </span>
                </span>
              </RouterLink>
            </li>
          </ul>

          <div class="mt-4 flex items-center gap-2">
            <span class="h-1 flex-1 overflow-hidden rounded-full bg-surface-2">
              <span
                class="block h-full rounded-full bg-accent transition-all duration-300"
                :style="{
                  width: `${Math.round(chapterProgress(chapter.articles.map((a) => a.slug)).ratio * 100)}%`,
                }"
              />
            </span>
            <span class="font-mono text-[11px] text-muted">
              {{ chapterProgress(chapter.articles.map((a) => a.slug)).done }}/{{
                chapter.articles.length
              }}
            </span>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>
