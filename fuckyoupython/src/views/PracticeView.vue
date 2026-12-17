<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  QUIZ_QUESTIONS,
  TOPICS,
  TOPIC_LABEL,
  type QuizQuestion,
  type TopicId,
} from '@/data/quiz'
import { AppIcon } from '@fuckyou/template'

const STORAGE_KEY = 'python-review:quiz'

function loadAnswers(): Record<string, number> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const data = JSON.parse(raw) as Record<string, unknown>
    const out: Record<string, number> = {}
    for (const [key, value] of Object.entries(data)) {
      if (typeof value === 'number' && Number.isInteger(value)) out[key] = value
    }
    return out
  } catch {
    return {}
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers.value))
  } catch {
    // 存储不可用时仅本次会话生效
  }
}

const answers = ref<Record<string, number>>(loadAnswers())
const topic = ref<TopicId | 'all'>('all')
const index = ref(0)
const finished = ref(false)
const resetArmed = ref(false)
let resetTimer = 0

const filtered = computed<QuizQuestion[]>(() =>
  topic.value === 'all' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.topic === topic.value),
)

const current = computed<QuizQuestion | undefined>(() => filtered.value[index.value])
const selected = computed<number | undefined>(() =>
  current.value ? answers.value[current.value.id] : undefined,
)
const answered = computed(() => selected.value !== undefined)
const isCorrect = computed(
  () =>
    current.value !== undefined &&
    selected.value !== undefined &&
    current.value.answer.includes(selected.value),
)

const overall = computed(() => {
  let done = 0
  let correct = 0
  for (const q of QUIZ_QUESTIONS) {
    const a = answers.value[q.id]
    if (a === undefined) continue
    done++
    if (q.answer.includes(a)) correct++
  }
  return {
    done,
    correct,
    total: QUIZ_QUESTIONS.length,
    accuracy: done ? Math.round((correct / done) * 100) : 0,
  }
})

const round = computed(() => {
  let done = 0
  let correct = 0
  for (const q of filtered.value) {
    const a = answers.value[q.id]
    if (a === undefined) continue
    done++
    if (q.answer.includes(a)) correct++
  }
  const total = filtered.value.length
  return { done, correct, total, ratio: total ? done / total : 0 }
})

const roundDone = computed(() => round.value.total > 0 && round.value.done === round.value.total)

const wrongList = computed(() =>
  filtered.value
    .map((q, i) => ({ q, i }))
    .filter(({ q }) => {
      const a = answers.value[q.id]
      return a !== undefined && !q.answer.includes(a)
    }),
)

const correctLetters = computed(() =>
  current.value
    ? current.value.answer.map((i) => String.fromCharCode(65 + i)).join(' / ')
    : '',
)

const optionLabels = ['A', 'B', 'C', 'D', 'E', 'F']

function countTopic(id: TopicId | 'all') {
  if (id === 'all') return QUIZ_QUESTIONS.length
  return QUIZ_QUESTIONS.filter((q) => q.topic === id).length
}

function sourceTone(source: string) {
  if (source.startsWith('往年题')) return 'exam'
  if (source.startsWith('PTA')) return 'pta'
  return 'note'
}

function letterOf(i: number) {
  return String.fromCharCode(65 + i)
}

function choose(i: number) {
  const q = current.value
  if (!q || answers.value[q.id] !== undefined) return
  answers.value = { ...answers.value, [q.id]: i }
  persist()
}

function goPrev() {
  if (index.value > 0) index.value--
}

function goNext() {
  if (!current.value || !answered.value) return
  if (index.value < filtered.value.length - 1) {
    index.value++
    return
  }
  if (roundDone.value) {
    finished.value = true
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const firstUnanswered = filtered.value.findIndex((q) => answers.value[q.id] === undefined)
  if (firstUnanswered !== -1) index.value = firstUnanswered
}

function jumpTo(i: number) {
  index.value = i
  finished.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function reviewWrong(i: number) {
  finished.value = false
  index.value = i
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function startRound() {
  const next = { ...answers.value }
  for (const q of filtered.value) delete next[q.id]
  answers.value = next
  persist()
  index.value = 0
  finished.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function resetAll() {
  if (!resetArmed.value) {
    resetArmed.value = true
    window.clearTimeout(resetTimer)
    resetTimer = window.setTimeout(() => {
      resetArmed.value = false
    }, 3000)
    return
  }
  answers.value = {}
  persist()
  index.value = 0
  finished.value = false
  resetArmed.value = false
  window.clearTimeout(resetTimer)
}

function optionClass(i: number) {
  if (!current.value) return ''
  if (!answered.value) {
    return 'border-line bg-surface text-ink-2 hover:border-accent/60 hover:bg-accent-soft/50 hover:text-ink'
  }
  const isAnswer = current.value.answer.includes(i)
  if (isAnswer) return 'border-[var(--c-answer)] bg-[var(--c-answer-soft)] text-ink'
  if (selected.value === i) return 'border-[var(--c-warn)] bg-[var(--c-warn-soft)] text-ink'
  return 'border-line bg-surface text-muted opacity-65'
}

function badgeClass(i: number) {
  if (!current.value || !answered.value) return 'bg-surface-2 text-muted'
  if (current.value.answer.includes(i)) return 'bg-[var(--c-answer)] text-white'
  if (selected.value === i) return 'bg-[var(--c-warn)] text-white'
  return 'bg-surface-2 text-muted'
}

watch(topic, () => {
  index.value = 0
  finished.value = false
})

watch(roundDone, (done) => {
  if (!done) finished.value = false
})

function onKeydown(e: KeyboardEvent) {
  const tag = (e.target as HTMLElement | null)?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  if (finished.value || !current.value) return
  const k = e.key.toUpperCase()
  const map: Record<string, number> = { A: 0, B: 1, C: 2, D: 3, '1': 0, '2': 1, '3': 2, '4': 3 }
  if (k in map && map[k]! < current.value.options.length) {
    choose(map[k]!)
    return
  }
  if (e.key === 'ArrowRight' || (e.key === 'Enter' && answered.value)) goNext()
  else if (e.key === 'ArrowLeft') goPrev()
}

onMounted(() => {
  document.title = '交互刷题 · Python 程序设计期末复习手册'
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.clearTimeout(resetTimer)
})
</script>

<template>
  <div class="mx-auto max-w-[1320px] px-4 py-8 sm:px-8 sm:py-10">
    <!-- 头部 -->
    <header class="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div
        class="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full opacity-[0.08]"
        style="background: radial-gradient(circle, var(--accent) 0%, transparent 70%)"
      />
      <div class="flex flex-wrap items-start justify-between gap-6">
        <div class="max-w-2xl">
          <p class="font-mono text-xs tracking-widest text-accent uppercase">Practice Mode</p>
          <h1 class="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">交互刷题</h1>
          <p class="mt-2 text-sm leading-relaxed text-ink-2 sm:text-[15px]">
            把<strong>往年题 25 道单选</strong>与
            <strong>PTA 高频单选</strong>做成了一套即时判题卡：点选选项立刻看到对错与解析，
            答错的题会自动收进本轮错题清单。支持键盘 <kbd class="kbd">A–D</kbd> 作答、<kbd class="kbd">←</kbd><kbd class="kbd">→</kbd> 切题。
          </p>
        </div>
        <div class="grid grid-cols-2 gap-2 sm:gap-3">
          <div class="rounded-xl border border-line bg-surface-2 px-4 py-3">
            <div class="text-[11px] text-muted">已答</div>
            <div class="mt-0.5 font-mono text-xl font-bold text-ink">
              {{ overall.done }}<span class="text-sm font-normal text-muted">/{{ overall.total }}</span>
            </div>
          </div>
          <div class="rounded-xl border border-line bg-surface-2 px-4 py-3">
            <div class="text-[11px] text-muted">正确率</div>
            <div class="mt-0.5 font-mono text-xl font-bold text-accent">{{ overall.accuracy }}%</div>
          </div>
        </div>
      </div>

      <div class="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-2">
        <div
          class="h-full rounded-full bg-accent transition-all duration-300"
          :style="{ width: `${overall.total ? (overall.done / overall.total) * 100 : 0}%` }"
        />
      </div>
    </header>

    <!-- 专题筛选 -->
    <div class="mt-6 flex gap-2 overflow-x-auto pb-2">
      <button
        v-for="t in TOPICS"
        :key="t.id"
        type="button"
        class="flex flex-none items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition"
        :class="
          topic === t.id
            ? 'border-accent bg-accent text-white'
            : 'border-line bg-surface text-ink-2 hover:border-accent/50 hover:text-accent'
        "
        @click="topic = t.id"
      >
        <span>{{ t.label }}</span>
        <span
          class="rounded-full px-1.5 font-mono text-[10px]"
          :class="topic === t.id ? 'bg-white/20 text-white' : 'bg-surface-2 text-muted'"
        >
          {{ countTopic(t.id) }}
        </span>
      </button>
    </div>

    <div class="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <!-- 主区域 -->
      <div class="min-w-0">
        <!-- 答题卡 -->
        <section v-if="!finished && current" class="card p-5 sm:p-7">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="font-mono text-xs font-semibold text-accent">
                第 {{ index + 1 }} / {{ filtered.length }} 题
              </span>
              <span class="rounded border px-1.5 py-0.5 text-[11px] font-semibold" :class="`tone-${sourceTone(current.source)}`">
                {{ current.source }}
              </span>
              <span class="hidden rounded border border-line bg-surface-2 px-1.5 py-0.5 text-[11px] text-muted sm:inline">
                {{ TOPIC_LABEL[current.topic] }}
              </span>
            </div>
            <span v-if="answered" class="font-mono text-[11px] text-muted">
              {{ isCorrect ? '已答对' : '已作答 · 有误' }}
            </span>
          </div>

          <h2 class="mt-4 text-lg leading-relaxed font-semibold whitespace-pre-line text-ink sm:text-xl">
            {{ current.prompt }}
          </h2>

          <div v-if="current.code" class="quiz-code">
            <pre><code>{{ current.code }}</code></pre>
          </div>

          <ul class="mt-5 space-y-2.5">
            <li v-for="(opt, i) in current.options" :key="i">
              <button
                type="button"
                class="flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-[14.5px] leading-relaxed transition sm:px-4"
                :class="[optionClass(i), answered ? 'cursor-default' : 'cursor-pointer']"
                :disabled="answered"
                @click="choose(i)"
              >
                <span
                  class="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full font-mono text-xs font-bold transition"
                  :class="badgeClass(i)"
                >
                  {{ optionLabels[i] }}
                </span>
                <span class="min-w-0 flex-1 whitespace-pre-line break-words">{{ opt }}</span>
                <AppIcon
                  v-if="answered && current.answer.includes(i)"
                  name="Check"
                  class="mt-0.5 h-4 w-4 flex-none text-[var(--c-answer)]"
                />
                <AppIcon
                  v-else-if="answered && selected === i"
                  name="X"
                  class="mt-0.5 h-4 w-4 flex-none text-[var(--c-warn)]"
                />
              </button>
            </li>
          </ul>

          <!-- 解析 -->
          <Transition name="fade">
            <div
              v-if="answered"
              class="mt-5 rounded-xl border p-4 sm:p-5"
              :class="
                isCorrect
                  ? 'border-[var(--c-answer)]/35 bg-[var(--c-answer-soft)]'
                  : 'border-[var(--c-warn)]/35 bg-[var(--c-warn-soft)]'
              "
            >
              <div class="flex flex-wrap items-center gap-2">
                <span
                  class="inline-flex items-center gap-1.5 text-sm font-bold"
                  :class="isCorrect ? 'text-[var(--c-answer)]' : 'text-[var(--c-warn)]'"
                >
                  <AppIcon :name="isCorrect ? 'CircleCheck' : 'CircleAlert'" class="h-4 w-4" />
                  {{ isCorrect ? '回答正确' : '回答错误' }}
                </span>
                <span class="text-xs text-muted">
                  正确答案：<strong class="font-mono text-ink">{{ correctLetters }}</strong>
                  <template v-if="current.answer.length > 1">（原题有多个等价答案）</template>
                  <template v-if="selected !== undefined">
                    · 你的选择：<strong class="font-mono text-ink">{{ letterOf(selected) }}</strong>
                  </template>
                </span>
              </div>
              <p class="mt-2 text-sm leading-relaxed text-ink-2">{{ current.explain }}</p>
            </div>
          </Transition>

          <!-- 底部操作 -->
          <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink-2 transition hover:border-accent/50 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
              :disabled="index === 0"
              @click="goPrev"
            >
              <AppIcon name="ArrowLeft" class="h-4 w-4" />
              <span>上一题</span>
            </button>

            <span v-if="!answered" class="text-xs text-muted">选择上方任一选项后自动判题</span>

            <button
              v-if="answered"
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
              @click="goNext"
            >
              <span>
                {{
                  index < filtered.length - 1
                    ? '下一题'
                    : roundDone
                      ? '完成本轮 · 看成绩'
                      : '跳到未答题'
                }}
              </span>
              <AppIcon name="ArrowRight" class="h-4 w-4" />
            </button>
          </div>
        </section>

        <!-- 本轮总结 -->
        <section v-else-if="finished" class="card p-6 sm:p-8">
          <p class="font-mono text-xs tracking-widest text-accent uppercase">Round Summary</p>
          <h2 class="mt-1.5 text-2xl font-bold text-ink">本轮完成</h2>
          <p class="mt-1 text-sm text-muted">
            专题：{{ TOPICS.find((t) => t.id === topic)?.label }} · 共 {{ round.total }} 题
          </p>

          <div class="mt-6 grid gap-3 sm:grid-cols-3">
            <div class="rounded-xl border border-line bg-surface-2 p-4 text-center">
              <div class="text-xs text-muted">答对</div>
              <div class="mt-1 font-mono text-3xl font-bold text-[var(--c-answer)]">
                {{ round.correct }}<span class="text-base font-normal text-muted">/{{ round.total }}</span>
              </div>
            </div>
            <div class="rounded-xl border border-line bg-surface-2 p-4 text-center">
              <div class="text-xs text-muted">正确率</div>
              <div class="mt-1 font-mono text-3xl font-bold text-accent">
                {{ round.total ? Math.round((round.correct / round.total) * 100) : 0 }}%
              </div>
            </div>
            <div class="rounded-xl border border-line bg-surface-2 p-4 text-center">
              <div class="text-xs text-muted">错题</div>
              <div class="mt-1 font-mono text-3xl font-bold text-[var(--c-warn)]">
                {{ round.total - round.correct }}
              </div>
            </div>
          </div>

          <div v-if="wrongList.length" class="mt-6">
            <h3 class="text-sm font-semibold text-ink">本轮错题回看</h3>
            <ul class="mt-2 divide-y divide-line overflow-hidden rounded-xl border border-line">
              <li v-for="item in wrongList" :key="item.q.id">
                <button
                  type="button"
                  class="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-surface-2"
                  @click="reviewWrong(item.i)"
                >
                  <span class="mt-0.5 font-mono text-xs font-bold text-[var(--c-warn)]">
                    {{ item.i + 1 }}
                  </span>
                  <span class="min-w-0 flex-1">
                    <span class="block truncate text-sm text-ink-2">{{ item.q.prompt }}</span>
                    <span class="mt-0.5 block text-[11px] text-muted">
                      {{ item.q.source }} · 正确答案
                      {{ item.q.answer.map((a) => letterOf(a)).join(' / ') }}
                    </span>
                  </span>
                  <AppIcon name="ChevronRight" class="mt-1 h-4 w-4 flex-none text-muted" />
                </button>
              </li>
            </ul>
          </div>
          <p v-else class="mt-6 rounded-xl border border-[var(--c-answer)]/35 bg-[var(--c-answer-soft)] px-4 py-3 text-sm text-ink-2">
            本轮全部答对，没有错题。可以切换到「全部」专题继续刷，或重做本轮巩固手感。
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              @click="startRound"
            >
              <AppIcon name="RotateCcw" class="h-4 w-4" />
              <span>重做本轮</span>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink-2 transition hover:border-accent/50 hover:text-ink"
              @click="topic = 'all'; index = 0; finished = false"
            >
              <AppIcon name="Layers" class="h-4 w-4" />
              <span>回到全部题目</span>
            </button>
          </div>
        </section>

        <section v-else class="card p-8 text-center text-sm text-muted">该专题暂无题目。</section>

        <!-- 学习提示 -->
        <div class="mt-4 flex flex-wrap items-start gap-2 rounded-xl border border-line bg-surface-2 px-4 py-3 text-xs leading-relaxed text-muted">
          <AppIcon name="Lightbulb" class="mt-0.5 h-4 w-4 flex-none text-[var(--c-key)]" />
          <span>
            刷题不是背答案：每道错题都点开解析确认「为什么」，再回到对应章节页把知识点补齐。
            题目来源：<strong class="text-ink-2">Python往年题.docx</strong>（25 道单选全收录）与
            <strong class="text-ink-2">PTA 练习 1–9</strong>。
          </span>
        </div>
      </div>

      <!-- 侧栏：进度 + 答题卡 -->
      <aside class="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div class="card p-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold tracking-wider text-muted uppercase">本轮进度</span>
            <span class="font-mono text-xs text-muted">{{ round.done }}/{{ round.total }}</span>
          </div>
          <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div
              class="h-full rounded-full bg-accent transition-all duration-300"
              :style="{ width: `${round.ratio * 100}%` }"
            />
          </div>
          <div class="mt-3 flex items-center justify-between text-xs">
            <span class="text-muted">
              答对 <strong class="font-mono text-[var(--c-answer)]">{{ round.correct }}</strong>
              · 答错
              <strong class="font-mono text-[var(--c-warn)]">{{ round.done - round.correct }}</strong>
            </span>
            <button
              type="button"
              class="rounded border px-2 py-1 text-[11px] font-medium transition"
              :class="
                resetArmed
                  ? 'border-[var(--c-warn)] bg-[var(--c-warn-soft)] text-[var(--c-warn)]'
                  : 'border-line bg-surface text-muted hover:border-[var(--c-warn)]/50 hover:text-[var(--c-warn)]'
              "
              @click="resetAll"
            >
              {{ resetArmed ? '再点一次确认清空' : '清空全部记录' }}
            </button>
          </div>
        </div>

        <div class="card p-4">
          <div class="mb-3 flex items-center justify-between">
            <span class="text-xs font-semibold tracking-wider text-muted uppercase">答题卡</span>
            <span class="text-[11px] text-muted">{{ filtered.length }} 题</span>
          </div>
          <div class="grid grid-cols-8 gap-1.5 sm:grid-cols-9 lg:grid-cols-7">
            <button
              v-for="(q, i) in filtered"
              :key="q.id"
              type="button"
              class="flex aspect-square items-center justify-center rounded-md border font-mono text-[11px] font-semibold transition"
              :class="[
                answers[q.id] === undefined
                  ? 'border-line bg-surface text-muted hover:border-accent/60 hover:text-accent'
                  : q.answer.includes(answers[q.id]!)
                    ? 'border-transparent bg-[var(--c-answer)] text-white'
                    : 'border-transparent bg-[var(--c-warn)] text-white',
                !finished && i === index ? 'ring-2 ring-accent ring-offset-1 ring-offset-[var(--surface)]' : '',
              ]"
              :title="`${q.source} · ${q.prompt.slice(0, 28)}`"
              @click="jumpTo(i)"
            >
              {{ i + 1 }}
            </button>
          </div>
          <div class="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted">
            <span class="inline-flex items-center gap-1">
              <span class="h-2 w-2 rounded-sm bg-[var(--c-answer)]" />答对
            </span>
            <span class="inline-flex items-center gap-1">
              <span class="h-2 w-2 rounded-sm bg-[var(--c-warn)]" />答错
            </span>
            <span class="inline-flex items-center gap-1">
              <span class="h-2 w-2 rounded-sm border border-line bg-surface" />未答
            </span>
            <span class="inline-flex items-center gap-1">
              <span class="h-2 w-2 rounded-sm bg-accent" />当前
            </span>
          </div>
        </div>

        <div class="hidden rounded-xl border border-line bg-surface-2 p-4 text-xs leading-relaxed text-muted lg:block">
          <p class="font-semibold text-ink-2">键盘快捷键</p>
          <ul class="mt-1.5 space-y-1">
            <li><kbd class="kbd">A</kbd> <kbd class="kbd">B</kbd> <kbd class="kbd">C</kbd> <kbd class="kbd">D</kbd> 选择选项</li>
            <li><kbd class="kbd">←</kbd> 上一题 · <kbd class="kbd">→</kbd> 下一题</li>
            <li><kbd class="kbd">Enter</kbd> 已作答后进入下一题</li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.kbd {
  display: inline-block;
  padding: 0.05rem 0.35rem;
  border: 1px solid var(--line);
  border-radius: 0.3rem;
  background: var(--surface);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  line-height: 1.5;
  color: var(--ink-2);
}

.quiz-code {
  margin-top: 1rem;
  border: 1px solid var(--line);
  border-radius: 0.65rem;
  background: #1d1d1b;
  overflow-x: auto;
}
.quiz-code pre {
  margin: 0;
  padding: 0.9rem 1rem;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  line-height: 1.7;
  color: #e6e3dc;
}

.tone-exam {
  border-color: color-mix(in oklab, var(--c-exam) 35%, transparent);
  background: var(--c-exam-soft);
  color: var(--c-exam);
}
.tone-pta {
  border-color: color-mix(in oklab, var(--c-pta) 35%, transparent);
  background: var(--c-pta-soft);
  color: var(--c-pta);
}
.tone-note {
  border-color: color-mix(in oklab, var(--c-note) 35%, transparent);
  background: var(--c-note-soft);
  color: var(--c-note);
}
</style>
