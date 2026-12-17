export interface ModuleMeta {
  id: string
  numeral: string
  name: string
  en: string
  glyph: string
  intro: string
}

/**
 * 模块不靠色相区分：序号与数学符号承担识别，
 * 颜色只保留给「当前位置 / 已读 / 易错」这类有语义的状态。
 */
export const modules: ModuleMeta[] = [
  {
    id: 'basics',
    numeral: 'Ⅰ',
    name: '复数基础',
    en: 'Complex Numbers',
    glyph: 'z',
    intro: '从几何表示到极限，重建复数的运算直觉。',
  },
  {
    id: 'analytic',
    numeral: 'Ⅱ',
    name: '解析函数',
    en: 'Analytic Functions',
    glyph: 'f',
    intro: '可导、解析与映射，复分析的骨架。',
  },
  {
    id: 'integral',
    numeral: 'Ⅲ',
    name: '复积分',
    en: 'Complex Integration',
    glyph: '∮',
    intro: '柯西定理与高阶导数公式，把积分变成代数。',
  },
  {
    id: 'series',
    numeral: 'Ⅳ',
    name: '级数',
    en: 'Series',
    glyph: '∑',
    intro: '收敛半径、泰勒与洛朗展开，同一个函数的多种写法。',
  },
  {
    id: 'residue',
    numeral: 'Ⅴ',
    name: '留数理论',
    en: 'Residue Theory',
    glyph: 'Res',
    intro: '奇点分类与留数计算，绕开积分的捷径。',
  },
  {
    id: 'transform',
    numeral: 'Ⅵ',
    name: '积分变换',
    en: 'Integral Transforms',
    glyph: 'ℱ',
    intro: '傅里叶与拉普拉斯变换，把微分方程变成代数方程。',
  },
  {
    id: 'exam',
    numeral: 'Ⅶ',
    name: '真题',
    en: 'Past Papers',
    glyph: '卷',
    intro: '三年试卷按题型横排，同一类题放在一起看套路。',
  },
  {
    id: 'appendix',
    numeral: 'Ⅷ',
    name: '附录',
    en: 'Appendix',
    glyph: '附',
    intro: '公式速查、考前清单与考点频次，考前一小时用。',
  },
]

export const moduleMap = new Map(modules.map((m) => [m.id, m]))

export function getModule(id: string): ModuleMeta {
  return moduleMap.get(id) ?? modules[0]
}
