# Python 程序设计 · 期末速成与复习手册

基于 Vite + Vue 3 + TypeScript + Tailwind CSS v4 的静态复习站点，内容来自课程课件（第 2–8、10、11、13 章）、《Python往年题.docx》与 PTA 练习 1–9。

## 运行

```bash
npm install
npm run dev       # 开发预览
npm run build     # 类型检查 + 构建到 dist/
npm run preview   # 预览构建产物
```

## 内容结构

- `src/content/guide/`：速成路线与考情分析
- `src/content/ch01`–`ch10/`：分章知识点、例题与自测
- `src/content/exam/`：往年 25 道单选逐题解析、5 道编程题精讲、PTA 九套练习精讲
- `src/content/ref/`：方法速查表、易错点清单、考前 30 分钟一页纸
- `src/data/quiz.ts`：刷题页题库（100 道单选，含全部 25 道往年单选）
- `src/views/PracticeView.vue`：交互刷题（即时判题、错题回顾、答题卡、本地进度）

## 内容约定

- 文章为 `src/content/<章>/<序号-名称>.md`，frontmatter 含 `title`、`desc`、`order`、`tags`。
- 自定义提示块：`::: tip`、`key`、`warning`、`note`、`exam`、`pta`、`answer`、`template`；折叠块 `::: details 标题`。
- 代码块自动高亮并带复制按钮；数学公式用 `$...$` / `$$...$$`。
- 刷题记录、阅读进度、主题偏好保存在浏览器 `localStorage`。
