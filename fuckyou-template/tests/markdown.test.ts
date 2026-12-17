import { describe, expect, it } from 'vitest'
import { createMarkdown, parseIslandInfo, toPlainText } from '../src/markdown/core'
import { parseFrontmatter } from '../src/markdown/frontmatter'

describe('frontmatter', () => {
  it('parses scalars, inline arrays, and block lists', () => {
    const raw = [
      '---',
      'title: "柯西定理"',
      'order: 2',
      'tags: [复积分, "积分公式"]',
      'goals:',
      '  - 第一条',
      '  - 第二条',
      '---',
      '正文',
    ].join('\n')
    const { data, content } = parseFrontmatter(raw)
    expect(data.title).toBe('柯西定理')
    expect(data.order).toBe(2)
    expect(data.tags).toEqual(['复积分', '积分公式'])
    expect(data.goals).toEqual(['第一条', '第二条'])
    expect(content).toBe('正文')
  })

  it('leaves content without frontmatter untouched', () => {
    const { data, content } = parseFrontmatter('# 标题')
    expect(data).toEqual({})
    expect(content).toBe('# 标题')
  })
})

describe('markdown pipeline', () => {
  const md = createMarkdown()

  it('renders callouts, katex and heading ids', () => {
    const { html, headings } = md.render(
      ['## 定理', '', '正文 $e^{i\\pi}+1=0$。', '', '::: key 记住', '结论', ':::'].join('\n'),
    )
    expect(headings).toHaveLength(1)
    expect(headings[0]?.id).toBe('定理')
    expect(html).toContain('callout-key')
    expect(html).toContain('katex')
    expect(html).toContain('id="定理"')
  })

  it('renders standard markdown and islands in source order', () => {
    const source = [
      '## 第一节',
      '',
      '前文。',
      '',
      '::: island Example {"title":"例一","problem":"题目 $x$"}',
      ':::',
      '',
      '## 第二节',
      '',
      '后文。',
    ].join('\n')
    const { parts, headings } = md.renderParts(source)
    expect(parts.map((part) => part.kind)).toEqual(['html', 'island', 'html'])
    const island = parts[1]
    expect(island?.kind).toBe('island')
    if (island?.kind === 'island') {
      expect(island.name).toBe('Example')
      expect(island.props.title).toBe('例一')
      expect(island.error).toBeUndefined()
    }
    expect(headings.map((h) => h.id)).toEqual(['第一节', '第二节'])
    expect(parts[0]?.kind === 'html' && parts[0].html).toContain('前文')
    expect(parts[2]?.kind === 'html' && parts[2].html).toContain('后文')
  })

  it('reports malformed island props instead of crashing', () => {
    const { parts } = md.renderParts('::: island Example {broken\n:::')
    const island = parts.find((part) => part.kind === 'island')
    expect(island?.kind).toBe('island')
    if (island?.kind === 'island') {
      expect(island.error).toBeTruthy()
    }
  })

  it('parses island declarations', () => {
    expect(parseIslandInfo(' island Example {"a":1}')).toMatchObject({
      name: 'Example',
      props: { a: 1 },
    })
    expect(parseIslandInfo(' tip 标题')).toBeNull()
  })

  it('extracts readable text from islands for search', () => {
    const text = toPlainText('::: island Example {"title":"边界","problem":"求 $x$"} \n:::')
    expect(text).toContain('边界')
    expect(text).not.toContain('"title"')
  })
})
