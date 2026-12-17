import { computed, ref, watch, type ComputedRef, type Ref } from 'vue'
import type { SearchDoc, SearchHit, SearchOptions } from './types'
import { resolveMaybe } from './value'

export interface SearchState {
  query: Ref<string>
  hits: Ref<SearchHit[]>
  indexReady: ComputedRef<boolean>
  prepare: () => void
  total: ComputedRef<number>
}

function loosen(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
}

function makeSnippet(text: string, needle: string): string {
  const pos = text.toLowerCase().indexOf(needle.toLowerCase())
  if (pos === -1) return text.trim().slice(0, 96)
  const start = Math.max(0, pos - 28)
  const end = Math.min(text.length, pos + needle.length + 56)
  return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '')
}

function rankDocs(
  docs: SearchDoc[],
  query: string,
  perDocLimit: number,
  limit: number,
): SearchHit[] {
  const needle = query.trim()
  if (!needle) return []
  const lower = needle.toLowerCase()
  const looseNeedle = loosen(needle)
  const results: SearchHit[] = []

  for (const doc of docs) {
    const titleHit = doc.title.toLowerCase().includes(lower)
    const textHit = doc.text.toLowerCase().includes(lower)
    const looseHit = looseNeedle.length >= 2 && loosen(doc.text).includes(looseNeedle)
    if (!titleHit && !textHit && !looseHit) continue

    const score =
      (titleHit ? 100 : 0) +
      (textHit ? 40 : looseHit ? 15 : 0) +
      (doc.kind === 'section' ? 30 : 20) -
      Math.min(doc.text.length / 4000, 10)
    results.push({
      id: doc.id,
      title: doc.title,
      group: doc.group,
      section: doc.section,
      snippet: doc.snippet ?? makeSnippet(doc.text, needle),
      path: doc.path,
      hash: doc.hash,
      score,
    })
  }

  const perDoc = new Map<string, number>()
  return results
    .sort((a, b) => b.score - a.score)
    .filter((hit) => {
      const key = hit.path
      const count = perDoc.get(key) ?? 0
      if (count >= perDocLimit) return false
      perDoc.set(key, count + 1)
      return true
    })
    .slice(0, limit)
}

/**
 * Search state with two modes:
 * - docs: template indexes and ranks SearchDoc entries (lazily, yielding between chunks)
 * - search: project supplies its own query function / ranking
 */
export function createSearchState(options: SearchOptions | undefined): SearchState {
  const query = ref('')
  const hits = ref<SearchHit[]>([])
  const custom = Boolean(options?.search)
  const perDocLimit = options?.perDoc ?? 3
  const limit = options?.limit ?? 24

  let loadedDocs: SearchDoc[] | null = null
  const index = ref<SearchDoc[] | null>(null)
  const loading = ref(false)
  let started = false
  let runToken = 0

  function initialDocs(): SearchDoc[] | null {
    if (!options?.docs || options.search) return null
    const docs = options.docs
    if (Array.isArray(docs)) return docs
    // Functions are lazy providers; only arrays available synchronously are indexed up front.
    if (docs && typeof docs === 'object' && 'value' in docs) {
      const value = (docs as { readonly value: SearchDoc[] | Promise<SearchDoc[]> }).value
      return Array.isArray(value) ? value : null
    }
    return null
  }

  const immediate = initialDocs()
  if (immediate) {
    loadedDocs = immediate
    index.value = immediate
  }

  const indexReady = computed(() => {
    if (custom) return true
    return index.value !== null
  })

  const total = computed(() => {
    if (index.value) return index.value.length
    return 0
  })

  async function loadDocs() {
    if (loadedDocs || loading.value) return
    loading.value = true
    try {
      const value = resolveMaybe(options?.docs ?? [])
      const docs = Array.isArray(value) ? value : await value
      // Yield once so the palette can paint its loading state before ranking starts.
      await new Promise((resolve) => setTimeout(resolve, 0))
      loadedDocs = docs
      index.value = docs
    } catch {
      // A failed index leaves the palette in its loading/empty state; the page still works.
    } finally {
      loading.value = false
    }
  }

  function prepare() {
    if (custom || started) return
    started = true
    void loadDocs()
  }

  async function run() {
    const token = ++runToken
    const q = query.value.trim()
    if (!q) {
      hits.value = []
      return
    }

    if (options?.search) {
      const result = await options.search(q)
      if (token === runToken) hits.value = result
      return
    }

    if (!index.value) {
      prepare()
      hits.value = []
      return
    }
    const result = rankDocs(index.value, q, perDocLimit, limit)
    if (token === runToken) hits.value = result
  }

  watch(query, () => void run(), { immediate: false })
  watch(index, () => void run(), { immediate: true })

  return { query, hits, indexReady, prepare, total }
}

export const searchInternals = { rankDocs, loosen, makeSnippet }
