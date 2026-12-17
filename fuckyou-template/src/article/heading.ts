import type { Router } from 'vue-router'

/**
 * Scroll to a heading without breaking hash-history routers.
 * In history mode the address bar hash is updated for shareable links;
 * in hash mode the route itself owns location.hash, so it is left alone.
 */
export function jumpToHeading(id: string, router: Router) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const hashHistory = router.resolve('/').href.startsWith('#')
  if (!hashHistory) {
    window.history.replaceState(window.history.state, '', `#${encodeURIComponent(id)}`)
  }
}

export function isHashOnlyHref(href: string): string | null {
  if (!href.startsWith('#')) return null
  const raw = href.slice(1)
  if (!raw) return null
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}
