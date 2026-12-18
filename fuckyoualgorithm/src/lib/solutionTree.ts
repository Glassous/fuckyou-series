/**
 * 解空间树渲染：把紧空间 ASCII 树换成「字母 + 数值」双栏方框树。
 * 正文用 ```tree 代码块书写，例如：
 * A | w=0, r=19, ub=19
 *   x1=1 -> B | w=8, r=11, ub=19
 *     x2=1 -> D | w=14, r=5 | prune
 *   x1=0 -> C | w=0, r=11, ub=11
 * 第三段写 prune / best，冒号后是附注（如 `best:叶结点出队 → 最优 11`）。
 */

interface TreeNode {
  id: number
  label: string
  values: string
  note: string
  pruned: boolean
  best: boolean
  edgeLabel: string
  children: TreeNode[]
  width: number
  height: number
  subtreeWidth: number
  x: number
  y: number
  depth: number
}

const HEADER_H = 26
const VALUE_H = 20
const NOTE_H = 16
const PAD_X = 14
const MIN_W = 54
const H_GAP = 20
const V_GAP = 48
const PAD = 8

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function parseTree(source: string): TreeNode | null {
  const lines = source
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .filter((line) => line.trim())

  let root: TreeNode | null = null
  const stack: { indent: number; node: TreeNode }[] = []
  let id = 0

  for (const raw of lines) {
    const indent = raw.match(/^\s*/)?.[0].length ?? 0
    const content = raw.trim()
    if (content.startsWith('//')) continue

    let edgeLabel = ''
    let rest = content
    const arrowAt = content.indexOf('->')
    if (arrowAt >= 0) {
      edgeLabel = content.slice(0, arrowAt).trim()
      rest = content.slice(arrowAt + 2).trim()
    }

    const parts = rest.split('|').map((part) => part.trim())
    const label = parts[0] ?? ''
    const values = parts[1] ?? ''
    let flagText = parts.slice(2).join('|').trim()
    let pruned = false
    let best = false
    if (flagText) {
      if (flagText.includes('prune')) {
        pruned = true
        flagText = flagText.replace(/prune\s*:?\s*/, '')
      }
      if (flagText.includes('best')) {
        best = true
        flagText = flagText.replace(/best\s*:?\s*/, '')
      }
    }

    const node: TreeNode = {
      id: id++,
      label,
      values,
      note: flagText.trim(),
      pruned,
      best,
      edgeLabel,
      children: [],
      width: 0,
      height: 0,
      subtreeWidth: 0,
      x: 0,
      y: 0,
      depth: 0,
    }

    while (stack.length && indent <= stack[stack.length - 1]!.indent) stack.pop()
    const parent = stack[stack.length - 1]?.node
    if (parent) parent.children.push(node)
    else if (!root) root = node
    stack.push({ indent, node })
  }

  return root
}

function textWidth(text: string, fontSize: number): number {
  let units = 0
  for (const ch of text) {
    if (/[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/.test(ch)) units += 1
    else if (/[A-Za-z0-9]/.test(ch)) units += 0.64
    else if (/[\s.,:;'"!|]/.test(ch)) units += 0.36
    else units += 0.58
  }
  return units * fontSize
}

function borderColor(node: TreeNode): string {
  if (node.best) return 'var(--accent)'
  if (node.pruned) return 'var(--c-warn)'
  return 'color-mix(in oklab, var(--muted) 38%, transparent)'
}

function headerFill(node: TreeNode): string {
  if (node.best) return 'var(--accent-soft)'
  if (node.pruned) return 'var(--c-warn-soft)'
  return 'var(--surface-2)'
}

function headerPath(width: number): string {
  const r = 7
  return `M ${r} 0 H ${width - r} Q ${width} 0 ${width} ${r} V ${HEADER_H} H 0 V ${r} Q 0 0 ${r} 0 Z`
}

const fx = (value: number) => Number(value.toFixed(2))

export function renderSolutionTree(source: string): string {
  const root = parseTree(source)
  if (!root) return ''

  const nodes: TreeNode[] = []
  const walk = (node: TreeNode) => {
    nodes.push(node)
    node.children.forEach(walk)
  }
  walk(root)

  const measure = (node: TreeNode) => {
    const hasStatus = node.pruned || node.best
    const contentW = Math.max(
      textWidth(node.label, 14) + (hasStatus ? 18 : 0),
      textWidth(node.values, 10.5),
      textWidth(node.note, 10),
    )
    node.width = Math.max(MIN_W, Math.ceil(contentW + PAD_X * 2))
    node.height = HEADER_H + (node.values ? VALUE_H : 0) + (node.note ? NOTE_H : 0)
    if (!node.children.length) {
      node.subtreeWidth = node.width
      return
    }
    let sum = 0
    node.children.forEach((child, index) => {
      measure(child)
      sum += child.subtreeWidth
      if (index > 0) sum += H_GAP
    })
    node.subtreeWidth = Math.max(node.width, sum)
  }

  const place = (node: TreeNode, left: number, depth: number) => {
    node.depth = depth
    node.x = left + node.subtreeWidth / 2
    if (!node.children.length) return
    const childrenWidth =
      node.children.reduce((sum, child) => sum + child.subtreeWidth, 0) +
      H_GAP * (node.children.length - 1)
    let cursor = left + (node.subtreeWidth - childrenWidth) / 2
    for (const child of node.children) {
      place(child, cursor, depth + 1)
      cursor += child.subtreeWidth + H_GAP
    }
  }

  measure(root)
  place(root, PAD, 0)

  const maxHeightByDepth: number[] = []
  for (const node of nodes) {
    maxHeightByDepth[node.depth] = Math.max(maxHeightByDepth[node.depth] ?? 0, node.height)
  }
  const yByDepth: number[] = []
  for (let depth = 1; depth < maxHeightByDepth.length; depth++) {
    yByDepth[depth] = (yByDepth[depth - 1] ?? 0) + (maxHeightByDepth[depth - 1] ?? 0) + V_GAP
  }
  for (const node of nodes) node.y = yByDepth[node.depth] ?? 0

  const totalW = Math.ceil(root.subtreeWidth + PAD * 2)
  const totalH = Math.ceil(
    (yByDepth[yByDepth.length - 1] ?? 0) +
      (maxHeightByDepth[maxHeightByDepth.length - 1] ?? 0) +
      PAD,
  )

  const edges: { key: string; x1: number; y1: number; x2: number; y2: number; label: string }[] =
    []
  for (const node of nodes) {
    for (const child of node.children) {
      edges.push({
        key: `${node.id}-${child.id}`,
        x1: node.x,
        y1: node.y + node.height,
        x2: child.x,
        y2: child.y,
        label: child.edgeLabel,
      })
    }
  }

  const status = nodes.some((node) => node.pruned || node.best)
  const parts: string[] = []

  parts.push('<figure class="solution-tree">')
  parts.push('<div class="solution-tree-scroll">')
  parts.push(
    `<svg viewBox="0 0 ${totalW} ${totalH}" style="min-width:${Math.min(totalW, 680)}px" class="solution-tree-svg" role="img" aria-label="解空间树">`,
  )

  parts.push('<g>')
  for (const edge of edges) {
    parts.push(
      `<line x1="${fx(edge.x1)}" y1="${fx(edge.y1)}" x2="${fx(edge.x2)}" y2="${fx(edge.y2)}" stroke="color-mix(in oklab, var(--muted) 55%, transparent)" stroke-width="1.3" stroke-linecap="round" />`,
    )
  }
  parts.push('</g>')

  parts.push('<g>')
  for (const edge of edges) {
    if (!edge.label) continue
    const mx = (edge.x1 + edge.x2) / 2
    const my = (edge.y1 + edge.y2) / 2
    const w = Math.ceil(textWidth(edge.label, 10.5) + 8)
    parts.push(
      `<rect x="${fx(mx - w / 2)}" y="${fx(my - 9)}" width="${w}" height="17" rx="4" fill="var(--paper)" />`,
    )
    parts.push(
      `<text x="${fx(mx)}" y="${fx(my + 3.5)}" text-anchor="middle" font-size="10.5" fill="var(--muted)">${escapeHtml(edge.label)}</text>`,
    )
  }
  parts.push('</g>')

  parts.push('<g>')
  for (const node of nodes) {
    const border = borderColor(node)
    parts.push(
      `<g transform="translate(${fx(node.x - node.width / 2)}, ${fx(node.y)})">`,
    )
    parts.push(
      `<rect width="${node.width}" height="${node.height}" rx="7" fill="var(--surface)" stroke="${border}" stroke-width="1.4" />`,
    )
    parts.push(`<path d="${headerPath(node.width)}" fill="${headerFill(node)}" />`)
    parts.push(
      `<rect width="${node.width}" height="${node.height}" rx="7" fill="none" stroke="${border}" stroke-width="1.4" />`,
    )
    if (node.values || node.note) {
      parts.push(
        `<line x1="0.8" y1="${HEADER_H}" x2="${node.width - 0.8}" y2="${HEADER_H}" stroke="color-mix(in oklab, var(--muted) 30%, transparent)" stroke-width="1" />`,
      )
    }
    parts.push(
      `<text x="${fx(node.width / 2)}" y="${HEADER_H / 2 + 4.8}" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">${escapeHtml(node.label)}</text>`,
    )
    if (node.pruned || node.best) {
      parts.push(
        `<text x="${node.width - 7}" y="${HEADER_H / 2 + 4.5}" text-anchor="end" font-size="12.5" font-weight="700" fill="${node.pruned ? 'var(--c-warn)' : 'var(--accent)'}">${node.pruned ? '×' : '◎'}</text>`,
      )
    }
    if (node.values) {
      parts.push(
        `<text x="${fx(node.width / 2)}" y="${HEADER_H + 14}" text-anchor="middle" font-size="10.5" fill="var(--ink-2)">${escapeHtml(node.values)}</text>`,
      )
    }
    if (node.note) {
      parts.push(
        `<text x="${fx(node.width / 2)}" y="${HEADER_H + (node.values ? VALUE_H : 0) + 12}" text-anchor="middle" font-size="10" fill="var(--muted)">${escapeHtml(node.note)}</text>`,
      )
    }
    parts.push('</g>')
  }
  parts.push('</g>')
  parts.push('</svg>')
  parts.push('</div>')

  if (status) {
    parts.push(
      '<figcaption class="solution-tree-caption"><span><b>×</b> 剪枝</span><span><b>◎</b> 最优</span></figcaption>',
    )
  }
  parts.push('</figure>')
  return parts.join('')
}

interface MarkdownWithFence {
  renderer: {
    rules: Record<string, any>
  }
}

/** 把 ```tree 代码块渲染成解空间树（支持嵌套在 callout 内）。 */
export function solutionTreePlugin(md: MarkdownWithFence): void {
  const defaultFence = md.renderer.rules.fence
  md.renderer.rules.fence = (
    tokens: any[],
    idx: number,
    options: any,
    env: any,
    self: any,
  ) => {
    const token = tokens[idx]!
    if (String(token.info ?? '').trim() === 'tree') return renderSolutionTree(token.content)
    if (defaultFence) return defaultFence(tokens, idx, options, env, self)
    return self.renderToken(tokens, idx, options)
  }
}
