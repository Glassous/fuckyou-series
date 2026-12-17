# Markdown 管线

Markdown 相关能力全部从子路径 `@fuckyou/template/markdown` 导入；根入口 `@fuckyou/template` 不依赖 Markdown 或 KaTeX。样式由 `@fuckyou/template/markdown.css` 提供。

## 两种用法

### 1. 在页面里渲染：`MarkdownContent`

最省事的方式，把 Markdown 字符串渲染成 HTML 段与 Vue 岛组件：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { MarkdownContent, type Heading } from '@fuckyou/template/markdown'

const toc = ref<Heading[]>([])
</script>

<template>
  <MarkdownContent :source="article.body" @headings="toc = $event" />
</template>
```

| Prop | 类型 | 说明 |
| --- | --- | --- |
| `source` | `string` | 原始 Markdown（不含 frontmatter）。 |
| `renderer` | `MarkdownRenderer` | 可选，覆盖默认渲染器（例如关闭公式或注册额外插件）。 |
| `islands` | `Record<string, Component>` | 可选，注册或覆盖岛组件，键名对应 `::: island Name` 里的 `Name`。 |

事件 `headings` 在渲染结果变化时发出本页 h2/h3 标题列表 `{ level, text, id }[]`，直接交给 `ArticlePage` 的 `:headings`。

输出结构：普通 Markdown 被切成若干 `.md-segment` 包裹的 HTML 段，岛组件按源码顺序穿插其中。把 `MarkdownContent` 放进 `ArticlePage` 默认插槽后，所有普通 HTML 都位于 `.article` 容器内，自动套用正文排版。

### 2. 只要解析结果：`createMarkdown`

```ts
import { createMarkdown } from '@fuckyou/template/markdown'

const md = createMarkdown()
const { html, headings } = md.render('## 标题\n\n正文 $x^2$')
const { parts, headings: toc } = md.renderParts('## 标题\n\n::: island Formula {"tex":"x^2"}')
```

`MarkdownOptions` 开关（默认全部开启）：

| 选项 | 说明 |
| --- | --- |
| `math` | KaTeX 公式（`$...$` 与 `$$...$$`）。 |
| `highlight` | 代码块高亮；未注册的语言输出纯文本转义结果。 |
| `callouts` | 内置提示块容器。 |
| `details` | 可折叠块 `::: details`。 |
| `anchor` | h2/h3 自动 id 与标题悬停 `#` 锚点。 |

返回的 `MarkdownRenderer`：

| 成员 | 说明 |
| --- | --- |
| `md` | 底层 markdown-it 实例，可用 `.use(...)` 继续挂插件。 |
| `render(source)` | 返回 `{ html, headings }`；岛组件只渲染为占位元素，适合纯文本或摘要场景。 |
| `renderParts(source)` | 返回 `{ parts, headings }`；`parts` 由 `{ kind: 'html', html }` 与 `{ kind: 'island', id, name, props, body, bodyHtml, error? }` 组成。 |
| `renderInline(source)` | 渲染行内 Markdown（不含段落标签）。 |
| `plain(source)` | 同 `toPlainText`，用于字数统计或搜索索引。 |

`defaultMarkdown` 是用默认选项创建的单例，`MarkdownContent` 默认使用它。

## Markdown 语法约定

### 标题与目录

- 只有 h2、h3 进入目录和标题列表；h1 留给页面标题。
- 标题 id 由 `slugify` 生成：转小写、空白变 `-`，保留 Unicode 字母数字与 `-_`，去掉其他标点；结果为空时回退为 `section`。
- 标题后自动带一个 `#` 锚点链接，样式在 `markdown.css`。

### 提示块

用 `::: 类型 自定义标题` 开始，单独一行 `:::` 结束。标题省略时使用默认文案；标题支持行内 Markdown（包括公式）。

| 类型 | 默认标题 | 用途 |
| --- | --- | --- |
| `tip` | 考点 | 重点知识 |
| `key` | 必背 | 必须记住的结论 |
| `warning` | 易错 | 易错提醒 |
| `note` | 补充 | 补充说明 |
| `exam` | 真题 | 考试真题 |
| `pta` | PTA 例题 | Python 项目刷题例题 |
| `answer` | 解析 | 题目解析 |
| `template` | 答题模板 | 模板化答法 |

```md
::: key 收敛半径的三种求法
1. 比值法
2. 根值法
:::
```

### 折叠块

```md
::: details 点击展开答案
折叠区域支持普通 Markdown、公式与提示块。
:::
```

`::: details` 的标题默认是「展开查看」，可自定义；渲染为 `<details class="fold">`。

### 公式

- 行内：`$...$`；独立：`$$...$$`；也支持带 `math` 语言标记的围栏块。
- 使用 `@vscode/markdown-it-katex`，`throwOnError: false`，错误公式不会中断整页渲染。
- 岛组件里的公式字段不经过 Markdown 解析，而是用 `MathText`（解析 `$...$` 与 `**粗体**`）或 `renderTex`（直接渲染 TeX 字符串）处理。

### 表格与代码

- 标准 Markdown 表格自动包一层 `<div class="table-wrap">`，窄屏可横向滚动。
- 围栏代码块按 `language-*` 高亮。内置 highlight.js 语言：`bash`、`c`、`cpp`、`css`、`java`、`javascript`、`json`、`python`、`sql`、`typescript`、`xml`。
- 标记为 `mermaid` 的围栏代码块在 `highlight` 开启时输出 `<pre class="mermaid">`，不做高亮，等待 `renderMermaid` 处理；若关闭 `highlight`，则按普通代码块输出。
- `html: true`，源码中的原始 HTML 会保留；内容文件由项目自己维护，模板不做额外清洗。

## 岛组件

### 声明语法

岛在源码中独占顶层容器块，属性必须是一行合法 JSON 对象（因此 LaTeX 反斜杠要写成 `\\`）：

```md
::: island Formula {"tex":"\\sum_{n=0}^{\\infty}a_n z^n","label":"幂级数","number":"1.1"}
:::
```

- 开始行：`::: island <Name> [JSON props]`；结束行：单独一行 `:::`。
- 岛内部可以写普通 Markdown 和提示块；正文渲染后的 HTML 通过 `bodyHtml` prop 传给组件（模板以 `:body-html` 传入）。
- 只识别顶层岛；岛内部嵌套的 `::: island` 不会单独拆出。
- 属性不是合法 JSON 对象、或名字未注册时，`renderParts` 会带 `error`，`MarkdownContent` 渲染一个「未渲染的组件」警告块而不抛异常。

```ts
import { parseIslandInfo } from '@fuckyou/template/markdown'

parseIslandInfo(' island Example {"title":"例一"}')
// { name: 'Example', rawProps: '{"title":"例一"}', props: { title: '例一' } }
```

### 内置岛

| 名称 | Props | 说明 |
| --- | --- | --- |
| `Example` | `{ title, problem, answer, steps?, note?, index? }` | 例题卡片：标题、题目、可选分步解析、答案、注释；`index` 显示为两位编号「例 01」。 |
| `Steps` | `{ items: { title, text }[] }` | 编号步骤列表，每步含标题与说明。 |
| `Formula` | `{ tex, label?, number? }` | 独立公式块，`tex` 用 KaTeX display 模式渲染，可带说明与编号。 |
| `FormulaGrid` | `{ items: { label, tex }[] }` | 两列公式对照表。 |
| `Table` | `{ head: string[], rows: string[][] }` | 带公式支持的表格；适合没有转义冲突、需要单元格内公式的场景。 |

字符串字段都支持 `$...$` 与 `**粗体**`（`tex` 字段除外，它直接作为 TeX 渲染）。fubian 的 28 篇讲义全部使用这五种内置岛。

### 自定义岛

写一个普通 Vue 组件，props 与 JSON 属性一一对应，再通过 `islands` 传入即可。组件同时会收到 `bodyHtml`（只渲染了该岛内部的 Markdown 正文）：

```vue
<!-- src/components/MemoryCard.vue -->
<script setup lang="ts">
defineProps<{ title: string; tag?: string; bodyHtml?: string }>()
</script>

<template>
  <section class="card p-4">
    <h3>{{ title }}</h3>
    <span v-if="tag" class="text-xs text-muted">{{ tag }}</span>
    <div class="article" v-html="bodyHtml" />
  </section>
</template>
```

```vue
<MarkdownContent
  :source="article.body"
  :islands="{ MemoryCard }"
  @headings="toc = $event"
/>
```

```md
::: island MemoryCard {"title":"记忆卡","tag":"必背"}
- 第一条
- 第二条
:::
```

注意：自定义组件名不要与内置五个名字冲突，除非有意覆盖它们。`islands` 只在传入的那个 `MarkdownContent` 实例生效，不会影响全局 `defaultMarkdown`。

想复用整套管线但换用别的组件，也可以自己调用 `renderer.renderParts(source)`，再按 `parts` 逐个渲染，完全控制布局与注册表。

## frontmatter

`parseFrontmatter(raw)` 是面向内容文件的最小解析器，不引入 YAML 依赖：

- 仅识别文件开头的 `---` 块，到下一行 `---` 结束。
- 支持 `key: 值`、`key: [a, b, c]` 内联数组，以及 `key:` 下方缩进的 `- item` 列表。
- 值会去掉首尾单/双引号；纯数字（含负数、小数）转为 `number`；其余保持字符串。
- 列表项与内联数组元素都按字符串处理。
- 没有 frontmatter 或缺少结束分隔符时，返回空对象与原文。

```ts
import { parseFrontmatter, frontmatterStrings } from '@fuckyou/template/markdown'

const { data, content } = parseFrontmatter(raw)
const tags = frontmatterStrings(data.tags) // string[]，非数组字符串会按中英文逗号再拆分
```

`Frontmatter` 的值为 `string | number | string[]`，不支持嵌套对象或多行标量；需要更复杂的元数据时，在项目自己的内容加载层处理。fubian 的用法可参考 `fuckyoufubian/src/content/index.ts`：用 `import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true })` 读取原始字符串，解析 frontmatter 后把 `content` 作为 `body`。

## 其它工具函数

| 导出 | 用途 |
| --- | --- |
| `slugify(text)` | 生成标题 id；搜索文档 hash 也使用同一函数。 |
| `toPlainText(source)` | 粗略去掉 Markdown 标记与公式命令，保留岛 JSON 里的文案，用于字数和搜索文本。 |
| `latexToText(src)` | 把常见 LaTeX 命令转为可读 Unicode 文本（`\frac` → `a/b`、`\le` → `≤` 等）。 |
| `renderTex(tex, displayMode?)` | 用 KaTeX 直接返回 HTML 字符串，失败不抛错。 |
| `buildSearchDocs(articles, options?)` | 从 Markdown 文章生成搜索文档，详见 [data-and-search.md](data-and-search.md)。 |
| `enhanceCodeBlocks(root)` | 给 `root` 内所有 `pre.hljs` 包一层 `.code-block` 并加「复制代码」按钮；幂等，可重复调用。 |
| `MathText` | 行内渲染 `$...$` 与 `**粗体**` 的组件，接收 `text`。 |
| `ExampleIsland` / `StepsIsland` / `FormulaIsland` / `FormulaGridIsland` / `TableIsland` | 内置岛组件，单独导入可用于自定义布局。 |

## 样式入口

```css
@import 'tailwindcss';
@import '@fuckyou/template/styles.css';
@import '@fuckyou/template/markdown.css';
```

`markdown.css` 包含 KaTeX 字体、highlight.js 配色，以及以下类：

- `.article`：正文排版作用域（标题、段落、列表、引用、行内代码、表格、链接等）。
- `.md-segment`：`MarkdownContent` 每个 HTML 段的容器；段与段之间保留正常块级间距。
- `.callout` 与 `.callout-tip/key/warning/note/exam/pta/answer/template`：提示块。
- `.table-wrap`：表格横向滚动容器。
- `.formula-block`、`.formula-grid`：`Formula` / `FormulaGrid` 岛布局。
- `.fold`：`details` 折叠块，含 `.fold-chevron`、`.fold-body`。
- `.code-block`、`.code-copy`：`enhanceCodeBlocks` 添加的代码块外壳与按钮。

不要在项目里重复定义这些类，否则会与模板样式分叉。

## Mermaid 与代码复制

Markdown 管线只负责把 `mermaid` 代码块变成 `<pre class="mermaid">`，不主动执行渲染；`enhanceCodeBlocks` 也不会由 `MarkdownContent` 自动调用。在文章页渲染后按需调用二者即可，算法与 Python 项目的 `ArticleView.vue` 是完整例子：

```ts
import { computed, nextTick, ref, watch } from 'vue'
import { renderMermaid, useReviewSite } from '@fuckyou/template'
import { enhanceCodeBlocks } from '@fuckyou/template/markdown'

const site = useReviewSite()
const renderKey = ref(0)
const isDark = computed(() => site.theme.theme.value === 'dark')

async function afterRender() {
  await nextTick()
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
  const root = document.querySelector<HTMLElement>('.article')
  enhanceCodeBlocks(root)
  await renderMermaid(root, isDark.value)
}

// 主题切换时重建 MarkdownContent（:key="renderKey"），再重跑 Mermaid
watch(isDark, () => { renderKey.value++ })
watch(
  () => [article.value?.slug, renderKey.value, toc.value.length],
  () => { void afterRender() },
  { immediate: true, flush: 'post' },
)
```

- `renderMermaid(root, dark)` 只处理尚未带 `data-processed` 的 `pre.mermaid`，按 `dark` 切换 Mermaid 主题；`mermaid` 包是动态导入的，不画图就不会加载。图表渲染失败会被静默吞掉，不影响文章其余内容。
- 切换主题后，已处理的 SVG 不会自动换色，所以示例里用 `renderKey` 重新挂载 `MarkdownContent`。
- `enhanceCodeBlocks` 幂等，重复调用不会套两层按钮；复制失败时会短暂显示「复制失败」。
