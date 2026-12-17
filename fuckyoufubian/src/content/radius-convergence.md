---
id: radius-convergence
moduleId: series
title: 收敛半径的计算
summary: 比值法与根值法两把工具：系数不成规律（缺项）时只能用根值法或换元。算出 $R$ 后还要写清收敛圆与边界。
order: 11
tags:
  - 幂级数
  - 比值法
  - 根值法
keywords:
  - 收敛半径
  - 收敛圆
  - 比值法
  - 根值法
  - Cauchy-Hadamard
  - 缺项
  - n!
  - R
goals:
  - 根据系数形态选择比值法、根值法或换元法
  - 正确处理 $R=0$、$R=\infty$ 与缺项级数三种情形
  - 由收敛半径反推最近奇点位置
relatedIds:
  - abel-theorem
  - taylor-series
  - laurent-series
  - singularity-types
---
求收敛半径是幂级数题的固定第一步。公式只有两条，但出错率很高：写反比值、漏掉中心、对缺项级数硬套比值法、算完不写收敛域。下面把套路一次讲清。

## 一、比值法

::: island Formula {"tex":"R=\\lim_{n\\to\\infty}\\left|\\frac{a_n}{a_{n+1}}\\right|","label":"比值法（当极限存在时）","number":"1.1"}
:::

等价写法是 $\lim\left|\dfrac{a_{n+1}}{a_n}\right|=\dfrac1R$。注意分子是 $a_n$、分母是 $a_{n+1}$，写反会得到 $1/R$。当极限为 $0$ 时 $R=+\infty$；为 $\infty$ 时 $R=0$。

## 二、根值法（柯西–阿达马）

::: island Formula {"tex":"R=\\frac{1}{\\limsup_{n\\to\\infty}\\sqrt[n]{|a_n|}}","label":"根值法：规定 $1/0=+\\infty$，$1/+\\infty=0$","number":"2.1"}
:::

::: key 什么时候必须用根值法
系数 $a_n$ 有大量为零（缺项），例如 $\sum z^{2n}/4^n$、$\sum z^{n!}$、$\sum (1+(-1)^n)^nz^n$。此时 $a_n$ 与 $a_{n+1}$ 之比可能无意义（出现 $0/0$），比值法直接失效。
:::

## 三、计算流程

::: island Steps {"items":[{"title":"标准化","text":"把级数写成 $\\sum a_n(z-z_0)^n$，确认中心 $z_0$（如 $(z-2i)^n$ 的中心是 $2i$）。"},{"title":"看是否缺项","text":"若 $n$ 的指数跳跃（只有偶数次、只有阶乘次），改用根值法或整体换元。"},{"title":"套公式","text":"算 $\\lim|a_n/a_{n+1}|$ 或 $\\lim\\sqrt[n]{|a_n|}$，化简时把 $n$ 次根分配到各因子。"},{"title":"写收敛圆","text":"得到 $R$ 后写「$|z-z_0|<R$ 内绝对收敛，$>R$ 发散」。"},{"title":"边界另判","text":"把 $|z-z_0|=R$ 上的点代入，用通项、$p$ 级数、Dirichlet 或莱布尼茨判别法讨论。"}]}
:::

::: tip 换元法处理缺项
缺项时令 $w=z^k$：$\sum z^{2n}/4^n=\sum (z^2/4)^n$，对 $w$ 求得 $|w|<4$，代回得 $|z|^2<4$，即 $|z|<2$。比硬算根值更不容易错。
:::

## 四、例题与详解

::: island Example {"index":1,"title":"$R=0$：只在一点收敛","problem":"求 $\\displaystyle\\sum_{n=1}^{\\infty}n!\\,z^n$ 的收敛半径。","steps":["系数 $a_n=n!$。","比值：$\\dfrac{|a_n|}{|a_{n+1}|}=\\dfrac{n!}{(n+1)!}=\\dfrac{1}{n+1}\\to0$。","故 $R=0$。","级数仅在 $z=0$ 处收敛（此时各项除 $n=0$ 外均为 $0$）。"],"answer":"$R=0$，收敛域为单点 $\\{0\\}$，和函数 $1$。","note":"这不是「半径很小的圆」，而是一个点；$n!$ 增长快于任何指数。"}
:::

::: island Example {"index":2,"title":"$R=\\infty$：整函数","problem":"求 $\\displaystyle\\sum_{n=0}^{\\infty}\\frac{z^n}{n!}$ 的收敛半径。","steps":["$a_n=\\dfrac1{n!}$。","比值：$\\dfrac{a_n}{a_{n+1}}=\\dfrac{(n+1)!}{n!}=n+1\\to\\infty$。","故 $R=+\\infty$。"],"answer":"$R=+\\infty$，在全平面收敛，和函数为 $e^z$。","note":"类似地，$\\sin z$、$\\cos z$ 的幂级数半径都是 $\\infty$。"}
:::

::: island Example {"index":3,"title":"带中心与系数幂","problem":"求 $\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(z-2i)^n}{n\\,3^n}$ 的收敛半径与收敛圆。","steps":["中心 $z_0=2i$，系数 $a_n=\\dfrac{1}{n\\,3^n}$。","比值：$\\dfrac{|a_n|}{|a_{n+1}|}=\\dfrac{(n+1)3^{n+1}}{n\\,3^n}=3\\cdot\\dfrac{n+1}{n}\\to3$。","故 $R=3$。","收敛圆为 $|z-2i|<3$，边界 $|z-2i|=3$ 上通项模为 $\\dfrac1n$，不趋于零，处处发散。"],"answer":"$R=3$，收敛域 $|z-2i|<3$（边界发散）。","note":"写「圆心 $0$、半径 $3$」是最常见的错答；中心由 $z-z_0$ 决定。"}
:::

::: island Example {"index":4,"title":"根值法：系数整体带幂","problem":"求 $\\displaystyle\\sum_{n=1}^{\\infty}\\left(\\frac{3n+1}{2n+3}\\right)^{n}z^n$ 的收敛半径。","steps":["$a_n=\\left(\\dfrac{3n+1}{2n+3}\\right)^{n}$，整体是 $n$ 次幂，适合根值法。","$\\sqrt[n]{|a_n|}=\\dfrac{3n+1}{2n+3}\\to\\dfrac32$。","由柯西–阿达马公式 $R=\\dfrac{1}{3/2}=\\dfrac23$。"],"answer":"$R=\\dfrac23$。","note":"这类系数用比值法也能算，但要处理 $\\left(\\dfrac{\\cdot}{\\cdot}\\right)^{n(n+1)}$ 型比值，远不如开 $n$ 次根直接。"}
:::

::: island Example {"index":5,"title":"缺项级数","problem":"求 $\\displaystyle\\sum_{n=0}^{\\infty}\\frac{z^{2n}}{4^n}$ 的收敛半径。","steps":["方法一（换元）：令 $w=\\dfrac{z^2}{4}$，级数为 $\\sum w^n$，收敛当且仅当 $|w|<1$。","由 $\\left|\\dfrac{z^2}{4}\\right|<1$ 得 $|z|^2<4$，即 $|z|<2$。","方法二（根值）：$a_{2n}=4^{-n}$，$a_{2n+1}=0$，$\\limsup\\sqrt[n]{|a_n|}=\\lim\\left(4^{-n}\\right)^{1/(2n)}=\\dfrac12$，故 $R=2$。"],"answer":"$R=2$，收敛圆 $|z|<2$；边界 $|z|=2$ 上通项模为 $1$，发散。","note":"若强行用比值法，会得到 $a_{2n+1}=0$ 造成的 $0$ 或未定义，结论错误。"}
:::

## 五、几何意义：半径等于到最近奇点的距离

若 $f$ 在 $z_0$ 处解析，则 $f$ 在 $z_0$ 的泰勒级数收敛半径等于 $z_0$ 到 $f$ 的最近奇点的距离。例如 $\dfrac{1}{1+z^2}$ 在 $0$ 处展开，奇点在 $\pm i$，故 $R=1$——尽管函数在实轴上处处光滑。

::: key 两个常用结论
$\dfrac{1}{1-z}$ 在 $0$ 处 $R=1$（奇点 $z=1$）；$\dfrac{1}{1+z^2}$ 在 $0$ 处 $R=1$（奇点 $\pm i$）。半径由复平面上的奇点决定，与实轴上的表现无关。
:::

### 真题对照：收敛半径（第 8、10 题与第 4 题）

::: island Example {"index":6,"title":"真题 24-25 · 第 8 题：缺项级数","problem":"求幂级数 $\\displaystyle\\sum_{n=0}^{\\infty}2^nz^{2n}$ 的收敛半径 $R$。","steps":["换元 $\\zeta=z^2$，级数变为 $\\displaystyle\\sum(2\\zeta)^n$，公比 $2\\zeta$。","收敛条件 $|2\\zeta|<1$，即 $|\\zeta|<\\dfrac12$。","回到 $z$：$|z|^2<\\dfrac12$，故 $|z|<\\dfrac{1}{\\sqrt2}=\\dfrac{\\sqrt2}{2}$。"],"answer":"$R=\\dfrac{\\sqrt2}{2}$。","note":"缺项级数不能直接用系数比；若误把 $z^{2n}$ 当 $z^n$，会算出 $R=\\dfrac12$。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 10 题：到最近奇点的距离","problem":"将 $f(z)=\\dfrac{z}{(z+1)(z+2)}$ 在 $z_0=2$ 处展开成泰勒级数，求收敛半径 $R$。","steps":["奇点 $z=-1$ 与 $z=-2$。","到展开中心的距离：$|2-(-1)|=3$，$|2-(-2)|=4$。","$R$ 等于到最近奇点的距离，故 $R=3$。"],"answer":"$R=3$。","note":"不必真的展开；若要展开式，先拆部分分式 $\\dfrac{2}{z+2}-\\dfrac{1}{z+1}$，再按 $(z-2)$ 的幂整理。"}
:::

::: island Example {"index":8,"title":"真题 21-22 · 第 4 题：收敛点推绝对收敛","problem":"$\\displaystyle\\sum_{n=0}^{\\infty}c_n(z-i)^n$ 在 $z=-2i$ 处收敛，则该级数在 $z=2+3i$ 点（　）A. 条件收敛　B. 发散　C. 绝对收敛　D. 不能确定","steps":["中心 $i$，$-2i$ 到中心的距离为 $3$，故 $R\\ge3$。","$2+3i$ 到中心：$|2+3i-i|=|2+2i|=2\\sqrt2\\approx2.83$。","$2\\sqrt2<3\\le R$，该点在收敛圆内，绝对收敛。"],"answer":"C。","note":"关键是 $2\\sqrt2<3$ 的比较；若把 $|2+2i|$ 算成 $4$，就会误判为发散。"}
:::

### 真题对照：在指定点作泰勒展开（第 13 题）

::: island Example {"index":9,"title":"真题 24-25 · 第 13 题：分母为 $2+z$","problem":"将 $f(z)=\\dfrac{1}{2+z}$ 在 $z_0=3$ 处展开成泰勒级数。","steps":["令 $w=z-3$，则 $2+z=5\\left(1+\\dfrac w5\\right)$。","$f=\\dfrac15\\displaystyle\\sum_{n=0}^{\\infty}\\left(-\\dfrac w5\\right)^n=\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{(z-3)^n}{5^{n+1}}$。","收敛半径：奇点 $z=-2$ 到 $3$ 的距离为 $5$。"],"answer":"$\\displaystyle\\sum_{n=0}^{\\infty}(-1)^n\\frac{(z-3)^n}{5^{n+1}}$，$|z-3|<5$。","note":"「$1+w$」型系数正负交替，与「$1-w$」型不同；先定符号型再写通项。"}
:::

::: island Example {"index":10,"title":"真题 23-24 · 第 13 题：分母为 $5-z$","problem":"将 $f(z)=\\dfrac{1}{5-z}$ 在 $z_0=3$ 处展开成泰勒级数。","steps":["令 $w=z-3$，则 $5-z=2\\left(1-\\dfrac w2\\right)$。","$f=\\dfrac12\\displaystyle\\sum_{n=0}^{\\infty}\\left(\\dfrac w2\\right)^n=\\sum_{n=0}^{\\infty}\\dfrac{(z-3)^n}{2^{n+1}}$。","收敛半径：$z=5$ 到 $3$ 的距离为 $2$。"],"answer":"$\\displaystyle\\sum_{n=0}^{\\infty}\\frac{(z-3)^n}{2^{n+1}}$，$|z-3|<2$。","note":"与上一题只差分母符号，展开式一个交替、一个全正。"}
:::

::: island Example {"index":11,"title":"真题 21-22 · 第 13 题：中心在 $1$","problem":"将 $f(z)=\\dfrac{1}{2-z}$ 在 $z_0=1$ 处展开成泰勒级数，并指出收敛半径。","steps":["令 $w=z-1$，则 $2-z=1-w$。","$f=\\dfrac{1}{1-w}=\\displaystyle\\sum_{n=0}^{\\infty}(z-1)^n$。","收敛半径：奇点 $z=2$ 到 $1$ 的距离为 $1$。"],"answer":"$\\displaystyle\\sum_{n=0}^{\\infty}(z-1)^n$，$R=1$。","note":"这是最朴素的几何级数，中心换成 $0$ 就是 $\\sum z^n$，收敛半径同为 $1$。"}
:::

## 六、易错点

- 比值公式写反，得到 $1/R$。
- 漏掉中心：把 $\sum(z-2i)^n/3^n$ 的收敛域写成 $|z|<3$。
- 对缺项级数硬套比值法。
- $R=0$ 与 $R=\infty$ 的结论写反。
- 算完 $R$ 不写收敛圆、不讨论边界。
