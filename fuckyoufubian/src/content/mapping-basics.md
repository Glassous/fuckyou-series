---
id: mapping-basics
moduleId: analytic
title: 映射的相关概念
summary: 复变函数就是两个平面之间的映射。掌握平移、旋转伸缩、反演与分式线性变换，能把「像区域」问题化成几何作图；$f'(z_0)\neq0$ 则保证局部保角。
order: 7
tags:
  - 映射
  - 保角
  - 分式线性变换
keywords:
  - 映射
  - 像
  - 原像
  - 保角
  - 伸缩率
  - 分式线性变换
  - Mobius
  - 反演
  - 保圆性
goals:
  - 区分像、原像、单叶与双射，理解解析映射的开映射性质
  - 熟记五类基本映射及其对区域的作用
  - 用 $f'(z_0)$ 解释伸缩率与旋转角，判断保角性
relatedIds:
  - differentiable-analytic
  - analytic-properties
  - complex-power
---
把 $w=f(z)$ 想成一台机器：$z$ 平面上的图形进去，$w$ 平面上出来一个图形。研究映射就是研究这台机器怎么扭曲、拉伸、旋转平面。考研与期末题常问「区域映成什么」「是否保角」「像的边界是什么曲线」。

## 一、基本术语

- 像：$z$ 取遍集合 $D$ 时 $w=f(z)$ 的全体取值 $f(D)$；原像：满足 $f(z)=w$ 的所有 $z$。
- 单射（单叶）：不同点映成不同点；$D$ 内单叶解析函数满足 $f'(z)\neq0$。
- 双射：既单射又满射，此时存在逆映射，且逆映射也解析（$f'\neq0$）。
- 开映射：非常数解析函数把开集映成开集；这是「解析必开」的重要结论。

::: key 映射观点下的函数
实分析里函数是「数到数」，复分析里函数是「点到点」。所以判断像区域时，最有效的方法不是代数硬算，而是先看边界曲线被映成什么，再用一个内点确定内侧。
:::

## 二、五类基本映射

::: island Table {"head":["映射","几何效果","典型像"],"rows":[["$w=z+a$","平移","图形形状、大小、方向全不变"],["$w=az\\ (a\\neq0)$","旋转 $\\arg a$ + 伸缩 $|a|$ 倍","相似图形"],["$w=\\bar z$","关于实轴反射","上下翻转，方向相反（反保角）"],["$w=1/z$","关于单位圆反演 + 实轴反射","过原点的圆 $\\leftrightarrow$ 直线"],["$w=z^2$","模平方、辐角加倍","角域张角加倍，$\\operatorname{Im}z>0\\mapsto$ 全平面"],["$w=e^z$","水平带域卷成角域，周期 $2\\pi i$","$-\\pi<\\operatorname{Im}z<\\pi\\mapsto$ 去负实轴的平面"]]}
:::

::: island FormulaGrid {"items":[{"label":"平方的极坐标作用","tex":"z=re^{i\\theta}\\ \\longmapsto\\ w=r^2e^{2i\\theta}"},{"label":"指数映射","tex":"z=x+iy\\ \\longmapsto\\ w=e^x(\\cos y+i\\sin y)"},{"label":"反演","tex":"\\frac1z=\\frac{\\bar z}{|z|^2}"},{"label":"儒可夫斯基","tex":"w=z+\\frac1z"}]}
:::

## 三、保角性与伸缩率

若 $f$ 在 $z_0$ 解析且 $f'(z_0)\neq0$，则映射在 $z_0$ 处保角：两条曲线的夹角大小与方向都不变。同时 $|f'(z_0)|$ 是伸缩率，$\arg f'(z_0)$ 是旋转角。

::: island Formula {"tex":"w-w_0\\approx f'(z_0)(z-z_0)","label":"局部线性化：近似为一个旋转 + 伸缩","number":"3.1"}
:::

::: warning $f'(z_0)=0$ 时不保角
例如 $w=z^2$ 在 $z=0$ 处导数为 $0$，正实轴与正虚轴的夹角由 $\dfrac{\pi}{2}$ 变成 $\pi$。导数零点称为临界点，是保角性失效的位置。
:::

## 四、分式线性变换

::: island Formula {"tex":"w=\\frac{az+b}{cz+d},\\qquad ad-bc\\neq0","label":"分式线性变换（Möbius 变换）","number":"4.1"}
:::

- 保圆性：把圆与直线（统称广义圆）仍映成圆或直线。
- 保交比：$(w_1,w_2;w_3,w_4)=(z_1,z_2;z_3,z_4)$，因此三点确定唯一变换。
- 可分解为平移、旋转伸缩、反演三类基本映射的复合。
- $z=-\dfrac dc$ 映为 $\infty$；$z=\infty$ 映为 $\dfrac ac$。
- 单叶且保角，是扩充复平面上最「规矩」的变换。

## 五、例题与详解

::: island Example {"index":1,"title":"平方映射下的角域","problem":"求 $w=z^2$ 将角域 $0<\\arg z<\\dfrac{\\pi}{4}$ 映成的区域。","steps":["写极坐标：$z=re^{i\\theta}$，则 $w=r^2e^{2i\\theta}$。","模：$r>0$ 取遍正数，故 $|w|=r^2>0$，径向不受限。","角：$0<\\theta<\\dfrac{\\pi}{4}\\Rightarrow 0<2\\theta<\\dfrac{\\pi}{2}$。","故像是角域 $0<\\arg w<\\dfrac{\\pi}{2}$（第一象限）。"],"answer":"像是第一象限 $0<\\arg w<\\dfrac{\\pi}{2}$。","note":"一般地 $w=z^n$ 把张角 $\\alpha$ 的角域映成张角 $n\\alpha$ 的角域。"}
:::

::: island Example {"index":2,"title":"反演把圆映成直线","problem":"求 $w=\\dfrac1z$ 将圆周 $|z-1|=1$ 映成的图形。","steps":["由 $w=\\dfrac1z$ 得 $z=\\dfrac1w$，代入圆的方程：$\\left|\\dfrac1w-1\\right|=1$。","两边乘 $|w|$：$|1-w|=|w|$。","平方展开：$(1-w)(1-\\bar w)=w\\bar w$，即 $1-w-\\bar w+w\\bar w=w\\bar w$。","化简得 $w+\\bar w=1$，即 $2\\operatorname{Re}w=1$。"],"answer":"像为直线 $\\operatorname{Re}w=\\dfrac12$（$z=0$ 在圆上，对应 $w=\\infty$，故像为该直线在扩充复平面上的整体）。","note":"过原点的圆映成不过原点的直线；不过原点的圆映成圆。这是反演的核心规律。"}
:::

::: island Example {"index":3,"title":"儒可夫斯基映射的像","problem":"求 $w=z+\\dfrac1z$ 将圆周 $|z|=r\\ (r>0,\\ r\\neq1)$ 映成的图形。","steps":["令 $z=re^{i\\theta}$，则 $\\dfrac1z=\\dfrac1re^{-i\\theta}$。","相加并整理实虚部：$w=\\left(r+\\dfrac1r\\right)\\cos\\theta+i\\left(r-\\dfrac1r\\right)\\sin\\theta$。","记 $a=r+\\dfrac1r$，$b=r-\\dfrac1r$，则 $\\dfrac{(\\operatorname{Re}w)^2}{a^2}+\\dfrac{(\\operatorname{Im}w)^2}{b^2}=1$。","$a>|b|>0$，故为椭圆。"],"answer":"像为椭圆，半轴长分别为 $r+\\dfrac1r$ 与 $\\left|r-\\dfrac1r\\right|$，焦点固定在 $\\pm2$。","note":"当 $r=1$ 时退化：$w=2\\cos\\theta$，像为线段 $[-2,2]$。儒可夫斯基映射是机翼翼型设计中的经典工具。"}
:::

::: island Example {"index":4,"title":"由导数读几何信息","problem":"设 $f$ 在 $z_0$ 解析且 $f'(z_0)=2e^{i\\pi/3}$，说明映射在 $z_0$ 附近的几何效果。","steps":["伸缩率：$|f'(z_0)|=2$，长度被放大 2 倍。","旋转角：$\\arg f'(z_0)=\\dfrac{\\pi}{3}$，图形逆时针旋转 $60^\\circ$。","因为 $f'(z_0)\\neq0$，映射在 $z_0$ 处保角。"],"answer":"局部近似为「旋转 $\\dfrac{\\pi}{3}$ + 放大 2 倍」，且保角。","note":"注意 $\\arg$ 取主值，方向以逆时针为正。"}
:::

### 真题对照：分式映射（第 1、2 题）

::: island Example {"index":5,"title":"真题 24-25 · 第 2 题：过原点的直线","problem":"$w=\\dfrac1z$ 把 $z$ 平面上的直线 $y=x$ 变成 $w$ 平面上的（　）A. $u=-v$　B. $u^4+v^4=2$　C. $u^2+v^2=1$　D. $u=v$","steps":["反解：$z=\\dfrac1w=\\dfrac{u-iv}{u^2+v^2}$，故 $x=\\dfrac{u}{u^2+v^2}$，$y=\\dfrac{-v}{u^2+v^2}$。","代入 $y=x$：$-v=u$，即 $u=-v$。","几何含义：过原点的直线仍映成过原点的直线，方向关于虚轴对称。"],"answer":"A。","note":"严格说原点被挖掉，映像是去掉原点的直线；选择题按整条直线选。"}
:::

::: island Example {"index":6,"title":"真题 23-24 · 第 1 题：圆心在原点的圆","problem":"$w=\\dfrac2z$ 把圆周 $x^2+y^2=2$ 变成（　）A. $u=2$　B. $u^2+v^2=2$　C. $u^2+v^2=\\dfrac12$　D. $u=\\dfrac12$","steps":["反解 $z=\\dfrac2w$，得 $x=\\dfrac{2u}{u^2+v^2}$，$y=\\dfrac{-2v}{u^2+v^2}$。","$x^2+y^2=\\dfrac{4}{u^2+v^2}$。","代入 $x^2+y^2=2$：$u^2+v^2=2$。"],"answer":"B。","note":"口诀：$|z|=r$ 在 $w=\\dfrac cz$ 下变为 $|w|=\\dfrac{|c|}{r}$。本题 $|c|=2,r=\\sqrt2$，半径仍为 $\\sqrt2$。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 1 题：同一口诀","problem":"$w=\\dfrac1z$ 把 $x^2+y^2=2$ 变成（　）A. $u^2+v^2+1=0$　B. $u^2+v^2=2$　C. $u^2+v^2=\\dfrac12$　D. $u^2+v^2+v=0$","steps":["由 $|w|=\\dfrac1{|z|}$ 且 $|z|=\\sqrt2$，得 $|w|^2=\\dfrac12$。","即 $u^2+v^2=\\dfrac12$。"],"answer":"C。","note":"A 是矛盾方程，D 是圆心偏移的圆，都是把「半径」与「圆心」弄混的干扰项。"}
:::

## 六、易错点

- 把 $w=1/z$ 说成「关于单位圆对称」——还差一步关于实轴的反射。
- 忽略 $f'(z_0)=0$ 的点仍可能解析，但不保角。
- 求像区域时只算边界、不取内点验证，导致侧别判断反了。
- 分式线性变换忘记检查 $ad-bc\neq0$，退化成常数映射。
