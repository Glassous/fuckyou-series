# 从零接入模板

下面以最小项目 `my-review` 为例。模板必须位于项目同级目录 `../fuckyou-template`，并已执行过 `npm install`。

## 1. 依赖与 Vite 配置

`package.json` 需要：

```json
{
  "dependencies": {
    "@fuckyou/template": "file:../fuckyou-template",
    "vue": "^3.5.0",
    "vue-router": "^4.4.0 || ^5.0.0"
  }
}
```

`vite.config.ts`：

```ts
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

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

- `dedupe` 让模板源码里的 `vue` / `vue-router` 解析到项目自己的那一份；否则软链接的模板会拿自己 `node_modules` 里的副本，运行时出现两个路由或两个响应式系统。
- `fs.allow` 允许 Vite 开发服务器读取项目上级目录中的模板。
- 不需要为模板配置 Tailwind 内容路径；模板的 `styles.css` 自带 `@source './'`。

## 2. 样式入口

`src/style.css` 只保留导入（顺序固定）：

```css
@import 'tailwindcss';
@import '@fuckyou/template/styles.css';
@import '@fuckyou/template/markdown.css';
```

`markdown.css` 只在项目用 Markdown 时需要，它负责 KaTeX 字体与代码高亮样式。不导入就不会打包这些样式。

## 3. 路由

模板依赖 `vue-router` 的 `RouterLink`、`useRoute`、`useRouter`。路由表仍由项目自己维护，模板只要求：

- 有一个首页路由（默认路径 `/`，也可用 `brand.homePath` 改掉）；
- 有一个兜底路由处理未知路径。

history 模式和 hash 模式都可以：

```ts
// 普通 history 模式（算法、Python 项目）
createRouter({ history: createWebHistory(), routes: [...] })

// hash 模式（fubian 项目）：旧 #/article/<id> 链接可直接保留
createRouter({ history: createWebHashHistory(), routes: [...] })
```

`ArticlePage` 会拦截正文里的站内链接交给 `router.push`，并处理页内标题锚点。hash 模式下它不会把标题 id 写进地址栏，避免破坏 `#/` 路由；history 模式下会用 `history.replaceState` 更新地址栏 hash。

## 4. 站点配置

在 `src/ui.ts` 声明配置。模板按 `appId` 隔离主题、进度等本地存储，不同项目不会串数据。

```ts
import { computed } from 'vue'
import { createReviewSite } from '@fuckyou/template'

export const site = createReviewSite({
  appId: 'my-review',
  brand: {
    title: '课程名',
    subtitle: '期末复习手册',
  },
  navigation: computed(() => ({
    home: { title: '总目录 · 复习路线' },
    groupsLabel: '章节目录',
    groups: [
      {
        id: 'ch01',
        label: '第1章',
        title: '第一章',
        icon: 'BookOpen',
        tag: { text: '核心', tone: 'danger' },
        items: [
          { id: 'ch01/01-intro', title: '第一节', to: '/ch01/01-intro' },
        ],
      },
    ],
  })),
  search: {
    placeholder: '搜索考点、公式、题目…',
    // 延迟到首次打开搜索弹窗时才构建
    docs: () => buildSearchDocs(/* 见 docs/data-and-search.md */),
  },
})
```

`navigation` 可以是静态对象、`computed` 或 getter 函数。完整的字段说明见 [configuration.md](configuration.md)。

## 5. 入口、根组件与 HTML

`src/main.ts`：

```ts
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { router } from './router'

createApp(App).use(router).mount('#app')
```

`src/App.vue`：

```vue
<script setup lang="ts">
import { ReviewShell, ReviewSiteProvider } from '@fuckyou/template'
import { site } from './ui'
</script>

<template>
  <ReviewSiteProvider :site="site">
    <ReviewShell />
  </ReviewSiteProvider>
</template>
```

`ReviewShell` 默认渲染 `<RouterView />`；想自定义主区域时可以在默认插槽里放自己的内容。

`index.html` 里加一段很小的内联脚本，在样式生效前根据本地存储切换主题类 `.dark`，避免暗色用户先看到一帧浅色。键名与 `appId` 对应，即 `<appId>:theme`：

```html
<meta name="color-scheme" content="light dark" />
<script>
  ;(function () {
    try {
      var key = 'my-review:theme' // = appId + ':theme'
      var saved = localStorage.getItem(key)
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

如果用自定义 `theme.storageKey`，脚本里的键要同步改；要兼容旧键，可在脚本里按顺序回退，并在站点配置里写 `theme.legacyKeys`（见 [data-and-search.md](data-and-search.md)）。

## 6. 首页与文章页

模板不规定首页内容，只提供布局组件。首页可以用 `PageContainer`、`HeroPanel`、`StatRow`、`SectionHeading`、`ActionLink`、`ContentCard` 组合自己的内容，参考 `fuckyoualgorithm/src/views/HomeView.vue` 或 `fuckyoufubian/src/views/HomeView.vue`。

文章页使用 `ArticlePage` 包住正文，正文推荐用 `MarkdownContent` 渲染并把它发出的标题列表交给 `ArticlePage`：

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ArticlePage } from '@fuckyou/template'
import { MarkdownContent, type Heading } from '@fuckyou/template/markdown'
import { getArticle } from '@/content'

const toc = ref<Heading[]>([])
</script>

<template>
  <ArticlePage
    :title="article.title"
    :summary="article.summary"
    :headings="toc"
    :read-id="article.id"
    :prev="prev ? { title: prev.title, to: prev.path } : undefined"
    :next="next ? { title: next.title, to: next.path } : undefined"
  >
    <MarkdownContent :source="article.body" @headings="toc = $event" />
  </ArticlePage>
</template>
```

更完整的插槽（目标、标签、相关讲义、自定义侧栏）见 [layouts.md](layouts.md)。
