export interface ChapterMeta {
  id: string
  label: string
  title: string
  icon: string
  /** 重要度：3=核心/超重要，2=重点，1=了解 */
  weight: 1 | 2 | 3
  pages: string
  focus: string
}

export const WEIGHT_TEXT: Record<number, string> = {
  3: '核心',
  2: '重点',
  1: '了解',
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'sprint',
    label: '冲刺',
    title: '考前突击 · 录音划重点',
    icon: 'Flame',
    weight: 3,
    pages: '全书押题',
    focus: '4简答×15 + 2大题×20 = 100分（含 docx 简答×6 口径说明）；倒数第二题优缺点+原理图；压轴 Java 设计模式',
  },
  {
    id: 'patterns-code',
    label: '代码',
    title: 'Java 设计模式代码专题',
    icon: 'Code2',
    weight: 3,
    pages: '压轴 20 分',
    focus: '严格仿书 UML 图 + com.niufish.pattern 规范 + 全部含 Client 客户端类；工厂方法与抽象工厂附 3–4 工厂变体',
  },
  {
    id: 'ch01',
    label: '第 1 章',
    title: '软件体系结构概论',
    icon: 'Layers',
    weight: 2,
    pages: 'P1–25',
    focus: '软件复用意义（5点 P7–8）、需求阶段作用（P19）、部署与后开发作用（P22）、研究意义（9条 P23–24）',
  },
  {
    id: 'ch02',
    label: '第 2 章',
    title: '软件体系结构建模',
    icon: 'Boxes',
    weight: 2,
    pages: 'P26–50',
    focus: '4+1 视图模型（P27–28 逻辑视图/场景视图）、形式化描述、生命周期、ADL 建模语言',
  },
  {
    id: 'ch03',
    label: '第 3 章',
    title: '软件体系结构风格',
    icon: 'Network',
    weight: 3,
    pages: 'P51–78',
    focus: '管道/过滤器（5优4缺 P52）、分层（P55）、B/S（3优5缺 P67）、C/S 与查改/内外有别（P77–78）',
  },
  {
    id: 'ch04',
    label: '第 4 章',
    title: '特定领域的软件体系结构',
    icon: 'Component',
    weight: 2,
    pages: 'P79–103',
    focus: 'DSSA 定义与 4 个特征、领域 3 个基本特征（P80–81）、参与者（P88）、建立与开发',
  },
  {
    id: 'ch05',
    label: '第 5 章',
    title: 'Web 服务体系结构',
    icon: 'Globe',
    weight: 2,
    pages: 'P104–129',
    focus: '图 5-1 三角模型（角色位置不可写错 P107–108）、3操作5步骤、动态/静态绑定、SOA/ESB',
  },
  {
    id: 'ch06',
    label: '第 6 章',
    title: '软件演化技术',
    icon: 'GitBranch',
    weight: 1,
    pages: 'P130–155',
    focus: '了解即可（录音明确本次不考）：静态/动态演化与可演化软件设计',
  },
  {
    id: 'ch07',
    label: '第 7 章',
    title: '软件产品线',
    icon: 'Workflow',
    weight: 2,
    pages: 'P156–180',
    focus: '双生命周期模型（图 7-1 P173–174）、成功创建产品线须注意的 4 个问题（P176）',
  },
  {
    id: 'ch08',
    label: '第 8 章',
    title: '设计模式理论精讲',
    icon: 'Puzzle',
    weight: 3,
    pages: 'P181–217',
    focus: '设计原则（P190–193）、创建型/结构型/行为型分类与对比；配套代码见独立「代码专题」',
  },
  {
    id: 'ch09',
    label: '第 9 章',
    title: '软件体系结构评估',
    icon: 'ClipboardCheck',
    weight: 1,
    pages: 'P218–238',
    focus: '了解即可（录音明确本次不考）：SAAM、ATAM 与评估矩阵',
  },
  {
    id: 'ch10',
    label: '第 10 章',
    title: '云计算',
    icon: 'Cloud',
    weight: 1,
    pages: 'P239–268',
    focus: '了解即可（录音明确本次不考）：云计算概念、体系结构与核心技术',
  },
  {
    id: 'ref',
    label: '附录',
    title: '速查表 · 全书页码映射',
    icon: 'BookOpen',
    weight: 2,
    pages: 'P1–274',
    focus: '教材页码 1..268 ↔ 章节 ↔ 录音考点完整对照表 + 考前一页纸速背卡',
  },
]
