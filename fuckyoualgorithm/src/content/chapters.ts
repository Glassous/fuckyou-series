export interface ChapterMeta {
  /** 对应 content/ 下的目录名，也是路由首段 */
  id: string
  /** 侧栏显示的序号，如「第1章」 */
  label: string
  title: string
  subtitle: string
  /** 考试重要度 1~3 */
  weight: 1 | 2 | 3
  /** lucide 图标名，见 components/AppIcon.vue */
  icon: string
  /** 考点分布提示，显示在侧栏与首页 */
  focus: string
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'guide',
    label: '导览',
    title: '复习导览',
    subtitle: '新题型 · 五大专题 · 复习路线',
    weight: 3,
    icon: 'Compass',
    focus: '先看这里：3 简答 + 3 设计、5 个独立专题、100 分钟怎么分',
  },
  {
    id: 'ch01',
    label: '第1章',
    title: '算法概述与复杂度',
    subtitle: '算法性质 · 渐进阶 · 递归',
    weight: 2,
    icon: 'Sigma',
    focus: '简答：渐进表达式与排序、算法性质、递归',
  },
  {
    id: 'ch02',
    label: '第2章',
    title: '递归与分治策略',
    subtitle: '二分搜索 · 快排归并 · 循环赛日程表',
    weight: 3,
    icon: 'Split',
    focus: '简答高频 + 设计题：分治四特征、二分推导、循环赛日程表',
  },
  {
    id: 'ch03',
    label: '第3章',
    title: '动态规划',
    subtitle: '矩阵连乘 · 0-1 背包 · LCS · 带权区间调度',
    weight: 3,
    icon: 'Grid3x3',
    focus: '设计题核心：矩阵连乘、0-1 背包、LCS、带权区间调度',
  },
  {
    id: 'ch04',
    label: '第4章',
    title: '贪心算法',
    subtitle: '多机调度 · 活动安排 · 哈夫曼 · 图论三大贪心',
    weight: 3,
    icon: 'Coins',
    focus: '设计/简答高频：多机调度甘特图、贪心反例、Prim/Kruskal/Dijkstra',
  },
  {
    id: 'ch05',
    label: '第5章',
    title: '回溯法',
    subtitle: '解空间树 · 剪枝函数 · TSP 与背包',
    weight: 3,
    icon: 'Undo2',
    focus: '核心专题：解空间树三型、TSP 排列树、0-1 背包回溯',
  },
  {
    id: 'ch06',
    label: '第6章',
    title: '分支限界法',
    subtitle: '队列式 · 优先队列式 · 最大团',
    weight: 3,
    icon: 'Network',
    focus: '压轴设计题：装载双队列、0-1 背包优先队列、最大团',
  },
  {
    id: 'ch07',
    label: '第7章',
    title: '随机化算法',
    subtitle: '概率算法 · 舍选法 · 蒙特卡罗与拉斯维加斯',
    weight: 1,
    icon: 'Dices',
    focus: '了解概念即可：四类概率算法、舍选法期望次数',
  },
  {
    id: 'ch08',
    label: '第8章',
    title: '线性规划与网络流',
    subtitle: '单纯形 · 最大流最小割 · 二分图匹配',
    weight: 1,
    icon: 'GitBranch',
    focus: '了解概念：最大流最小割定理、二分图最大匹配',
  },
  {
    id: 'ch09',
    label: '第9章',
    title: '串与序列的算法',
    subtitle: 'KMP · 最长回文子串 · 最长重复子串',
    weight: 1,
    icon: 'Type',
    focus: '了解：next 数组手算、最长回文中心扩展',
  },
  {
    id: 'ch10',
    label: '第10章',
    title: '数论算法',
    subtitle: '辗转相除 · 扩展欧几里得 · 素数测试',
    weight: 1,
    icon: 'Hash',
    focus: '了解：gcd 复杂度、模幂运算、素数判定',
  },
  {
    id: 'exam',
    label: '真题',
    title: '真题演练',
    subtitle: '历年真题逐题精解 · 简答题库 · 术语必背',
    weight: 3,
    icon: 'FileCheck',
    focus: '按新题型筛题：3 道简答 + 3 道设计的题库来源',
  },
  {
    id: 'ref',
    label: '速查',
    title: '速查表',
    subtitle: '复杂度总表 · 核心公式 · 一页纸 · 易错点',
    weight: 3,
    icon: 'Bookmark',
    focus: '考前 30 分钟只看这里',
  },
]

export const WEIGHT_TEXT: Record<number, string> = {
  3: '核心',
  2: '重要',
  1: '了解',
}
