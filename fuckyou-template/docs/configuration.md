# 配置参考

`createReviewSite(config)` 返回一个站点对象，同时完成主题的初始应用与进度、搜索状态的创建。它应在项目模块顶层调用一次，然后通过 `<ReviewSiteProvider :site="site">` 提供给模板组件。

```ts
import { createReviewSite } from '@fuckyou/template'
export const site = createReviewSite({ /* ... */ })
```

## `ReviewSiteConfig`

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `appId` | `string` | 是 | 存储命名空间。默认键为 `<appId>:theme` 与 `<appId>:read`。 |
| `brand` | `BrandConfig` | 是 | 标题、副标题、首页路径、字标组件。 |
| `navigation` | `NavigationConfig`、`computed` 或 getter | 是 | 侧栏的纯数据导航树。用 `computed` / getter 时随依赖响应更新。 |
| `features` | `Features` | 否 | 功能开关，见下表。 |
| `theme` | `ThemeOptions` | 否 | 主题键名与旧键兼容。 |
| `progress` | `ProgressOptions` | 否 | 进度键名、旧数据迁移、访问即已读、总数覆盖。 |
| `search` | `SearchOptions` | 否 | 搜索文档 / 自定义检索、文案、上限。不提供就没有搜索入口。 |

### `brand`

```ts
{
  title: '算法设计与分析',
  subtitle: '期末复习手册',      // 可选，顶栏移动端与侧栏副标题
  homePath: '/',                 // 可选，默认 '/'
  mark: BrandMarkComponent,      // 可选，自定义字标组件；不传则用内置书本图标
}
```

`mark` 组件会按侧栏 / 顶栏传入的尺寸类渲染（通常是 `h-8 w-8 flex-none`），组件根节点应只有一个元素，让它接收这些类。

### `features`

所有开关默认为 `true`。

| 开关 | 关闭后的效果 |
| --- | --- |
| `theme` | 不读取/应用主题，不显示顶栏主题按钮；`site.theme` 仍存在但不操作 DOM。 |
| `progress` | 不显示顶栏进度、侧栏已读圆点与文章页已读按钮；`overall` 仍可用但不会持久化。 |
| `search` | 不显示搜索按钮与弹窗，`Ctrl/Cmd+K` 不生效；`config.search` 为空时也会自动关闭。 |
| `header` | 不渲染 `AppHeader`。 |
| `sidebar` | 不渲染 `AppSidebar`，主区域不再左移。 |

`header: false` 与 `sidebar: true` 同时使用时，移动端侧栏仍按“顶栏下方”定位；通常这两个开关一起关闭或一起开启。

### `navigation`

```ts
interface NavItem {
  id: string                 // 阅读进度的持久化 id，必须在整个手册内唯一
  title: string
  to: string                 // 路由路径，如 /ch03/02-matrix-chain 或 /article/cauchy-theorem
  tag?: string | NavTag       // 可选小标签
  progress?: boolean          // 默认 true；false 表示不计入阅读进度
}

interface NavGroup {
  id: string
  title: string
  label?: string              // 标题前的短序号，如「第1章」「模块 Ⅰ」
  icon?: string               // AppIcon 名称或 lucide 图标名（见下）
  tag?: string | NavTag
  items: NavItem[]
  defaultCollapsed?: boolean
}

interface NavigationConfig {
  home?: { title: string; icon?: string; to?: string } | false  // false 隐藏置顶首页链接
  links?: NavLink[]            // 额外置顶链接，如 /practice；见下
  groupsLabel?: string         // 分组标题，默认「章节目录」
  groups: NavGroup[]
}

interface NavLink {
  id: string
  title: string
  to: string
  icon?: string
  progress?: boolean           // 默认 true
}

interface NavTag {
  text: string
  tone?: 'accent' | 'danger' | 'key' | 'muted'   // 默认 muted
}
```

当前选中的侧栏条目按 `route.path === item.to` 判定；当前分组由包含该条目的分组决定，并在路由进入时自动展开。模板内置图标集覆盖了三个项目在用的名字，例如 `Compass`、`BookOpen`、`Sigma`、`Layers`、`Target`、`Repeat`、`FileCheck`、`Bookmark`、`Zap`、`Code`、`Braces`、`Table2` 等。`NavIcon` 取自 lucide 的 `AppIcon.vue` 映射表；新增名字时在 `fuckyou-template/src/shell/AppIcon.vue` 的导入与映射里补一行即可。

### `search`

```ts
interface SearchDoc {
  id: string
  title: string                // 结果标题（文档标题或小节标题）
  group?: string               // 面包屑分组，如章节标题
  section?: string             // 命中来自小节时，所属文章标题
  text: string                 // 检索文本
  path: string                 // 跳转路径
  hash?: string                // 可选小节锚点 id（不带 # 也可以）
  snippet?: string             // 可选：优先展示的摘要
  kind?: 'doc' | 'section'
}

interface SearchOptions {
  placeholder?: string
  hint?: string                // 输入为空时的提示文案
  emptyText?: string
  docs?: SearchDoc[] | { value: SearchDoc[] | Promise<SearchDoc[]> } | (() => SearchDoc[] | Promise<SearchDoc[]>)
  search?: (query: string) => SearchHit[] | Promise<SearchHit[]>
  perDoc?: number              // 同一路径最多保留几条，默认 3
  limit?: number               // 总结果上限，默认 24
}
```

- 传入数组时在创建站点时直接建立索引。
- 传入函数（getter）时是懒加载：首次打开搜索弹窗才调用；可以返回数组或 Promise。
- 传 `search` 时完全接管检索与排序，模板只负责弹窗、键盘与展示。

结果展示规则、排序细节和 `SearchHit` 结构见 [data-and-search.md](data-and-search.md)。

### `theme`

```ts
{
  storageKey?: string          // 默认 `${appId}:theme`
  legacyKeys?: string[]        // 依次尝试读取的旧键；读到后写回新键
}
```

主题值为 `'light' | 'dark'`，应用方式是切换 `<html>` 的 `.dark` 类并设置 `colorScheme`。

### `progress`

```ts
{
  storageKey?: string          // 默认 `${appId}:read`
  legacy?: {
    keys: string[]             // 依次尝试的旧存储键
    parse?: (raw: string) => string[] | null  // 旧值不是 JSON 字符串数组时自行解析
  }
  markOnVisit?: boolean        // 打开文章页即标记已读；默认 false（手动点按钮）
  total?: number               // 覆盖总进度分母；默认取导航中可计数的条目数
}
```

只有 `progress !== false` 的导航条目计入总数。旧数据只在新的 `storageKey` 没有任何可读值时迁移一次，读到的 id 会写进新键，旧键保留不动。

## 站点对象 `site`

`useReviewSite()` 返回的站点对象除了配置本身，还暴露以下内容，供项目自己的页面使用：

| 属性 | 说明 |
| --- | --- |
| `site.brand` / `site.navigation` | 配置的只读视图；`navigation` 是 `computed`。 |
| `site.features` | 解析后的布尔开关；`site.themeEnabled` / `progressEnabled` / `searchEnabled` 是常用简写。 |
| `site.searchOpen` | 搜索弹窗的开关 `Ref<boolean>`。项目页面可直接 `site.searchOpen.value = true` 打开它，fubian 首页的搜索按钮就是这样做的。 |
| `site.theme.theme` | 当前主题的 `Ref<'light' \| 'dark'>`；`toggle()`、`setTheme(value)`。 |
| `site.progress` | `isRead(id)`、`markRead(id)`、`unmarkRead(id)`、`toggle(id)`、`reset()`、`overall`（`{ done, total, ratio }` 的 computed）、`groupProgress(items)`、`trackIds`、`readSet`、`markOnVisit`。 |
| `site.search` | `query`、`hits`、`indexReady`、`prepare()`、`total`。 |

在组件脚本里读取 `site.progress.overall.value`；若先赋给一个顶层变量（`const overall = site.progress.overall`），模板可以直接写 `overall.done`，Vue 会自动解包这个顶层 ref。
