export interface Frontmatter {
  [key: string]: string | number | string[]
}

function stripQuotes(value: string): string {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

/**
 * Minimal frontmatter parser: `key: value`, `key: [a, b]`, and
 * `key:` followed by `- item` lines. Content files are project-owned,
 * so a full YAML dependency is not needed.
 */
export function parseFrontmatter(raw: string): { data: Frontmatter; content: string } {
  const data: Frontmatter = {}
  const normalized = raw.replace(/^\uFEFF/, '')
  if (!normalized.startsWith('---')) return { data, content: normalized }

  const end = normalized.indexOf('\n---', 3)
  if (end === -1) return { data, content: normalized }

  const head = normalized.slice(3, end).trim()
  const content = normalized.slice(end + 4).replace(/^\r?\n/, '')

  let currentKey: string | null = null
  for (const line of head.split(/\r?\n/)) {
    if (!line.trim()) continue

    const listItem = /^\s*-\s+(.*)$/.exec(line)
    if (listItem && currentKey) {
      const prev = data[currentKey]
      const arr = Array.isArray(prev) ? prev : typeof prev === 'string' ? [prev] : []
      arr.push(stripQuotes(listItem[1]!))
      data[currentKey] = arr
      continue
    }

    const kv = /^([A-Za-z_][\w-]*)\s*:\s*(.*)$/.exec(line)
    if (!kv) continue
    const key = kv[1]!
    const value = kv[2]!.trim()
    currentKey = key

    if (!value) {
      data[key] = []
    } else if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value
        .slice(1, -1)
        .split(',')
        .map((item) => stripQuotes(item.trim()))
        .filter(Boolean)
    } else {
      const num = Number(value)
      data[key] =
        value !== '' && !Number.isNaN(num) && /^-?\d+(\.\d+)?$/.test(value)
          ? num
          : stripQuotes(value)
    }
  }

  return { data, content }
}

export function frontmatterStrings(value: string | number | string[] | undefined): string[] {
  if (value === undefined) return []
  if (Array.isArray(value)) return value.map(String).filter(Boolean)
  if (typeof value === 'number') return [String(value)]
  return value
    .split(/[,，]/)
    .map((item) => item.trim())
    .filter(Boolean)
}
