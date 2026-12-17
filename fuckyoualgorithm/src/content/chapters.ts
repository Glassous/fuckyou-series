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
    subtitle: '考情分析 · 复习路线 · 时间分配',
    weight: 3,
    icon: 'Compass',
    focus: '先看这里：题型分值、考点频次、100 分钟怎么分',
  },
  {
    id: 'ch01',
    label: '第1章',
    title: '算法概述与复杂度',
    subtitle: '算法性质 · 渐进阶 · 递归',
    weight: 2,
    icon: 'Sigma',
    focus: '填空 + 简答第一题（渐进表达式与排序）',
  },
  {
    id: 'ch02',
    label: '第2章',
    title: '递归与分治策略',
    subtitle: '二分搜索 · 快排归并 · 分治四特征',
    weight: 2,
    icon: 'Split',
    focus: '简答高频：分治四特征、二分搜索复杂度推导',
  },
  {
    id: 'ch03',
    label: '第3章',
    title: '动态规划',
    subtitle: '矩阵连乘 · 0-1 背包 · 最长公共子序列',
    weight: 3,
    icon: 'Grid3x3',
    focus: '20 分大题：矩阵连乘填表、0-1 背包填表、LCS 填表',
  },
  {
    id: 'ch04',
    label: '第4章',
    title: '贪心算法',
    subtitle: '活动安排 · 多机调度 · 哈夫曼编码',
    weight: 3,
    icon: 'Coins',
    focus: '10 分大题：多机调度排序 + 甘特图 + 最短完成时间',
  },
  {
    id: 'ch05',
    label: '第5章',
    title: '回溯法',
    subtitle: '解空间树 · 剪枝函数 · 装载与背包',
    weight: 3,
    icon: 'Undo2',
    focus: '解空间树三型、约束函数与上界函数、遍历顺序',
  },
  {
    id: 'ch06',
    label: '第6章',
    title: '分支限界法',
    subtitle: '队列式 · 优先队列式 · 队列状态序列',
    weight: 3,
    icon: 'Network',
    focus: '20 分大题年年必考：队列状态序列 + bestw 变化',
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
    subtitle: '五套真题逐题精解 · 简答题库 · 填空速查',
    weight: 3,
    icon: 'FileCheck',
    focus: '题型完全同构，练熟这三套等于背下考卷',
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
