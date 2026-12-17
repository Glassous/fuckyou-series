let token = 0

/** Render Mermaid diagrams inside a content root. Mermaid is loaded on demand. */
export async function renderMermaid(root: HTMLElement | null | undefined, dark: boolean) {
  if (!root) return
  const nodes = root.querySelectorAll<HTMLElement>('pre.mermaid:not([data-processed])')
  if (!nodes.length) return
  const current = ++token
  try {
    const mermaid = (await import('mermaid')).default
    if (current !== token) return
    mermaid.initialize({
      startOnLoad: false,
      theme: dark ? 'dark' : 'neutral',
      fontFamily: 'inherit',
      securityLevel: 'loose',
    })
    await mermaid.run({
      nodes: [...nodes],
      suppressErrors: true,
    } as Parameters<typeof mermaid.run>[0])
  } catch {
    // A broken diagram must not take the article down with it.
  }
}
