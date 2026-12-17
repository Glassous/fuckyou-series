# 维护与升级

模板被三个项目同时消费，改动它会立即影响所有接入方。这里约定改动后的验证流程、版本记录方式，以及何时需要把本地共享包换成远程依赖。

## 模板改动后的验证

### 1. 模板自身检查

```bash
cd fuckyou-template
npm run typecheck
npm test
```

改动 Markdown、frontmatter、岛解析或搜索排序时补对应单元测试（`tests/markdown.test.ts`、`tests/search.test.ts`）。模板测试不涉及 DOM 渲染与样式，页面级行为需要下面的构建与手工检查补充。

### 2. 三个项目全量构建

模板导出源码、没有预构建产物，因此每个接入项目的 `vue-tsc` 都会重新检查模板源码与类型。模板类型改动后必须把三个项目都构建一遍：

```bash
cd fuckyoualgorithm && rm -rf dist && npm run build
cd ../fuckyoupython && rm -rf dist && npm run build
cd ../fuckyoufubian && rm -rf dist && npm run build
```

Windows 下如果 `vite build` 清空 `dist` 时出现文件系统回收站超时（`genie-trash ... ETIMEDOUT`），先手动删除 `dist` 再构建即可，这是环境问题，不是代码错误。

### 3. 手工运行检查清单

在三个项目的 `npm run dev` 或 `npm run preview` 上至少过一遍：

- 首页：头图、统计、卡片、移动端布局与搜索按钮（fubian 首页打开搜索弹窗）。
- 外壳：桌面侧栏高亮与分组折叠、移动端抽屉开合、路由变化自动关闭、顶栏进度与主题按钮。
- 搜索：`Ctrl/Cmd + K` 与点击按钮打开、懒加载提示、中英文与带符号查询、结果分组/小节展示、点击小节跳到对应标题、无结果文案。
- 文章页：标题、摘要、标签、目录高亮随滚动更新、移动端折叠目录、上下篇、已读切换。
- 锚点与站内链接：正文内 `/` 链接不整页刷新；`#` 锚点滚动避开固定顶栏；history 项目地址栏 hash 更新、hash 项目（fubian）地址栏路由不被破坏。
- Markdown：提示块、`details` 折叠、公式、表格横向滚动、内置岛（例题/步骤/公式/公式表/表格）、Mermaid 在亮暗主题下都渲染且切主题后重绘（算法、Python）。
- 代码复制：Python/算法文章中的代码块出现按钮，点击后文案短暂变「已复制」（Python 文章页调用了 `enhanceCodeBlocks`）。
- 主题与进度：切换主题刷新不闪回、`localStorage` 键符合 `<appId>:theme` / `<appId>:read`、旧键迁移只发生一次（fubian）。
- 404：未知路径落到兜底页，不出现空白。

改动仅限文档或某个项目不使用的组件时，可以只构建受影响的项目，但交付前至少保证模板 `typecheck` / `test` 与三个项目构建通过。

## 修改约定

- **保持模板中立**：模板只放三个项目共用或明显可复用的能力。某个项目独有的文案、页面、数据形状留在项目里，通过 props、插槽、`islands`、`site` 配置扩展，不要往模板里塞项目开关。
- **默认值兼容**：新增配置项与 `MarkdownOptions` 开关默认保持现有行为；需要改变默认行为时视为破坏性变更，同步改三个项目并在 `CHANGELOG.md` 写明迁移方式。
- **公共 API 面**：`src/index.ts` 与 `src/markdown/index.ts` 是公开入口，新增导出要补文档；内部文件不保证稳定，不要从项目里深层导入 `@fuckyou/template/src/...`。
- **类型兼容**：`MaybeGetter<T>` 与 `resolveMaybe` 是为了让项目用自己那份 Vue 类型传入 `computed` / `ref` 时仍能编译，公共配置字段继续使用这类结构，不要直接依赖模板内部的 `ComputedRef` 类型。
- **样式**：新的设计令牌或共用类放进 `src/styles.css`，Markdown 相关类放进 `src/styles.css` / `src/markdown.css` 并确保 `@source './'` 能扫描到使用它们的模板组件。项目里只在确实需要差异时覆盖 CSS 变量。
- **依赖**：模板的运行时依赖装在 `fuckyou-template/node_modules`。在模板新增第三方包后，先在 `fuckyou-template` 执行 `npm install`，再分别到三个项目执行 `npm install` 更新各自 lockfile 并构建验证。模板必须保留的 `peerDependencies`（`vue`、`vue-router`）不要改成普通依赖，否则会出现双份 Vue。
- **图标**：`AppIcon` 用显式映射表，新增图标名时同时补导入与映射，避免把整个 lucide 图标集打进产物。
- **提交粒度**：模板是独立 git 仓库，建议一次改动对应一个主题提交并同时更新 `CHANGELOG.md`；三个项目各自独立提交，不要把模板文件复制进项目仓库。

## 目录位置与依赖方式

当前采用同级目录 + `file:../fuckyou-template`：

- 三个项目共享同一份源码，改模板即三处热更新，没有发版与同步成本。
- 代价是项目不能脱离模板单独拷走；`package.json` 的 `file:` 路径、`vite.config.ts` 的 `dedupe` / `optimizeDeps.exclude` / `server.fs.allow` 都假设模板在上级目录。
- `file:` 依赖在多数情况下是符号链接；Windows 上需要允许符号链接或 npm 回退为复制，升级模板源码后如果项目看到旧代码，重新执行项目的 `npm install` 即可。

## 何时改成远程包

出现以下情况时，把 `@fuckyou/template` 改为发布或远程引用（私有 npm registry、私有 git 仓库或 monorepo workspace 均可）：

- 需要独立部署某个项目但无法携带同级模板目录；
- 需要在 CI 或另一台机器上单独构建某个项目；
- 多人并行修改模板，需要版本号与锁定；
- 需要为不同项目使用不同模板版本。

改造成本与注意事项：

1. 模板目前没有构建步骤，远程消费时要么保留「发布源码」的方式（保持 `exports` 指向 `src/*.ts` 并由 Vite 编译），要么增加打包步骤产出 `dist` 与 `.d.ts` 并同步更新 `exports`。若继续发布源码，项目的 `optimizeDeps.exclude` 仍需保留，但 `server.fs.allow` 不再需要。
2. 把三个项目的依赖从 `file:../fuckyou-template` 换成具体版本或 git ref，并在 `package.json` 锁定版本；此后升级模板需要逐项目更新版本并重新构建。
3. 模板的 `peerDependencies` 继续由项目提供 `vue` 与 `vue-router`，`dedupe` 仍建议保留。
4. 发版时遵循语义化版本：破坏性变更升主版本并在 `CHANGELOG.md` 写明迁移；当前 `0.x` 阶段次版本号的 minor 变更也应视为需要检查的变更。

在改成远程包之前，保持同级目录共享是最省事的方案；真到了需要锁版本时再迁移，文档中的接入步骤与组件 API 都不变。
