# @fuckyou/template

fuckyou 系列复习手册的共享模板：统一的外观、外壳、文章页骨架、Markdown 管线，以及可选的搜索、阅读进度和明暗主题。三个项目各自保留独立仓库、内容与路由，通过本地包依赖共用这一份模板。

## 为什么这样组织

```text
fuckyou series/
  fuckyou-template/    ← 本包，唯一维护页面与样式的地方
  fuckyoualgorithm/    依赖 file:../fuckyou-template
  fuckyoupython/       依赖 file:../fuckyou-template
  fuckyoufubian/       依赖 file:../fuckyou-template
```

模板直接导出源码，没有构建步骤。修改模板中的样式或组件，三个项目的开发服务器会直接热更新；改一次，三处生效。项目仍然是独立的 git 仓库，可以分别构建、分别部署。

代价是三个项目必须和模板目录放在同一级才能安装与构建，单独拷走一个项目无法工作。

## 快速开始

1. 安装模板自己的依赖（只需一次，模板的 Markdown 依赖在这里解析）：

   ```bash
   cd fuckyou-template
   npm install
   ```

2. 让项目引用模板：

   ```json
   {
     "dependencies": {
       "@fuckyou/template": "file:../fuckyou-template",
       "vue": "^3.5.0",
       "vue-router": "^4.4.0 || ^5.0.0"
     }
   }
   ```

3. 在项目 `vite.config.ts` 加三项，保证软链接包正常编译、运行时不出现两份 Vue：

   ```ts
   export default defineConfig({
     plugins: [vue(), tailwindcss()],
     resolve: {
       alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
       dedupe: ['vue', 'vue-router', 'lucide-vue-next'],
     },
     optimizeDeps: { exclude: ['@fuckyou/template'] },
     server: { fs: { allow: ['..'] } },
   })
   ```

4. 建站配置、提供者、外壳和样式入口。完整的最小示例见 [docs/getting-started.md](docs/getting-started.md)。

## 文档

| 文档 | 内容 |
| --- | --- |
| [docs/getting-started.md](docs/getting-started.md) | 从零接入：依赖、路由、站点配置、根组件、样式、主题防闪烁 |
| [docs/configuration.md](docs/configuration.md) | `createReviewSite` 全部字段、功能开关、存储命名空间与行为选项 |
| [docs/layouts.md](docs/layouts.md) | `ReviewShell`、`ArticlePage`、首页组件、插槽与额外路由 |
| [docs/markdown.md](docs/markdown.md) | Markdown 管线、frontmatter、提示块、岛组件与自定义扩展、Mermaid、代码复制 |
| [docs/data-and-search.md](docs/data-and-search.md) | 导航数据、搜索文档与自定义检索、主题与进度的兼容读取 |
| [docs/upgrading.md](docs/upgrading.md) | 模板改动后的验证流程、升级约定、何时换成远程包 |
| [CHANGELOG.md](CHANGELOG.md) | 版本记录与破坏性变更 |

## 按需使用

模板不是只能整套接入。每个入口都可以单独导入：

| 想用的能力 | 导入方式 | 额外依赖 |
| --- | --- | --- |
| 样式令牌与正文排版 | `@fuckyou/template/styles.css` | Tailwind v4 |
| 站点配置、主题、进度 | `@fuckyou/template` | Vue、vue-router |
| 外壳与页面骨架 | `@fuckyou/template` | Vue、vue-router |
| Markdown 渲染与岛 | `@fuckyou/template/markdown` | 已随模板安装的 markdown-it / KaTeX 等 |
| Markdown 样式 | `@fuckyou/template/markdown.css` | 同上 |
| 代码复制、Mermaid | 从 `@fuckyou/template/markdown` / 根入口调用对应函数 | 无额外项目依赖 |

核心入口不导入 Markdown 或 KaTeX；只有使用 Markdown 子路径的项目才会把这条链路打进产物。

## 模板自己检查

```bash
cd fuckyou-template
npm run typecheck
npm test
```

模板只做单元测试（frontmatter、Markdown 与岛解析、检索排序、阅读进度）。页面级的运行检查由三个接入项目承担，流程见 [docs/upgrading.md](docs/upgrading.md)。

## 目录

```text
src/
  site/        createReviewSite、ReviewSiteProvider、类型、搜索与进度状态
  styles.css   设计令牌、基础样式、正文与组件样式（亮/暗两套）
  shell/       ReviewShell、顶栏、侧栏、搜索弹窗、图标
  article/     ArticlePage、目录、Mermaid 与标题跳转
  home/        首页布局组件（PageContainer、HeroPanel、StatRow 等）
  markdown/    Markdown 管线、frontmatter、搜索文档助手、MarkdownContent、代码复制
  islands/     内置岛组件与 MathText
  markdown.css KaTeX 与代码高亮样式
docs/          使用文档
tests/         Vitest 单元测试
```
