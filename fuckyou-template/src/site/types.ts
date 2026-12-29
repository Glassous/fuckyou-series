import type { Component } from 'vue'

/**
 * Structural form of a ref / getter, so projects compile against their own Vue copy.
 * `resolveMaybe()` reads `.value` or calls the function at runtime.
 */
export type MaybeGetter<T> = T | { readonly value: T } | (() => T)

export type NavTagTone = 'accent' | 'danger' | 'key' | 'muted' | 'super'

export interface NavTag {
  text: string
  tone?: NavTagTone
}

export interface NavItem {
  /** Stable id used for persisted reading progress. */
  id: string
  title: string
  to: string
  tag?: string | NavTag
  /** Set to false for links that are not part of reading progress (e.g. a practice page). */
  progress?: boolean
}

export interface NavGroup {
  id: string
  title: string
  /** Short label shown before the title, e.g. 第1章. */
  label?: string
  icon?: string
  tag?: string | NavTag
  items: NavItem[]
  defaultCollapsed?: boolean
}

export interface NavLink {
  id: string
  title: string
  to: string
  icon?: string
  progress?: boolean
}

export interface NavigationConfig {
  /** Pinned link at the top of the sidebar. Pass false to hide it. */
  home?: { title: string; icon?: string; to?: string } | false
  /** Extra pinned links, e.g. a practice mode. */
  links?: NavLink[]
  /** Heading above the groups. */
  groupsLabel?: string
  groups: NavGroup[]
}

export interface BrandConfig {
  title: string
  subtitle?: string
  homePath?: string
  /** Brand mark component; receives the class passed by the shell. */
  mark?: Component
}

export interface SearchDoc {
  id: string
  /** Result title: usually the section heading, or the document title for the document entry. */
  title: string
  /** Breadcrumb group, e.g. chapter title. */
  group?: string
  /** Parent document title, shown when the hit is a section. */
  section?: string
  /** Searchable text for this entry. */
  text: string
  path: string
  hash?: string
  snippet?: string
  kind?: 'doc' | 'section'
}

export interface SearchHit {
  id: string
  title: string
  group?: string
  section?: string
  snippet: string
  path: string
  hash?: string
  score: number
}

export interface SearchOptions {
  placeholder?: string
  hint?: string
  emptyText?: string
  docs?: MaybeGetter<SearchDoc[] | Promise<SearchDoc[]>>
  /** Advanced: replace the built-in ranking entirely. */
  search?: (query: string) => SearchHit[] | Promise<SearchHit[]>
  perDoc?: number
  limit?: number
}

export interface Features {
  theme?: boolean
  fontSize?: boolean
  progress?: boolean
  search?: boolean
  header?: boolean
  sidebar?: boolean
}

export interface FontSizeOptions {
  storageKey?: string
  /** Minimum text scale factor. Defaults to 1 (100%). */
  min?: number
  /** Maximum text scale factor. Defaults to 2 (200%). */
  max?: number
  /** Step size for increment/decrement controls. Defaults to 0.1 (10%). */
  step?: number
  /** Initial text scale factor when none is stored. Defaults to 1 (100%). */
  default?: number
}

export interface ThemeOptions {
  storageKey?: string
  legacyKeys?: string[]
}

export interface ProgressOptions {
  storageKey?: string
  /** Read an old storage payload and return the already-read ids. */
  legacy?: { keys: string[]; parse?: (raw: string) => string[] | null }
  /** Mark an article as read as soon as its page is opened. */
  markOnVisit?: boolean
  /** Override the total used for the overall progress ratio. */
  total?: number
}

export interface ReviewSiteConfig {
  /** Namespace for storage keys: "<appId>:theme" and "<appId>:read". */
  appId: string
  brand: BrandConfig
  navigation: MaybeGetter<NavigationConfig>
  features?: Features
  theme?: ThemeOptions
  fontSize?: FontSizeOptions
  progress?: ProgressOptions
  search?: SearchOptions
}

export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'
