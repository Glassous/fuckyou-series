<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { AppIcon, useReviewSite } from '@fuckyou/template'
import { chapters, flatArticles, getFirstArticle, totalWords } from '@/content'
import { WEIGHT_TEXT } from '@/content/chapters'
import { quizTotal } from '@/data/quiz'

const site = useReviewSite()
const { isRead } = site.progress
const overall = site.progress.overall

function chapterProgress(slugs: string[]) {
  const done = slugs.filter((slug) => isRead(slug)).length
  return { done, total: slugs.length, ratio: slugs.length ? done / slugs.length : 0 }
}

onMounted(() => {
  document.title = 'Python 程序设计 · 期末速成与复习手册'
})

const stats = computed(() => [
  { label: '复习模块', value: String(chapters.length) },
  { label: '知识页', value: String(flatArticles.length) },
  { label: '精选单选', value: String(quizTotal) },
  { label: '总字数', value: `${(totalWords / 10000).toFixed(1)} 万` },
])

const routes = [
  {
    step: '01',
    title: '先扫高频考点',
    tag: '约 2 小时',
    desc: '基础语法 → 序列 → 控制结构 → 函数 → 文件，先把选择题和编程题都离不开的底座打牢。',
    to: '/ch01/01-basics',
    icon: 'Target',
  },
  {
    step: '02',
    title: '刷透往年题与 PTA',
    tag: `${quizTotal} 道单选`,
    desc: '25 道往年单选逐题精讲 + PTA 高频题；刷题页即时判题、自动收错题，再回章节补知识点。',
    to: '/practice',
    icon: 'Zap',
  },
  {
    step: '03',
    title: '考前只看一页纸',
    tag: '30 分钟',
    desc: '函数名、模式、axis、loc/iloc、格式化与易错点，进考场前把最值钱的东西再过一遍。',
    to: '/ref/03-one-page',
    icon: 'Flame',
  },
]

const paperStructure = [
  {
    type: '单项选择题',
    count: '25 题',
    focus: '列表/字符串/字典/集合、循环与函数、文件模式、NumPy、Pandas、Matplotlib',
    tip: '原题重复率高，先在刷题页过一遍',
  },
  {
    type: '编程题',
    count: '5 题',
    focus: '级数求和、算术解析、字符重复、累加停止条件、颜色与植物匹配',
    tip: '手写代码 + 对样例，注意输出格式',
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
        class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-[0.08]"
        style="background: radial-gradient(circle, var(--accent) 0%, transparent 70%)"
      />
      <div class="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p class="font-mono text-xs tracking-widest text-accent uppercase">
            Final Sprint · Python 期末速成与复习
          </p>
          <h1 class="mt-2 text-[36px] leading-[1.1] font-extrabold tracking-tight text-ink sm:text-[46px]">
            <span class="text-accent">Python</span> 程序设计
            <span class="mt-2 block text-lg font-semibold tracking-normal text-ink-2 sm:text-[22px]">
              期末速成 <span class="mx-1 text-muted">×</span> 期末复习
            </span>
          </h1>
          <p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-2">
            这门课考的是<strong>看懂代码输出、写对循环边界、记牢函数名</strong>。
            手册把教材课件的知识点按考点重排，把
            <strong>PTA 九套练习</strong>与<strong>往年题</strong>拆成例题和解析：
            先抓基础语法、序列、控制、函数、文件，再拿下 NumPy、Matplotlib、Pandas 三件套。
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <RouterLink
              :to="`/${getFirstArticle('guide')?.slug ?? ''}`"
              class="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <AppIcon name="Compass" class="h-4 w-4" />
              <span>从速成导览开始</span>
            </RouterLink>
            <RouterLink
              to="/practice"
              class="inline-flex items-center gap-2 rounded-lg border border-accent/35 bg-accent-soft px-4 py-2.5 text-sm font-semibold text-accent-ink transition hover:border-accent"
            >
              <AppIcon name="Zap" class="h-4 w-4" />
              <span>直接开始刷题</span>
            </RouterLink>
            <RouterLink
              to="/ref/03-one-page"
              class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
            >
              <AppIcon name="Bookmark" class="h-4 w-4" />
              <span>考前 30 分钟一页纸</span>
            </RouterLink>
          </div>
        </div>

        <!-- 终端小卡片 -->
        <div class="overflow-hidden rounded-xl border border-line bg-[#1d1d1b] shadow-[var(--shadow-md)]">
          <div class="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
            <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span class="ml-1.5 font-mono text-[11px] text-zinc-400">python · 期末速成.py</span>
          </div>
          <pre class="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-[1.9] text-zinc-200 sm:text-[13px]"><span class="text-[#6ea8fe]">&gt;&gt;&gt;</span> <span class="text-[#c792ea]">score</span> = 重点 + 真题 + 手感
<span class="text-[#6ea8fe]">&gt;&gt;&gt;</span> <span class="text-[#ffd43b]">print</span>(<span class="text-[#a5d6a7]">"期末必过"</span>)
<span class="text-zinc-100">期末必过</span>

<span class="text-[#6ea8fe]">&gt;&gt;&gt;</span> <span class="text-[#ffd43b]">sorted</span>([
    <span class="text-[#a5d6a7]">"基础语法"</span>,
    <span class="text-[#a5d6a7]">"序列结构"</span>,
    <span class="text-[#a5d6a7]">"控制结构"</span>,
    <span class="text-[#a5d6a7]">"函数与文件"</span>,
    <span class="text-[#a5d6a7]">"NumPy / Pandas"</span>,
  ], key=<span class="text-[#ffd43b]">len</span>)[<span class="text-[#f78c6c]">-1</span>]
<span class="text-zinc-100">'NumPy / Pandas'</span></pre>
        </div>
      </div>

      <dl class="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
        <div v-for="s in stats" :key="s.label">
          <dt class="text-xs text-muted">{{ s.label }}</dt>
          <dd class="mt-1 font-mono text-xl font-bold text-ink sm:text-2xl">{{ s.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- ───────── 速成路线 ───────── -->
    <section class="mt-12">
      <div class="mb-4 flex items-baseline justify-between">
        <h2 class="text-lg font-bold text-ink">三步速成路线</h2>
        <span class="text-xs text-muted">按性价比倒排，先拿大头</span>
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
              {{ r.tag }}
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

    <!-- ───────── 往年题结构 ───────── -->
    <section class="mt-12">
      <div class="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="text-lg font-bold text-ink">往年题结构 · 先知道考什么</h2>
        <span class="text-xs text-muted">依据《Python往年题.docx》整理</span>
      </div>
      <div class="card overflow-hidden">
        <div class="table-wrap !m-0 !rounded-none !border-0">
          <table>
            <thead>
              <tr>
                <th>题型</th>
                <th>题量</th>
                <th>主要考点</th>
                <th>拿分动作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in paperStructure" :key="row.type">
                <td class="font-semibold whitespace-nowrap text-ink">{{ row.type }}</td>
                <td class="font-mono text-[13px] whitespace-nowrap text-accent">{{ row.count }}</td>
                <td class="text-[13.5px] text-ink-2">{{ row.focus }}</td>
                <td class="text-[13px] text-muted">{{ row.tip }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p class="mt-2.5 text-xs leading-relaxed text-muted">
        实际考试的题型、题量与分值以任课老师通知为准；本手册覆盖课件第 2–8、10、11、13 章与 PTA
        练习 1–9 的全部核心知识点。
      </p>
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
                <span class="min-w-0 flex-1">{{ article.title }}</span>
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
