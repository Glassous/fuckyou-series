<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { AppIcon, useReviewSite } from '@fuckyou/template'
import { chapters, flatArticles } from '@/content'
import { WEIGHT_TEXT } from '@/content/chapters'

const site = useReviewSite()
const readSet = ref<Set<string>>(new Set())

onMounted(() => {
  try {
    const raw = localStorage.getItem('arch-review:read')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) readSet.value = new Set(parsed)
    }
  } catch {
    // ignore storage errors
  }
})

const totalArticles = computed(() => flatArticles.length)
const readCount = computed(() => flatArticles.filter((a) => readSet.value.has(a.slug)).length)
const coreCount = computed(() => chapters.filter((c) => c.weight === 3).length)
const patternArticles = computed(
  () => chapters.find((c) => c.id === 'patterns-code')?.articles ?? [],
)
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
    <!-- Hero -->
    <section
      class="rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8"
      style="background: linear-gradient(135deg, var(--surface) 0%, color-mix(in srgb, var(--accent-soft) 55%, var(--surface)) 100%)"
    >
      <div class="flex flex-wrap items-center gap-2 text-xs font-medium">
        <span class="arch-badge-key rounded-full border px-2.5 py-0.5">张春祥《软件体系结构理论与实践》</span>
        <span class="arch-badge-java rounded-full border px-2.5 py-0.5">Java 设计模式代码专题</span>
        <span class="arch-badge-super rounded-full border px-2.5 py-0.5">已整合两段课堂录音划重点</span>
      </div>
      <h1 class="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        软件体系结构与设计模式 · 期末复习手册
      </h1>
      <p class="mt-2 max-w-3xl text-sm leading-relaxed text-ink-2">
        基于教材（P1–P268）、全部 10 章课件（700 页 PPT）、两段课堂划重点录音、`软件体系结构.docx` 与
        `设计模式-案例代码.zip` 整理。覆盖简答题必背原文、体系结构风格应用大题与 11 套规范 Java 设计模式（全部含
        <code>Client.java</code> 客户端类与严格仿书 UML 图）。
      </p>

      <div class="mt-5 flex flex-wrap gap-2.5">
        <RouterLink
          to="/sprint/01-overview"
          class="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <AppIcon name="Flame" class="h-4 w-4" />
          <span>从考前突击开始</span>
        </RouterLink>
        <RouterLink
          to="/patterns-code/01-factory-method"
          class="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-semibold transition hover:opacity-90 arch-badge-java"
        >
          <AppIcon name="Code2" class="h-4 w-4" />
          <span>直达工厂方法压轴题</span>
        </RouterLink>
        <RouterLink
          to="/patterns-code/02-abstract-factory"
          class="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-4 py-2 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
        >
          <AppIcon name="Boxes" class="h-4 w-4" />
          <span>抽象工厂全类实现</span>
        </RouterLink>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm text-ink-2 transition hover:border-accent hover:text-accent"
          @click="site.searchOpen.value = true"
        >
          <AppIcon name="Search" class="h-4 w-4" />
          <span>全局搜索</span>
        </button>
      </div>

      <!-- 统计条 -->
      <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div class="rounded-xl border border-line-soft bg-surface/80 px-3.5 py-2.5">
          <div class="text-xs text-muted">试卷总分结构</div>
          <div class="mt-0.5 text-sm font-bold text-ink">4×15 + 2×20 = 100</div>
        </div>
        <div class="rounded-xl border border-line-soft bg-surface/80 px-3.5 py-2.5">
          <div class="text-xs text-muted">核心板块</div>
          <div class="mt-0.5 text-sm font-bold text-ink">{{ coreCount }} 个核心模块</div>
        </div>
        <div class="rounded-xl border border-line-soft bg-surface/80 px-3.5 py-2.5">
          <div class="text-xs text-muted">Java 代码专题</div>
          <div class="mt-0.5 text-sm font-bold text-ink">{{ patternArticles.length }} 篇（含 Client）</div>
        </div>
        <div class="rounded-xl border border-line-soft bg-surface/80 px-3.5 py-2.5">
          <div class="text-xs text-muted">总篇数 / 已读</div>
          <div class="mt-0.5 text-sm font-bold text-ink">{{ totalArticles }} 篇 · 已读 {{ readCount }}</div>
        </div>
      </div>
    </section>

    <!-- 压轴速通卡片 -->
    <section class="mt-8 grid gap-4 md:grid-cols-2">
      <div class="rounded-xl border border-line bg-surface p-5">
        <div class="flex items-center gap-2 text-sm font-bold text-ink">
          <AppIcon name="Network" class="h-4 w-4 text-accent" />
          <span>倒数第二题（20 分）· 体系结构风格应用</span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-ink-2">
          给出系统需求 → 选择风格（高概率 <strong>B/S</strong>，兼顾 C/S、查改有别、内外有别、管道/过滤器）→
          画出原理图 → 准确答出优缺点（<strong>B/S 3 优 5 缺</strong>；<strong>管道/过滤器 5 优 4 缺</strong>）。
        </p>
        <div class="mt-3 flex flex-wrap gap-2 text-xs">
          <RouterLink to="/ch03/04-bs-cs" class="font-medium text-accent hover:underline">
            B/S 与 C/S 精讲 →
          </RouterLink>
          <RouterLink to="/ch03/01-pipe-filter" class="font-medium text-accent hover:underline">
            管道/过滤器 →
          </RouterLink>
          <RouterLink to="/ch03/06-heterogeneous" class="font-medium text-accent hover:underline">
            查改/内外有别 →
          </RouterLink>
        </div>
      </div>

      <div class="rounded-xl border border-line bg-surface p-5">
        <div class="flex items-center gap-2 text-sm font-bold text-ink">
          <AppIcon name="Code2" class="h-4 w-4" style="color: var(--java-accent)" />
          <span>最后一题（20 分）· Java 设计模式编程</span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-ink-2">
          头号重点：<strong>工厂方法</strong> 与 <strong>抽象工厂</strong>（易凑齐 5 个采分点，抽象工厂题干不给客户端代码，需自行实现全部框与方法及 <code>Client.java</code>）。去年考过观察者，今年重点冲刺工厂类变体。
        </p>
        <div class="mt-3 flex flex-wrap gap-2 text-xs">
          <RouterLink to="/patterns-code/00-spec-and-index" class="font-medium hover:underline" style="color: var(--java-accent)">
            编码规范与总览 →
          </RouterLink>
          <RouterLink to="/patterns-code/01-factory-method" class="font-medium hover:underline" style="color: var(--java-accent)">
            工厂方法 →
          </RouterLink>
          <RouterLink to="/patterns-code/02-abstract-factory" class="font-medium hover:underline" style="color: var(--java-accent)">
            抽象工厂 →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 章节卡片网格 -->
    <section class="mt-10">
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-lg font-bold text-ink">全部章节目录</h2>
        <span class="text-xs text-muted">第 6 / 9 / 10 章录音标注不考，按「了解」收纳</span>
      </div>
      <div class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="chapter in chapters"
          :key="chapter.id"
          :to="`/${chapter.articles[0]?.slug ?? ''}`"
          class="group flex flex-col rounded-xl border border-line bg-surface p-4 transition hover:border-accent hover:shadow-sm"
        >
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2">
              <span
                class="flex h-8 w-8 items-center justify-center rounded-lg border border-line-soft bg-surface-2 text-ink-2 transition group-hover:text-accent"
              >
                <AppIcon :name="chapter.icon" class="h-4 w-4" />
              </span>
              <div>
                <div class="text-[11px] font-medium text-muted">{{ chapter.label }} · {{ chapter.pages }}</div>
                <div class="text-sm font-bold text-ink group-hover:text-accent">{{ chapter.title }}</div>
              </div>
            </div>
            <span
              class="shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold"
              :class="
                chapter.weight === 3
                  ? 'arch-badge-super'
                  : chapter.weight === 2
                    ? 'arch-badge-key'
                    : 'arch-badge-muted'
              "
            >
              {{ WEIGHT_TEXT[chapter.weight] }}
            </span>
          </div>
          <p class="mt-2.5 flex-1 text-xs leading-relaxed text-ink-2">{{ chapter.focus }}</p>
          <div class="mt-3 flex items-center justify-between text-[11px] text-muted">
            <span>{{ chapter.articles.length }} 篇文章</span>
            <span class="font-medium text-accent opacity-0 transition group-hover:opacity-100">进入 →</span>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
