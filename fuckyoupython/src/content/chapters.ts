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
    title: '速成与复习导览',
    subtitle: '考情分析 · 3 小时速成路线 · 资料地图',
    weight: 3,
    icon: 'Compass',
    focus: '先看这里：往年题长什么样、哪些分最好拿、时间怎么分',
  },
  {
    id: 'ch01',
    label: '第1章',
    title: '基础语法与输入输出',
    subtitle: '变量 · 数值类型 · 运算符 · input / print / 格式化',
    weight: 3,
    icon: 'Code',
    focus: '单选前几题 + 编程题读入与输出格式，必须零失误',
  },
  {
    id: 'ch02',
    label: '第2章',
    title: '内置函数与推导式',
    subtitle: 'range · sorted · enumerate · map / filter / zip · 推导式与生成器',
    weight: 3,
    icon: 'Braces',
    focus: '单选题重灾区：看懂输出结果，区分列表/字典/集合/生成器',
  },
  {
    id: 'ch03',
    label: '第3章',
    title: '序列结构：列表、元组、字典、集合',
    subtitle: '索引切片 · 列表方法 · 字典 get · 集合运算 · 浅拷贝深拷贝',
    weight: 3,
    icon: 'List',
    focus: '题量最大：列表操作、字典统计、集合去重年年出现',
  },
  {
    id: 'ch04',
    label: '第4章',
    title: '程序控制结构',
    subtitle: 'if / while / for · break / continue · 循环 else · 高频程序题',
    weight: 3,
    icon: 'Repeat',
    focus: '编程题主战场：循环枚举、累加、分段计费、水仙花数、素数',
  },
  {
    id: 'ch05',
    label: '第5章',
    title: '函数与递归',
    subtitle: '参数类型 · 作用域 · lambda · 递归 · yield 生成器',
    weight: 2,
    icon: 'SquareFunction',
    focus: '默认参数、global、lambda 与递归执行结果，简答式单选常客',
  },
  {
    id: 'ch06',
    label: '第6章',
    title: '常用库与字符串',
    subtitle: 'math · random · os · copy · time · 字符串方法与格式化',
    weight: 2,
    icon: 'Library',
    focus: '方法名辨析 + 格式化占位符；随机种子题要会手算',
  },
  {
    id: 'ch07',
    label: '第7章',
    title: '文件操作',
    subtitle: 'open 模式 · read / readline / readlines · seek · with · os 路径',
    weight: 2,
    icon: 'FolderOpen',
    focus: 'PTA 判断题 + 单选题集中区：r / w / a / + 模式区别',
  },
  {
    id: 'ch08',
    label: '第8章',
    title: 'NumPy 数组计算',
    subtitle: 'ndarray · 创建与变形 · 索引切片 · axis 统计 · 随机数 · 文件读写',
    weight: 3,
    icon: 'Grid3x3',
    focus: '往年题单选占 5 题：np.max / size / a*2 / axis / mean / reshape',
  },
  {
    id: 'ch09',
    label: '第9章',
    title: 'Matplotlib 数据可视化',
    subtitle: 'plot · scatter · hist · bar / barh · pie · subplot · 中文显示',
    weight: 2,
    icon: 'ChartColumn',
    focus: '记住每种图的函数名与核心参数，单选通常 2~3 题',
  },
  {
    id: 'ch10',
    label: '第10章',
    title: 'Pandas 数据分析',
    subtitle: 'Series / DataFrame · loc / iloc · 读写 CSV / Excel · 排序',
    weight: 3,
    icon: 'Table2',
    focus: 'read_excel / read_csv / to_csv / loc 与 iloc 必考',
  },
  {
    id: 'exam',
    label: '真题',
    title: '往年题与 PTA 题库',
    subtitle: '25 道往年单选逐题解析 · 5 道往年编程 · PTA 高频题精讲',
    weight: 3,
    icon: 'FileCheck',
    focus: '原题就是最好的模拟卷：先做一遍，再逐题看解析',
  },
  {
    id: 'ref',
    label: '速查',
    title: '考前速查',
    subtitle: '方法总表 · 易错点清单 · 考前 30 分钟一页纸',
    weight: 3,
    icon: 'Bookmark',
    focus: '进考场前只看这里：函数名、易错点、答题模板',
  },
]

export const WEIGHT_TEXT: Record<number, string> = {
  3: '核心',
  2: '重要',
  1: '了解',
}
