<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { AppIcon, useReviewSite } from '@fuckyou/template'
import { chapters, flatArticles, getChapter, getFirstArticle, totalWords } from '@/content'
import { WEIGHT_TEXT } from '@/content/chapters'

const site = useReviewSite()
const { isRead } = site.progress
const overallDone = computed(() => site.progress.overall.value.done)
const overallTotal = computed(() => site.progress.overall.value.total)

function chapterProgress(slugs: string[]) {
  const done = slugs.filter((slug) => isRead(slug)).length
  return { done, total: slugs.length, ratio: slugs.length ? done / slugs.length : 0 }
}

onMounted(() => {
  document.title = '软件质量保证与测试 · 期末复习手册'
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
    title: '稳拿黑白盒用例设计',
    score: '40 分',
    desc: '先吃透等价类划分、边界值分析、逻辑覆盖（标准表格格式）与路径覆盖，步骤写全、写明预期输出。',
    to: '/ch11/02-blackboard-example',
    icon: 'Target',
  },
  {
    step: '02',
    title: '搭好全书论述框架',
    score: '40 分',
    desc: '熟记 15 章目录脉络，重点抓 CMM 1–5 级、配置管理、软件度量、评审、缺陷报告与集成/系统测试选型。',
    to: '/sprint/02-essay-framework',
    icon: 'PenLine',
  },
  {
    step: '03',
    title: '刷透概念与基本原则',
    score: '20 分',
    desc: '拿下 SQA、软件可靠性、ISO 9000、6σ、测试 V 模型、缺陷四术语及缺陷报告原则等高频问答。',
    to: '/sprint/01-overview',
    icon: 'Flame',
  },
]

const paperStructure = [
  {
    type: '概念 / 原则题',
    count: '2 题',
    score: '20 分',
    focus: '核心概念辨析、软件质量与可靠性、质量标准、测试与缺陷基本原则',
    tip: '定义准确、分点清晰、关键词到位',
  },
  {
    type: '分析论述题',
    count: '2 题',
    score: '40 分',
    focus: '结合项目实际场景选择测试或评审方案、评价与阐述质量提升路径',
    tip: '每题约 200 字，按目录多维度展开踩点',
  },
  {
    type: '测试用例设计题',
    count: '2 题',
    score: '40 分',
    focus: '1 道黑盒测试（等价类/边界值）+ 1 道白盒测试（逻辑覆盖/路径覆盖）',
    tip: '严格按问分步作答，必须写明预期输出',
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
      <h1 class="mt-1 max-w-[700px]">
        <span class="sr-only">软件质量保证与测试</span>
        <!-- 标题字标：盾牌勾选 + 课程名 -->
        <svg
          viewBox="0 0 700 148"
          class="block h-auto w-full"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M58 24 18 40v31c0 24 17 45 40 51 23-6 40-27 40-51V40L58 24Z"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            stroke-width="7"
            stroke-linejoin="round"
          />
          <path
            d="m41 73 12 12 24-25"
            fill="none"
            stroke="var(--accent)"
            stroke-width="8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <text
            x="118"
            y="88"
            font-size="34"
            font-weight="800"
            letter-spacing="1"
            style="font-family: var(--font-mono); fill: var(--ink-2)"
          >
            SQA
          </text>
          <line
            x1="208"
            y1="30"
            x2="208"
            y2="118"
            stroke="var(--line)"
            stroke-width="2"
            stroke-linecap="round"
          />
          <text
            x="234"
            y="82"
            font-size="44"
            font-weight="800"
            letter-spacing="2"
            textLength="446"
            lengthAdjust="spacing"
            style="font-family: var(--font-sans); fill: var(--ink)"
          >
            软件质量保证与测试
          </text>
          <rect x="234" y="111" width="22" height="4" rx="2" fill="var(--accent)" />
          <text
            x="268"
            y="118"
            font-size="12.5"
            font-weight="600"
            letter-spacing="2.2"
            textLength="340"
            lengthAdjust="spacing"
            style="font-family: var(--font-mono); fill: var(--muted)"
          >
            SOFTWARE QUALITY ASSURANCE &amp; TEST
          </text>
          <line
            x1="622"
            y1="113"
            x2="680"
            y2="113"
            stroke="var(--line)"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      </h1>
      <p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-2">
        覆盖教材《软件质量保证与测试（第 2 版）》全部 <strong>15 章</strong>内容，重点章节已标注「重点」标签；另设「考前突击」「黑盒测试专题」「白盒测试专题」「必备术语清单」「题目预测与回答模板」与「考前速查」六大专题。
      </p>

      <div class="mt-6 flex flex-wrap items-center gap-3">
        <RouterLink
          :to="`/${getFirstArticle('sprint')?.slug ?? 'sprint/01-overview'}`"
          class="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <AppIcon name="Zap" class="h-4 w-4" />
          <span>从考前突击开始</span>
        </RouterLink>
        <RouterLink
          to="/blackbox/01-thinking"
          class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
        >
          <AppIcon name="Box" class="h-4 w-4" />
          <span>黑盒测试专题</span>
        </RouterLink>
        <RouterLink
          to="/whitebox/01-thinking"
          class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
        >
          <AppIcon name="GitBranch" class="h-4 w-4" />
          <span>白盒测试专题</span>
        </RouterLink>
        <RouterLink
          to="/terms/01-terminology"
          class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
        >
          <AppIcon name="Library" class="h-4 w-4" />
          <span>必备术语清单</span>
        </RouterLink>
        <RouterLink
          to="/predict/01-concept-predictions"
          class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
        >
          <AppIcon name="Target" class="h-4 w-4" />
          <span>题目预测与模板</span>
        </RouterLink>
        <RouterLink
          to="/ref/02-one-page"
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

    <!-- ───────── 核心重点专题 ───────── -->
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
          <span>核心高分专题 · 优先突破</span>
        </h2>
        <span class="text-xs text-muted">先吃透这 {{ superArticles.length }} 篇高频核心内容</span>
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
        <span class="text-xs text-muted">按分值权重倒排，先稳大头</span>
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

    <!-- ───────── 复习权重与题型参考 ───────── -->
    <section class="mt-12">
      <div class="mb-4 flex items-baseline justify-between">
        <h2 class="text-lg font-bold text-ink">常见题型与得分要点</h2>
        <span class="text-xs text-muted">满分 100 分参考分布，实际以卷面为准</span>
      </div>
      <div class="card overflow-hidden">
        <div class="table-wrap !m-0 !border-0 !rounded-none">
          <table>
            <thead>
              <tr>
                <th>题型</th>
                <th>题量</th>
                <th>分值</th>
                <th>核心方向</th>
                <th>得分要点</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in paperStructure" :key="row.type">
                <td class="whitespace-nowrap font-semibold text-ink">{{ row.type }}</td>
                <td class="whitespace-nowrap font-mono text-[13px] text-muted">{{ row.count }}</td>
                <td class="whitespace-nowrap font-mono text-[13px] font-semibold text-accent">{{ row.score }}</td>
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
        <h2 class="text-lg font-bold text-ink">全 15 章与专题总目录</h2>
        <span class="text-xs text-muted">
          已读 {{ overallDone }} / {{ overallTotal }} 页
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
                    <span
                      v-if="article.tags.includes('重点') && !article.tags.includes('超重要')"
                      class="qa-badge-key mt-0.5 flex-none rounded border px-1 py-px text-[10px] leading-tight font-semibold"
                    >
                      重点
                    </span>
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
