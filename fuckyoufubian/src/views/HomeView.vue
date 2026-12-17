<script setup lang="ts">
import { computed } from 'vue'
import {
  ActionLink,
  AppIcon,
  HeroPanel,
  PageContainer,
  SectionHeading,
  StatRow,
  useReviewSite,
} from '@fuckyou/template'
import { MathText } from '@fuckyou/template/markdown'
import {
  articleCount,
  articleNumber,
  articles,
  exampleCount,
  groupedModules,
  readingMinutes,
  totalExamples,
  totalMinutes,
} from '@/content'
import { keywordLine } from '@/lib/text'
import ReviewMap from '@/components/ReviewMap.vue'

const site = useReviewSite()
const isRead = site.progress.isRead

const visitedCount = computed(() => articles.filter((article) => isRead(article.id)).length)
const primary = computed(
  () => articles.find((article) => !isRead(article.id)) ?? articles[0],
)
const ctaLabel = computed(() => (visitedCount.value > 0 ? '继续复习' : '开始复习'))

const stats = computed(() => [
  { label: '讲义', value: String(articleCount) },
  { label: '模块', value: String(groupedModules.length) },
  { label: '例题详解', value: String(totalExamples) },
  { label: '通读时长', value: `${(totalMinutes / 60).toFixed(1)} 小时` },
])

function openSearch() {
  site.searchOpen.value = true
}
</script>

<template>
  <PageContainer width="wide">
    <HeroPanel>
      <p class="font-mono text-xs tracking-widest text-accent uppercase">
        Final Review · 复变函数与积分变换
      </p>
      <h1 class="mt-2 text-[32px] leading-tight font-extrabold tracking-tight text-ink sm:text-[42px]">
        复变函数与积分变换
      </h1>
      <p class="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-2">
        前二十一篇从 <MathText text="$(1+i)^{2026}$" /> 的辐角归约出发，经解析、柯西积分、级数与留数，走到傅里叶与拉普拉斯变换；后七篇把三年真题按题型横排，再收公式速查与考前清单。每篇写清概念从哪里来、定理在什么条件下成立、例题每一步怎么落笔。
      </p>

      <div class="mt-6 flex flex-wrap items-center gap-3">
        <ActionLink
          v-if="primary"
          :to="`/article/${primary.id}`"
          icon="Compass"
        >
          {{ ctaLabel }} · {{ primary.title }}
        </ActionLink>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
          @click="openSearch"
        >
          <AppIcon name="Search" class="h-4 w-4" />
          <span>搜索</span>
          <kbd class="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted">
            Ctrl K
          </kbd>
        </button>
      </div>

      <StatRow :items="stats" :columns="4" />

      <div class="mt-6">
        <div class="flex items-baseline justify-between gap-4">
          <span class="text-xs text-muted">复习进度</span>
          <span class="font-mono text-xs text-muted">{{ visitedCount }} / {{ articleCount }}</span>
        </div>
        <div class="mt-2 flex gap-[3px]" aria-hidden="true">
          <span
            v-for="article in articles"
            :key="article.id"
            class="h-2 flex-1 rounded-[2px] transition-colors"
            :class="isRead(article.id) ? 'bg-accent' : 'bg-line'"
          />
        </div>
      </div>
    </HeroPanel>

    <section class="mt-12">
      <SectionHeading title="目次" :hint="`${groupedModules.length} 个模块 · ${articleCount} 篇`" />
      <div class="space-y-5">
        <div
          v-for="module in groupedModules"
          :key="module.id"
          class="card overflow-hidden"
        >
          <div class="flex items-start gap-4 border-b border-line bg-surface-2/60 px-4 py-4 sm:px-5">
            <span class="font-mono text-xs font-semibold text-accent">{{ module.numeral }}</span>
            <div class="min-w-0 flex-1">
              <h3 class="flex flex-wrap items-baseline gap-x-2.5 text-[15px] font-bold text-ink">
                {{ module.name }}
                <span class="font-mono text-[10px] font-normal tracking-wider text-muted uppercase">
                  {{ module.en }}
                </span>
              </h3>
              <p class="mt-1 text-xs leading-relaxed text-muted">{{ module.intro }}</p>
            </div>
            <span class="shrink-0 pt-0.5 font-mono text-[11px] text-muted">
              {{ module.articles.length }} 篇
            </span>
          </div>

          <ul class="divide-y divide-line">
            <li v-for="item in module.articles" :key="item.id">
              <RouterLink
                :to="`/article/${item.id}`"
                class="group flex items-center gap-3 px-4 py-3 transition hover:bg-surface-2 sm:px-5"
              >
                <span class="w-5 shrink-0 font-mono text-[11px] text-muted">
                  {{ articleNumber(item.id) }}
                </span>
                <span class="min-w-0 flex-1">
                  <span class="flex items-center gap-2 text-sm font-medium text-ink transition group-hover:text-accent">
                    {{ item.title }}
                    <span
                      v-if="isRead(item.id)"
                      class="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span v-if="isRead(item.id)" class="sr-only">已读</span>
                  </span>
                  <span class="mt-0.5 block truncate text-[11.5px] text-muted">
                    <MathText :text="keywordLine(item.keywords)" />
                  </span>
                </span>
                <span class="hidden shrink-0 items-center gap-3 font-mono text-[11px] text-muted sm:flex">
                  <span>{{ exampleCount(item) }} 例</span>
                  <span>{{ readingMinutes(item) }} min</span>
                </span>
                <AppIcon
                  name="ChevronRight"
                  class="h-3.5 w-3.5 flex-none text-muted transition group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="mt-12">
      <SectionHeading title="复习地图" hint="沿螺线由内向外，悬停查看知识点" />
      <div class="card p-4 sm:p-6">
        <ReviewMap />
      </div>
    </section>

    <section class="mt-12">
      <SectionHeading title="使用方式" />
      <div class="grid gap-4 sm:grid-cols-3">
        <div class="card p-5">
          <span class="font-mono text-[11px] font-semibold text-accent">01</span>
          <h3 class="mt-2 text-sm font-bold text-ink">按顺序，也可以单点</h3>
          <p class="mt-1.5 text-[13px] leading-[1.85] text-ink-2">
            模块之间有先后，但每篇自成闭环：赶时间就只读当前这一篇，考前一晚按顺序过。真题四篇可以直接插进来当模拟。
          </p>
        </div>
        <div class="card p-5">
          <span class="font-mono text-[11px] font-semibold text-accent">02</span>
          <h3 class="mt-2 text-sm font-bold text-ink">例题当模板抄</h3>
          <p class="mt-1.5 text-[13px] leading-[1.85] text-ink-2">
            每道例题分成题目、解析、答案、注四段，解析按可直接照写的步骤排列，注里标出常见错法与题面勘误。
          </p>
        </div>
        <div class="card p-5">
          <span class="font-mono text-[11px] font-semibold text-accent">03</span>
          <h3 class="mt-2 text-sm font-bold text-ink">找不到就用搜索</h3>
          <p class="mt-1.5 text-[13px] leading-[1.85] text-ink-2">
            <kbd class="rounded border border-line bg-surface-2 px-1 py-0.5 font-mono text-[11px]">Ctrl K</kbd>
            可搜标题、关键词与小节，例如「留数」「收敛半径」「2026」「δ 函数」。
          </p>
        </div>
      </div>
    </section>

    <footer class="mt-12 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-5">
      <p class="text-xs leading-relaxed text-muted">
        辐角主值统一取 <MathText text="$(-\pi,\pi]$" />；曲线方向默认逆时针，顺时针需整体取负。
      </p>
      <span class="font-mono text-[10px] tracking-widest text-muted uppercase">
        fufubian · review handbook
      </span>
    </footer>
  </PageContainer>
</template>
