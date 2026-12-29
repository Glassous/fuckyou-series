import {
  computed,
  inject,
  provide,
  ref,
  watch,
  type ComputedRef,
  type InjectionKey,
  type Ref,
} from 'vue'
import type {
  BrandConfig,
  Features,
  NavItem,
  NavigationConfig,
  ReviewSiteConfig,
  Theme,
  ThemePreference,
} from './types'
import { createSearchState, type SearchState } from './search'
import { resolveMaybe } from './value'

export interface GroupProgress {
  done: number
  total: number
  ratio: number
}

export interface ReviewSite {
  config: ReviewSiteConfig
  appId: string
  brand: BrandConfig
  navigation: ComputedRef<NavigationConfig>
  features: Required<Features>
  themeEnabled: boolean
  fontSizeEnabled: boolean
  progressEnabled: boolean
  searchEnabled: boolean
  /** Shared open state so pages (e.g. a home search button) can open the palette. */
  searchOpen: Ref<boolean>
  theme: {
    /** Resolved theme actually applied to the document. */
    theme: ComputedRef<Theme>
    /** User preference: follow system, light, or dark. */
    preference: Ref<ThemePreference>
    toggle: () => void
    cycle: () => void
    setTheme: (value: ThemePreference) => void
  }
  fontSize: {
    /** Current text-only scale factor (1 = 100%, 2 = 200%). */
    scale: Ref<number>
    min: number
    max: number
    step: number
    /** Rounded integer percentage (e.g. 100, 120, 200). */
    percent: ComputedRef<number>
    setScale: (value: number) => void
    increase: () => void
    decrease: () => void
    reset: () => void
  }
  progress: {
    readSet: Ref<Set<string>>
    trackIds: ComputedRef<string[]>
    isRead: (id: string) => boolean
    toggle: (id: string) => void
    markRead: (id: string) => void
    unmarkRead: (id: string) => void
    reset: () => void
    overall: ComputedRef<GroupProgress>
    groupProgress: (items: NavItem[]) => GroupProgress
    markOnVisit: boolean
  }
  search: SearchState
}

function storageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function storageSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Storage unavailable (private mode): keep state in this session only.
  }
}

function applyTheme(value: Theme) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.toggle('dark', value === 'dark')
  root.style.colorScheme = value
}

function clampFontScale(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.round(Math.min(max, Math.max(min, value)) * 100) / 100
}

function applyFontSize(value: number) {
  if (typeof document === 'undefined') return
  document.documentElement.style.setProperty('--font-scale', String(value))
}

function readFontSize(key: string, min: number, max: number, fallback: number): number {
  const raw = storageGet(key)
  if (raw === null) return fallback
  const parsed = Number.parseFloat(raw)
  return Number.isFinite(parsed) ? clampFontScale(parsed, min, max) : fallback
}

function readTheme(
  key: string,
  legacyKeys: string[],
): { value: ThemePreference; migrated: boolean } {
  const candidates = [key, ...legacyKeys]
  for (let i = 0; i < candidates.length; i++) {
    const raw = storageGet(candidates[i]!)
    if (raw === 'light' || raw === 'dark' || raw === 'system') {
      return { value: raw, migrated: i > 0 }
    }
  }
  return { value: 'system', migrated: false }
}

function parseReadList(raw: string | null): string[] | null {
  if (!raw) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : null
  } catch {
    return null
  }
}

function collectIds(nav: NavigationConfig): string[] {
  const ids: string[] = []
  for (const link of nav.links ?? []) {
    if (link.progress !== false && !ids.includes(link.id)) ids.push(link.id)
  }
  for (const group of nav.groups) {
    for (const item of group.items) {
      if (item.progress !== false && !ids.includes(item.id)) ids.push(item.id)
    }
  }
  return ids
}

export function createReviewSite(config: ReviewSiteConfig): ReviewSite {
  const appId = config.appId
  const themeKey = config.theme?.storageKey ?? `${appId}:theme`
  const fontSizeKey = config.fontSize?.storageKey ?? `${appId}:font-size`
  const readKey = config.progress?.storageKey ?? `${appId}:read`
  const resolvedFeatures: Features = {
    theme: true,
    fontSize: true,
    progress: true,
    search: true,
    header: true,
    sidebar: true,
    ...config.features,
  }
  const features: Required<Features> = {
    theme: resolvedFeatures.theme !== false,
    fontSize: resolvedFeatures.fontSize !== false,
    progress: resolvedFeatures.progress !== false,
    search: resolvedFeatures.search !== false,
    header: resolvedFeatures.header !== false,
    sidebar: resolvedFeatures.sidebar !== false,
  }

  const navigation = computed(() => resolveMaybe(config.navigation))

  // ── Theme ──
  const preference = ref<ThemePreference>('system')
  if (typeof window !== 'undefined' && features.theme) {
    const initial = readTheme(themeKey, config.theme?.legacyKeys ?? [])
    preference.value = initial.value
    if (initial.migrated) storageSet(themeKey, initial.value)
  }

  const systemDark = ref(
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false,
  )
  if (typeof window !== 'undefined' && features.theme && typeof window.matchMedia === 'function') {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
      systemDark.value = event.matches
    })
  }

  const theme = computed<Theme>(() =>
    preference.value === 'system' ? (systemDark.value ? 'dark' : 'light') : preference.value,
  )

  if (features.theme) applyTheme(theme.value)
  watch(theme, (value) => {
    if (features.theme) applyTheme(value)
  })

  function setTheme(value: ThemePreference) {
    preference.value = value
    if (!features.theme) return
    applyTheme(theme.value)
    storageSet(themeKey, value)
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  const themeOrder: ThemePreference[] = ['system', 'light', 'dark']

  function cycleTheme() {
    const next = themeOrder[(themeOrder.indexOf(preference.value) + 1) % themeOrder.length]
    setTheme(next ?? 'system')
  }

  // ── Font size (text-only scaling via --font-scale) ──
  const fontMin = config.fontSize?.min ?? 1
  const fontMax = config.fontSize?.max ?? 2
  const fontStep = config.fontSize?.step ?? 0.1
  const fontDefault = clampFontScale(config.fontSize?.default ?? 1, fontMin, fontMax)
  const fontScale = ref<number>(fontDefault)
  if (typeof window !== 'undefined' && features.fontSize) {
    fontScale.value = readFontSize(fontSizeKey, fontMin, fontMax, fontDefault)
  }
  if (features.fontSize) applyFontSize(fontScale.value)
  watch(fontScale, (value) => {
    if (features.fontSize) applyFontSize(value)
  })

  const fontPercent = computed(() => Math.round(fontScale.value * 100))

  function setFontScale(value: number) {
    const next = clampFontScale(value, fontMin, fontMax)
    fontScale.value = next
    if (!features.fontSize) return
    applyFontSize(next)
    storageSet(fontSizeKey, String(next))
  }

  function increaseFontScale() {
    setFontScale(fontScale.value + fontStep)
  }

  function decreaseFontScale() {
    setFontScale(fontScale.value - fontStep)
  }

  function resetFontScale() {
    setFontScale(fontDefault)
  }

  // ── Progress ──
  const readSet = ref<Set<string>>(new Set())
  if (typeof window !== 'undefined' && features.progress) {
    let raw = storageGet(readKey)
    let ids = parseReadList(raw)
    if (ids === null) {
      const legacy = config.progress?.legacy
      if (legacy) {
        for (const key of legacy.keys) {
          const oldRaw = storageGet(key)
          if (!oldRaw) continue
          const parsed = legacy.parse ? legacy.parse(oldRaw) : parseReadList(oldRaw)
          if (parsed && parsed.length) {
            ids = parsed
            raw = oldRaw
            break
          }
        }
      }
    }
    if (ids && ids.length) {
      readSet.value = new Set(ids)
      if (raw !== storageGet(readKey)) storageSet(readKey, JSON.stringify(ids))
    }
  }

  const read = computed(() => readSet.value)

  function persistRead(set: Set<string>) {
    if (!features.progress) return
    storageSet(readKey, JSON.stringify([...set]))
  }

  function isRead(id: string) {
    return read.value.has(id)
  }

  function markRead(id: string) {
    if (read.value.has(id)) return
    const next = new Set(read.value)
    next.add(id)
    readSet.value = next
    persistRead(next)
  }

  function unmarkRead(id: string) {
    if (!read.value.has(id)) return
    const next = new Set(read.value)
    next.delete(id)
    readSet.value = next
    persistRead(next)
  }

  function toggleRead(id: string) {
    if (isRead(id)) unmarkRead(id)
    else markRead(id)
  }

  function reset() {
    readSet.value = new Set()
    persistRead(readSet.value)
  }

  const trackIds = computed(() => collectIds(navigation.value))

  function groupProgress(items: NavItem[]): GroupProgress {
    const list = items.filter((item) => item.progress !== false)
    const done = list.filter((item) => read.value.has(item.id)).length
    return { done, total: list.length, ratio: list.length ? done / list.length : 0 }
  }

  const overall = computed<GroupProgress>(() => {
    const total = config.progress?.total ?? trackIds.value.length
    const done = trackIds.value.filter((id) => read.value.has(id)).length
    return { done, total, ratio: total ? done / total : 0 }
  })

  const search = createSearchState(config.search)
  const searchEnabled = features.search && Boolean(config.search)
  const searchOpen = ref(false)

  return {
    config,
    appId,
    brand: config.brand,
    navigation,
    features,
    themeEnabled: features.theme,
    fontSizeEnabled: features.fontSize,
    progressEnabled: features.progress,
    searchEnabled,
    searchOpen,
    theme: { theme, preference, toggle: toggleTheme, cycle: cycleTheme, setTheme },
    fontSize: {
      scale: fontScale,
      min: fontMin,
      max: fontMax,
      step: fontStep,
      percent: fontPercent,
      setScale: setFontScale,
      increase: increaseFontScale,
      decrease: decreaseFontScale,
      reset: resetFontScale,
    },
    progress: {
      readSet,
      trackIds,
      isRead,
      toggle: toggleRead,
      markRead,
      unmarkRead,
      reset,
      overall,
      groupProgress,
      markOnVisit: Boolean(config.progress?.markOnVisit),
    },
    search,
  }
}

const siteKey: InjectionKey<ReviewSite> = Symbol('review-site')

export function provideReviewSite(site: ReviewSite) {
  provide(siteKey, site)
  return site
}

export function useReviewSite(): ReviewSite {
  const site = inject(siteKey)
  if (!site) throw new Error('useReviewSite() must be called inside <ReviewSiteProvider>.')
  return site
}
