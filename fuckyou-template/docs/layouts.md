# 布局与插槽

模板的外壳和页面骨架只负责「形状」，内容、导航数据、路由和独有功能由项目决定。

## `ReviewShell`

```vue
<ReviewSiteProvider :site="site">
  <ReviewShell />
</ReviewSiteProvider>
```

默认组成：

1. `AppHeader`：移动端打开目录、品牌区、搜索按钮（`Ctrl/Cmd + K`）、已读进度、主题切换。
2. `AppSidebar`：桌面固定宽 18rem；移动端为抽屉，由顶栏菜单按钮打开；点击遮罩、按 Esc 或路由变化时关闭。
3. `<main>`：默认渲染 `<RouterView />`，语义化的页面内容交给路由组件。
4. `SearchPalette`：在 `site.searchEnabled` 时挂载，由 `site.searchOpen` 控制显示；打开时恢复焦点、关闭后归还焦点。

壳层监听路由变化并关闭移动端侧栏与搜索弹窗。页面滚动使用窗口滚动（不是内部滚动容器），顶栏固定在顶部；`docs/markdown.md` 里关于标题锚点的处理依赖这一点。

不需要默认内容时，可以显式传默认插槽：

```vue
<ReviewShell>
  <RouterView v-slot="{ Component }">
    <component :is="Component" />
  </RouterView>
</ReviewShell>
```

`AppHeader`、`AppSidebar`、`SearchPalette` 也可单独导入使用；它们都通过 `useReviewSite()` 读取配置。

## `ArticlePage`

文章页的通用骨架：标题区、可选的标签/目标插槽、正文容器、桌面右侧目录、移动端折叠目录、页脚已读与上下篇导航。

### Props

| 属性 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `title` | `string` | — | 页面标题（h1）。 |
| `summary` | `string` | — | 标题下方的摘要文本；可用 `summary` 插槽替换成富文本。 |
| `eyebrow` | `string` | — | 标题上方的小字（等宽大写风格）；复杂面包屑用 `eyebrow` 插槽。 |
| `meta` | `string[]` | `[]` | 标题区默认渲染的标签胶囊；可被 `meta` 插槽替换。 |
| `headings` | `{ id, text, level }[]` | `[]` | 本页目录项，通常来自 `MarkdownContent` 的 `headings` 事件。 |
| `backTo` | `{ title, to }` | — | 若提供，标题区上方显示「标题 >」式的返回面包屑。 |
| `readId` | `string` | — | 阅读进度 id；提供后才有已读按钮与（开启 `markOnVisit` 时的）自动标记。 |
| `words` | `number \| string` | — | 页脚默认显示「约 X 字」；可被 `footer-meta` 插槽替换。 |
| `prev` / `next` | `{ title, to }` | — | 上/下一篇卡片，渲染为 `RouterLink`。 |
| `showToc` | `boolean` | `true` | 为 `false` 时不显示目录（桌面右侧与移动端折叠目录都不显示）。 |
| `showRead` | `boolean` | `true` | 为 `false` 时不显示已读按钮。 |
| `tocTitle` | `string` | `'本页目录'` | 目录标题（桌面与移动端共用）。 |

### 插槽

| 插槽 | 位置 | 用途 |
| --- | --- | --- |
| `eyebrow` | 标题上方 | 面包屑、模块序号、篇数等；fubian 用它显示「总目录 › 模块 › § 08 / 28」。 |
| `summary` | 标题下方 | 需要公式或自定义排版时替换摘要。 |
| `meta` | 摘要下方 | 标签、学习目标卡片等；算法/Python 用默认标签，fubian 另外放了「读完能」卡片。 |
| `default` | `.article` 容器内 | 正文。推荐放 `<MarkdownContent>`；容器内的普通 HTML 会套用统一的正文排版。 |
| `after` | 正文之后、页脚之前 | 相关讲义、延伸阅读等。 |
| `aside` | 桌面右侧目录下方 | 侧栏附加内容；与目录共用一个 sticky 容器。 |
| `footer-meta` | 页脚右侧 | 替换默认的字数提示，例如「196 例 · 约 42 分钟」。 |

### 行为

- 已读按钮切换 `readId` 的进度；若站点配置了 `progress.markOnVisit`，进入页面（`readId` 变化）即标记为已读，fubian 采用这种方式。
- 正文区域的点击由 `ArticlePage` 统一接管：
  - 以 `/` 开头的站内链接交给 `router.push`，不整页刷新（带 `target` 的链接除外）。
  - 以 `#` 开头的页内锚点交给 `jumpToHeading`，滚动到对应标题并避开固定顶栏；history 路由下会用 `replaceState` 更新地址栏 hash，hash 路由下不碰 `location.hash`。
- 目录组件监听窗口滚动，高亮当前小节；点击目录项同样走 `jumpToHeading`。桌面宽度低于 `xl` 时目录收进正文上方的 `details.fold` 折叠块。

### 例子：fubian 文章页

```vue
<ArticlePage
  :title="article.title"
  :summary="article.summary"
  :headings="toc"
  :read-id="article.id"
  :prev="prevLink"
  :next="nextLink"
>
  <template #eyebrow>...</template>
  <template #meta>
    <!-- 标签 + 学习目标 -->
  </template>

  <MarkdownContent :source="article.body" @headings="onHeadings" />

  <template #after>
    <!-- 相关讲义 -->
  </template>
</ArticlePage>
```

## 首页组件

首页不做成固定模板，而是给一组布局组件，项目自行组合文案与卡片。全部位于 `@fuckyou/template` 根入口导出的具名组件。

| 组件 | 关键 props | 说明 |
| --- | --- | --- |
| `PageContainer` | `width?: 'wide' \| 'article' \| 'prose'` | 最大宽度分别为 1240 / 1320 / 768 的外层容器，带统一的上下左右留白。 |
| `HeroPanel` | `glow?: boolean` | 圆角、描边、带右上角低透明度径向光的头图卡片，内部内容是默认插槽。 |
| `StatRow` | `items: { label, value }[]`、`columns?: 2 \| 3 \| 4` | 头图里的统计行；未指定 `columns` 时不超过 3 项用 3 列，否则 4 列。 |
| `SectionHeading` | `title`、`hint?` | 区块标题行；`hint` 插槽可放右侧自定义内容。 |
| `ActionLink` | `to`、`variant?: 'primary' \| 'secondary' \| 'soft'`、`icon?` | 带路由跳转的按钮式链接；默认插槽是文案。 |
| `ContentCard` | `to?`、`padding?: 'none' \| 'sm' \| 'md'`、`hover?: boolean` | `.card` 样式容器；有 `to` 时渲染为 `RouterLink`。 |

全局还提供 `.card`、`.card-hover` 两个类（样式在 `styles.css`），供项目自己写卡片时复用。

## 额外路由与独有页面

`ReviewShell` 只是 `<RouterView />` 的容器，路由表完全由项目决定，因此练习页、模拟页等特殊页面不需要改模板。

Python 项目的 `PracticeView`（`/practice`）是完整例子：

- 在 `navigation.links` 里放一个置顶入口，并设 `progress: false`，让刷题页不进入阅读进度统计：

  ```ts
  links: [{ id: 'practice', title: '刷题练习', to: '/practice', icon: 'Zap', progress: false }],
  ```

- 路由表自己加 `{ path: '/practice', component: PracticeView }`。
- 页面里继续用模板的 `AppIcon`、`.card` 类和正文设计令牌；刷题状态（作答记录）有自己的本地存储键，与阅读进度互不影响。
- 搜索只索引手册文章；如果想把刷题题也纳入搜索，把它们的 `SearchDoc` 一起放进 `search.docs` 即可。

## 覆盖与局部替换

- 只想要外壳，不想要 `ArticlePage`：照常从模板取 `AppHeader` / `ArticleToc` 等，文章页自己写。
- 字体、强调色有项目级差异：在项目 `style.css` 导入模板后覆盖 CSS 变量即可（如 `:root { --accent: #... }`）；三个当前项目都使用默认令牌，不再各自覆盖。
- 需要完全不同外观的页面（例如活动页）：可以做，但不要修改模板为特定项目加开关；把差异留在项目自己的组件里，模板只提通用能力。
