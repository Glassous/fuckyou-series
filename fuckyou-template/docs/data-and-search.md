# 数据、搜索、主题与进度

这篇说明导航与搜索数据怎么组织、检索如何排序与扩展，以及主题与阅读进度的存储和旧数据兼容。

## 导航数据

`navigation` 是纯数据，模板据此渲染侧栏、计算阅读进度，并作为搜索分组名称的来源。字段定义见 [configuration.md](configuration.md#navigation)，这里补充组织方式。

### 用 `computed` 动态生成

三个项目都把内容模块映射为分组。算法/Python 的章节与 fubian 的模块列表都是构建期确定的，但用 `computed` 可以在内容或状态变化时更新侧栏：

```ts
import { computed } from 'vue'
import { createReviewSite, type NavItem } from '@fuckyou/template'

export const site = createReviewSite({
  appId: 'my-review',
  brand: { title: '课程名' },
  navigation: computed(() => ({
    home: { title: '总目录 · 复习路线' },
    links: [{ id: 'practice', title: '刷题练习', to: '/practice', icon: 'Zap', progress: false }],
    groupsLabel: '章节目录',
    groups: modules
      .filter((module) => module.articles.length > 0)
      .map((module) => ({
        id: module.id,
        label: `模块 ${module.numeral}`,
        title: module.name,
        icon: iconFor(module.id),
        tag: { text: module.weightText, tone: 'key' },
        items: module.articles.map<NavItem>((article) => ({
          id: article.id,
          title: article.title,
          to: `/article/${article.id}`,
        })),
      })),
  })),
})
```

要点：

- `item.id` 是阅读进度的持久化键，必须全局唯一且改名后尽量保持稳定；路由路径 `to` 可以自由变。
- `progress: false` 的条目（置顶链接或特殊项）不计入总进度，也不会让 `overall.done` 增加，即使被 `markRead`。
- 当前高亮只按 `route.path === item.to` 精确匹配；需要带子路径高亮时，把侧栏条目指向实际文章路径，并为目录路径做重定向（算法/Python 的文章页对 `/ch03` 这类目录路径会 `router.replace` 到该章第一篇）。
- `groupsLabel`、分组 `label`、`tag`、`icon` 都是展示字段；图标名需在 `src/shell/AppIcon.vue` 的映射表中存在，否则渲染为空图标。

## 搜索

### 内置检索：提供 `SearchDoc[]`

`createReviewSite({ search: { docs, ... } })` 会建立索引并负责弹窗、键盘（`Ctrl/Cmd + K`）、结果展示与跳转。最简单的做法是让内容层提供 `SearchDoc[]` 或一个懒加载函数：

```ts
search: {
  placeholder: '搜索考点、公式、题目…',
  docs: () => buildSearchDocs(articles),
}
```

`SearchOptions` 全部字段：

| 字段 | 默认 | 说明 |
| --- | --- | --- |
| `placeholder` | 模板内置文案 | 输入框占位符。 |
| `hint` | 模板内置文案 | 输入为空时的提示。 |
| `emptyText` | 模板内置文案 | 无结果时的提示。 |
| `docs` | — | `SearchDoc[]`、`Ref<SearchDoc[] \| Promise<SearchDoc[]>>`，或返回它们的函数。 |
| `search` | — | 自定义检索 `(query) => SearchHit[] \| Promise<SearchHit[]>`；提供后忽略内置索引。 |
| `perDoc` | `3` | 同一 `path` 最多保留的结果数。 |
| `limit` | `24` | 结果总数上限。 |

两种加载时机：

- 直接传数组（或 `.value` 已是数组的 `Ref`）：创建站点时立即成为索引，`site.search.total` 立刻有值。
- 传函数 / getter（或异步 `Ref`）：懒加载。首次打开搜索弹窗时 `prepare()` 才调用一次，并在 `query` 变化时按需 `await`；加载期间 `indexReady` 为 `false`。三个项目都使用 `docs: () => buildSearchDocs(...)` 这种写法，把 Markdown 转纯文本的开销推迟到用户第一次搜索。
- 自定义 `search` 模式下 `indexReady` 恒为 `true`，`total` 为 `0`，`prepare()` 不做任何事。

### 从 Markdown 生成文档：`buildSearchDocs`

```ts
import { buildSearchDocs } from '@fuckyou/template/markdown'

const docs = buildSearchDocs(
  flatArticles.map((article) => ({
    id: article.slug,
    title: article.title,
    path: `/${article.slug}`,
    group: getChapter(article.chapterId)?.title, // 面包屑分组
    summary: article.desc,
    tags: article.tags,
    body: article.body, // 纯 Markdown，不含 frontmatter
  })),
)
```

`SearchableArticle`：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 文章唯一 id，用于生成文档条目的 `id`。 |
| `title` | 是 | 文章标题。 |
| `path` | 是 | 跳转路由路径，用于分组上限与点击跳转。 |
| `body` | 是 | 原始 Markdown 正文。 |
| `group` | 否 | 结果显示的分组名，通常填章节或模块标题。 |
| `summary` | 否 | 文档条目的摘要，同时拼进文档检索文本。 |
| `tags` | 否 | 标签数组，拼进文档检索文本。 |

生成规则（`includeSections` 默认 `true`，传 `{ includeSections: false }` 只保留整篇条目）：

- 每篇文章生成一个 `kind: 'doc'` 条目：`id` 为 `${id}:doc`，`text` 为摘要 + 标签 + `toPlainText(body)`，`snippet` 为摘要。
- 再为正文中每个 h2/h3 生成一个 `kind: 'section'` 条目：`title` 是该小节标题，`section` 是文章标题，`id` 为 `${id}:${slugify(标题)}`，`hash` 是 `slugify(标题)`，`text` 是该小节正文的 `toPlainText`。代码围栏内的 `#` 不会被当成标题（会跟踪 ``` / ~~~ 开关）。
- 小节 `text` 为空时回退为标题本身，保证标题词可被搜到。
- `toPlainText` 会去掉 Markdown 标记与公式排版，但保留岛组件 JSON 属性里的可读字符串，所以 `Example` 的题干、`Steps` 的标题等都会进入检索文本；`Formula` 的 `tex` 字段不保证可读，建议把关键结论写进 `label` 或正文。
- 小节 `hash` 与标题 id 使用同一 `slugify` 规则。正文里若出现同名标题，markdown-it-anchor 会给重复 id 追加序号，而搜索文档仍指向第一个；应避免重复标题，或在自定义内容层修正。

### 排序规则

内置检索不区分大小写，支持「去标点匹配」：把查询与文本都去掉非字母数字字符后比较（长度至少 2 才启用），因此 `mij`、`m[i][j]` 能匹配到带括号的公式文本。

每条候选按以下方式打分：

- 标题包含查询：+100
- 原文包含查询：+40；仅去标点后包含：+15（二选一）
- 条目类型：小节 +30，整篇文档 +20
- 文本长度惩罚：`text.length / 4000`，最多扣 10

随后按分数降序，每个 `path` 最多保留 `perDoc` 条，再截断到 `limit` 条。结果 `SearchHit`：

```ts
interface SearchHit {
  id: string
  title: string
  group?: string
  section?: string
  snippet: string     // 优先用 SearchDoc.snippet，否则截取命中位置前后文本
  path: string
  hash?: string
  score: number
}
```

点击结果时模板会跳到 `path`，带 `hash` 时再定位到对应标题（history 与 hash 路由都兼容，见 [layouts.md](layouts.md) 与 `ArticlePage` 的锚点处理）。`SearchDoc` 可显式提供 `snippet` 覆盖自动摘要。

### 自定义检索

如果内置规则不够（例如要接拼音、后端接口、或只按关键词匹配），传 `search` 完全接管查询：

```ts
search: {
  placeholder: '搜索…',
  search: async (query) => {
    const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
    const items = (await response.json()) as MyHit[]
    return items.map((item) => ({
      id: item.id,
      title: item.title,
      snippet: item.snippet,
      path: item.path,
      hash: item.hash,
      score: item.score,
    }))
  },
}
```

模板仍负责弹窗、焦点管理与跳转，并保证只采纳最后一次查询的结果（慢响应会因 token 过期被丢弃）；没有额外防抖，每次 `query` 变化都会调用一次 `search`，需要节流时请在函数内自行处理。返回数组的顺序即展示顺序，模板不再应用 `perDoc` 与 `limit` 过滤或截断。查询为空时不会调用 `search`。

## 通过 `site` 访问状态

```vue
<script setup lang="ts">
import { useReviewSite } from '@fuckyou/template'
const site = useReviewSite()

function openSearch() {
  site.searchOpen.value = true
}
</script>
```

常用入口：

- `site.searchOpen`：搜索弹窗开关，首页自定义搜索按钮可直接置 `true`（fubian 首页即如此）。
- `site.progress.isRead(id)`、`markRead`、`unmarkRead`、`toggle`、`reset`、`overall`、`groupProgress(items)`：进度读取与操作；`overall` 是 `{ done, total, ratio }` 的 computed，`total` 默认取导航中可计数条目的数量，可被 `progress.total` 覆盖。
- `site.theme.theme`（`Ref<'light' | 'dark'>`）、`toggle()`、`setTheme(value)`：主题；`theme.storageKey` / `legacyKeys` 控制存储。
- `site.search.query`、`hits`、`indexReady`、`prepare()`、`total`：搜索内部状态，页面一般只需 `searchOpen`。

## 主题

- 值只有 `'light'` 与 `'dark'`；应用方式为切换 `<html>` 的 `.dark` 类并设置 `documentElement.style.colorScheme`。
- 默认键 `${appId}:theme`；可用 `theme.storageKey` 覆盖。
- 读取顺序：新键 → `legacyKeys` 依次 → `prefers-color-scheme`。命中旧键时把值写回新键，旧键保留。
- `index.html` 的防闪烁内联脚本应读取同一个新键并回退旧键；fubian 的写法：

```html
<script>
  ;(function () {
    try {
      var key = 'fufubian:theme'
      var legacy = 'fufubian.theme.v1'
      var saved = localStorage.getItem(key)
      if (saved !== 'dark' && saved !== 'light') saved = localStorage.getItem(legacy)
      var dark =
        saved === 'dark' || saved === 'light'
          ? saved === 'dark'
          : window.matchMedia('(prefers-color-scheme: dark)').matches
      document.documentElement.classList.toggle('dark', dark)
      document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
    } catch (error) {}
  })()
</script>
```

配置侧对应 `theme: { legacyKeys: ['fufubian.theme.v1'] }`。`features.theme: false` 时站点初始化不读 storage、也不应用主题类，顶栏不显示主题按钮；手动调用 `site.theme.setTheme` 仍会更新响应式值，但不会改 DOM 或写存储。

## 阅读进度

- 默认键 `${appId}:read`，值为已读 `id` 的 JSON 字符串数组；可用 `progress.storageKey` 覆盖。
- 默认只有手动按钮切换；`progress.markOnVisit: true` 时，进入带 `readId` 的文章页即标记已读（fubian 采用这种方式）。
- `progress.total` 可覆盖 `overall.total`；`done` 仍只统计 `trackIds` 中已读的 id（`trackIds` 来自导航里 `progress !== false` 的条目）。
- `features.progress: false` 时初始化不读 storage、不做旧数据迁移，界面隐藏进度 UI；`markRead` / `reset` 等调用只改内存状态，不持久化，`overall` 仍可按当前内存态计算。

### 旧数据兼容

```ts
progress: {
  markOnVisit: true,
  legacy: {
    keys: ['fufubian.progress.v1'],
    parse: (raw) => {
      try {
        const parsed = JSON.parse(raw) as { visited?: unknown }
        return Array.isArray(parsed.visited)
          ? parsed.visited.filter((id): id is string => typeof id === 'string')
          : null
      } catch {
        return null
      }
    },
  },
}
```

迁移语义：

1. 先读新键。如果新键存在且能解析为字符串数组，直接使用，**不会**再看旧键。
2. 新键缺失或内容无法解析时，按 `legacy.keys` 顺序读取旧键；默认用 `JSON.parse` 解析字符串数组，需要其他形状时由 `legacy.parse(raw)` 返回 `string[]`，无法解析返回 `null`。
3. 一旦从某个旧键读到非空数组，就写入新键；旧键不删除。迁移只在初始化时做一次。
4. 迁移只做数据搬运，不校验 id 是否仍在导航里：旧进度中已删除文章的 id 会留在集合里，但不影响 `overall` 统计；不确定时可手动 `reset()` 或在解析函数里过滤。

fubian 的旧格式是对象 `{ visited: [...] }` 而不是裸数组，所以用 `parse` 解出 `visited`。算法与 Python 原先没有需要兼容的历史键，因此没有配置 `legacy`。

### 存储失败

所有 `localStorage` 读写都包在 `try/catch` 中：隐私模式或禁用存储时不会抛错，主题/进度退化为当前会话内存状态，刷新后丢失。
