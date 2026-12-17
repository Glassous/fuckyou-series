# 版本记录

本文件记录 `@fuckyou/template` 的公共变更。模板通过 `file:../fuckyou-template` 被算法、Python、fubian 三个项目直接引用，改动会立即生效；每次修改模板后请在此登记，并注明是否为破坏性变更。

## [0.1.0] - 2026-12-17

首个版本，从算法项目的页面与样式基线中抽取，并统一接入三个项目。

### Added

- 站点配置与状态：`createReviewSite`、`provideReviewSite`、`useReviewSite`、`ReviewSiteProvider`，包含 `appId` 存储命名空间、功能开关（主题/进度/搜索/顶栏/侧栏）、主题与进度的旧键迁移、访问即已读、共享的 `site.searchOpen`。
- 外壳：`ReviewShell`、`AppHeader`、`AppSidebar`、`SearchPalette`、`AppIcon`、`BrandMark`。
- 文章页：`ArticlePage`（标题区、插槽、桌面/移动目录、已读、上下篇、正文站内链接与标题锚点处理，兼容 history 与 hash 路由）、`ArticleToc`、`jumpToHeading`、`isHashOnlyHref`、`renderMermaid`。
- 首页布局组件：`PageContainer`、`HeroPanel`、`StatRow`、`SectionHeading`、`ActionLink`、`ContentCard`。
- 样式：`styles.css`（设计令牌、亮暗主题、正文排版、callout、折叠块、代码复制、`.card`）与 `markdown.css`（KaTeX 字体、highlight.js 配色）。
- Markdown 管线：`createMarkdown`、`defaultMarkdown`、`renderParts`、`render`、`parseIslandInfo`、`slugify`、`toPlainText`、`latexToText`、`parseFrontmatter`、`frontmatterStrings`、`renderTex`、`buildSearchDocs`、`enhanceCodeBlocks`、`MarkdownContent`。
- 内置提示块：`tip`、`key`、`warning`、`note`、`exam`、`pta`（自 Python 项目迁入）、`answer`、`template`，以及 `details` 折叠块。
- 内置岛组件：`Example`、`Steps`、`Formula`、`FormulaGrid`、`Table` 与行内 `MathText`；支持通过 `MarkdownContent` 的 `islands` 属性注册自定义岛。
- 搜索：内置排序（标题/正文/去标点匹配、按路径限流、结果上限）、懒加载文档、自定义 `search` 接管；`buildSearchDocs` 可从 Markdown 正文生成整篇与 h2/h3 小节文档。
- 单元测试：frontmatter、Markdown 与岛解析、搜索排序、阅读进度（Vitest）。
- 文档：`README.md`、`docs/getting-started.md`、`docs/configuration.md`、`docs/layouts.md`、`docs/markdown.md`、`docs/data-and-search.md`、`docs/upgrading.md`。

### Integration

- `fuckyoualgorithm`：接入模板；移除本地重复的样式、外壳、搜索、主题/进度工具与 Markdown 解析代码；保留独立的 Mermaid 行为与首页内容。
- `fuckyoupython`：接入模板并移除重复文件；保留刷题练习页（在导航中 `progress: false`）与代码复制增强。
- `fuckyoufubian`：由结构化文章迁移为 28 篇 Markdown 内容，接入模板与 hash 路由，保留 `#/article/<id>` 旧链接兼容与 `fufubian.theme.v1` / `fufubian.progress.v1` 本地存储迁移；保留复习地图组件与原有图片品牌图标（`mark-256.png`、`favicon-64.png`、`fufubian.png`）。

### Notes

- 模板采用源码直接导出，不提供构建产物；接入项目需要与模板位于同级目录，并在 `vite.config.ts` 配置 `dedupe`、`optimizeDeps.exclude` 与 `server.fs.allow: ['..']`。
- 需要 Markdown 或 KaTeX 的项目应使用 `@fuckyou/template/markdown` 与 `@fuckyou/template/markdown.css`，根入口不引入这条依赖链。

### Breaking Changes

- 无（首个版本）。
