export interface ChapterMeta {
  /** 对应 content/ 下的目录名，也是路由首段 */
  id: string
  /** 侧栏显示的序号，如「第1章」 */
  label: string
  title: string
  subtitle: string
  /** 重要度：3=核心/重点，2=重点，1=了解 */
  weight: 1 | 2 | 3
  /** lucide 图标名 */
  icon: string
  /** 考点分布提示，显示在侧栏与首页 */
  focus: string
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'sprint',
    label: '突击',
    title: '考前突击',
    subtitle: '题型结构 · 论述抓手 · 避坑清单',
    weight: 3,
    icon: 'Zap',
    focus: '冲刺总览：6 大题策略、200 字论述框架、测试用例避坑规范',
  },
  {
    id: 'ch01',
    label: '第1章',
    title: '概述',
    subtitle: '软件特征 · 软件质量 · 测试与可靠性',
    weight: 1,
    icon: 'BookOpen',
    focus: '基础铺垫：软件定义、质量观念演进、缺陷修复费用曲线',
  },
  {
    id: 'ch02',
    label: '第2章',
    title: '软件质量工程体系',
    subtitle: '质量控制模型 · SQA 活动与实施',
    weight: 2,
    icon: 'ShieldCheck',
    focus: '重点：SQA 的定义、内容与实施活动，质量控制基本方法',
  },
  {
    id: 'ch03',
    label: '第3章',
    title: '软件质量度量和配置管理',
    subtitle: '度量与质量模型 · GQM · 配置管理',
    weight: 3,
    icon: 'Gauge',
    focus: '重点：度量的作用、质量模型分解、配置管理核心过程与作用',
  },
  {
    id: 'ch04',
    label: '第4章',
    title: '软件可靠性度量和测试',
    subtitle: '可靠性定义 · 差错故障失效 · 提升方法',
    weight: 2,
    icon: 'Activity',
    focus: '重点：可靠性定义与影响因素、提高软件可靠性的方法与技术',
  },
  {
    id: 'ch05',
    label: '第5章',
    title: '软件质量标准',
    subtitle: 'ISO 9001 · CMM / CMMI · IEEE 标准',
    weight: 3,
    icon: 'Award',
    focus: '核心：CMM 1–5 级与关键过程域、ISO 9000/9001、IEEE 标准',
  },
  {
    id: 'ch06',
    label: '第6章',
    title: '软件评审',
    subtitle: '角色职能 · 四类评审 · 评审流程',
    weight: 3,
    icon: 'Users',
    focus: '重点：评审作用、四类评审内容、正式/非正式评审与会议流程',
  },
  {
    id: 'ch07',
    label: '第7章',
    title: '软件全面质量管理',
    subtitle: 'TQM · 6σ 管理 · QFD · DFSS',
    weight: 2,
    icon: 'TrendingUp',
    focus: '重点：TQM 与 ISO 9000 关系、六西格玛与 DPMO、DMAIC/DFSS',
  },
  {
    id: 'ch08',
    label: '第8章',
    title: '高质量编程',
    subtitle: '代码风格 · 函数设计 · 内存与审查',
    weight: 1,
    icon: 'Code2',
    focus: '工程实践：命名规范、防御式函数设计、代码审查常见错误',
  },
  {
    id: 'ch09',
    label: '第9章',
    title: '软件测试',
    subtitle: '目的与原则 · V 模型 · 测试阶段',
    weight: 3,
    icon: 'FlaskConical',
    focus: '重点：测试目的与原则、V 模型、单元/集成/系统/验收/回归测试',
  },
  {
    id: 'ch10',
    label: '第10章',
    title: '黑盒测试',
    subtitle: '等价类 · 边界值 · 因果图 · 功能图',
    weight: 3,
    icon: 'Box',
    focus: '核心大题：等价类划分、边界值分析、因果图与功能图、工具概览',
  },
  {
    id: 'ch11',
    label: '第11章',
    title: '白盒测试',
    subtitle: '逻辑覆盖 · 黑板格式 · 基本路径测试',
    weight: 3,
    icon: 'GitBranch',
    focus: '核心大题：五种逻辑覆盖、黑板标准表格与例题、控制流图与 V(G)',
  },
  {
    id: 'ch12',
    label: '第12章',
    title: '基于缺陷模式的软件测试',
    subtitle: '缺陷原因特征 · 报告原则 · 生命周期',
    weight: 3,
    icon: 'Bug',
    focus: '核心：12.1 缺陷原因/关键因素/特征、严重性与优先级、报告原则',
  },
  {
    id: 'ch13',
    label: '第13章',
    title: '集成测试',
    subtitle: '非增量/增量 · 策略对比 · OO 集成',
    weight: 3,
    icon: 'Layers',
    focus: '重点：自顶向下、自底向上、三明治、高频与核心先行等策略比较',
  },
  {
    id: 'ch14',
    label: '第14章',
    title: '系统测试',
    subtitle: '定义流程 · 12 类方法 · 测试工具',
    weight: 3,
    icon: 'Server',
    focus: '重点：系统测试定义与流程、性能/强度/安全/兼容/恢复等 12 类方法',
  },
  {
    id: 'ch15',
    label: '第15章',
    title: '测试管理',
    subtitle: '组织体系 · 文档撰写 · 调试与自动化',
    weight: 1,
    icon: 'ClipboardList',
    focus: '工程管理：测试计划/规范/报告、调试技巧、测试自动化概览',
  },
  {
    id: 'blackbox',
    label: '黑盒',
    title: '黑盒测试专题',
    subtitle: '解题思路 · 8 道纯享版白底黑字例题',
    weight: 3,
    icon: 'Box',
    focus: '独立专题：先拆解等价类/边界值/因果图思路，再附 8 道标准卷面纯享版例题与解析',
  },
  {
    id: 'whitebox',
    label: '白盒',
    title: '白盒测试专题',
    subtitle: '解题思路 · 6 道纯享版白底黑字例题',
    weight: 3,
    icon: 'GitBranch',
    focus: '独立专题：先讲逻辑覆盖/黑板表格/圈复杂度思路，再附 6 道标准卷面纯享版例题与解析',
  },
  {
    id: 'terms',
    label: '术语',
    title: '必备术语清单',
    subtitle: '教材原文定义 · 原书页码标注',
    weight: 3,
    icon: 'Library',
    focus: '独立专题：逐字摘录教材第 1–15 章核心术语原文定义，可直接用于概念题与论述题',
  },
  {
    id: 'ref',
    label: '速查',
    title: '考前速查',
    subtitle: '全书目录图 · 一页纸 · 概念原则汇编',
    weight: 3,
    icon: 'Bookmark',
    focus: '最后 30 分钟：目录万能框架、核心名词与原则、黑白盒答题模版',
  },
]

export const WEIGHT_TEXT: Record<number, string> = {
  3: '重点',
  2: '重点',
  1: '了解',
}
