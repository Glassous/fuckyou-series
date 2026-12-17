---
id: exam-fill
moduleId: exam
title: 填空题 · 三年对照
summary: 填空题只考「一步到位」的计算：辐角主值、复对数、收敛半径、零点阶数、留数。三年十五空，没有一空需要超过三行。
order: 22
tags:
  - 真题
  - 填空题
  - 速算
  - 易错符号
keywords:
  - 填空题
  - 辐角主值
  - 复对数
  - 收敛半径
  - 零点阶数
  - 留数
  - CR 方程
goals:
  - 把辐角主值稳定落在 $(-\pi,\pi]$，不因象限写错
  - 处理 $(-1)^i$、$\ln(-2)$ 这类多值表达式并给出主值
  - 由条件收敛点反推收敛半径，由解析性反定参数
relatedIds:
  - argument-principal
  - complex-power
  - radius-convergence
  - residue-computation
  - exam-choice
---
填空题共 5 空，24-25 与 23-24 每空 4 分、21-22 每空 3 分。题目短，容错更低：符号、象限、主值区间任何一处偏差都直接归零。

| 年份 | 题号 | 考点 | 答案 |
| --- | --- | --- | --- |
| 24-25 | 6 | 幂次化简后求辐角主值 | $\dfrac{3\pi}{4}$ |
| 24-25 | 7 | 复指数方程取虚部 | $-\dfrac{\pi}{4}+2k\pi$ |
| 24-25 | 8 | 缺项幂级数的收敛半径 | $\dfrac{\sqrt2}{2}$ |
| 24-25 | 9 | 零点阶数 | $k=3$ |
| 24-25 | 10 | 三阶极点留数 | $\dfrac12$ |
| 23-24 | 6 | 辐角主值 | $\dfrac{\pi}{3}$ |
| 23-24 | 7 | 复幂 $(-1)^i$ | $e^{-\pi}$（主值） |
| 23-24 | 8 | 条件收敛点定半径 | $R=2$ |
| 23-24 | 9 | 由调和性定参数 | $k=3$ |
| 23-24 | 10 | 二阶极点留数 | $-1$ |
| 21-22 | 6 | 纯虚数的辐角主值 | $\dfrac{\pi}{2}$ |
| 21-22 | 7 | 复对数 $\ln(-2)$ | $\ln2+i\pi$（主值） |
| 21-22 | 8 | 二阶极点围道积分 | $0$ |
| 21-22 | 9 | 调和性定参数 | $k=1$ |
| 21-22 | 10 | 泰勒级数收敛半径 | $R=3$ |

## 一、辐角主值

本册统一取 $\arg z\in(-\pi,\pi]$。步骤固定：先化成 $a+bi$ 的最简形式，再定象限，最后写角。负实轴上的点主值是 $\pi$，不是 $-\pi$。

::: island Example {"index":1,"title":"24-25 第 6 题","problem":"设 $z=i^{50}+i^{49}$，求其辐角主值。","steps":["按周期 $4$ 降幂：$i^{50}=i^{4\\times12+2}=i^2=-1$。","$i^{49}=i^{4\\times12+1}=i$。","故 $z=-1+i$，位于第二象限。","模 $\\sqrt2$，$\\arg z=\\pi-\\dfrac{\\pi}{4}=\\dfrac{3\\pi}{4}$。"],"answer":"$\\dfrac{3\\pi}{4}$。","note":"写成 $-\\dfrac{5\\pi}{4}$ 或 $\\dfrac{11\\pi}{4}$ 都不合主值区间；第二象限的角必须落在 $\\left(\\dfrac{\\pi}{2},\\pi\\right)$。"}
:::

::: island Example {"index":2,"title":"23-24 第 6 题","problem":"求复数 $z=1+\\sqrt3 i$ 的辐角主值。","steps":["第一象限，$\\tan\\theta=\\dfrac{\\sqrt3}{1}=\\sqrt3$。","$\\theta=\\dfrac{\\pi}{3}$，在 $\\left(0,\\dfrac{\\pi}{2}\\right)$ 内，已是主值。"],"answer":"$\\dfrac{\\pi}{3}$。","note":"常见错误是写成 $60^\\circ$ 与弧度混用；题目未标单位时一律写弧度。"}
:::

::: island Example {"index":3,"title":"21-22 第 6 题","problem":"求复数 $z=5i$ 的辐角主值。","steps":["$z$ 在正虚轴上，$\\operatorname{Re}z=0$，$\\operatorname{Im}z=5>0$。","正虚轴对应 $\\theta=\\dfrac{\\pi}{2}$。"],"answer":"$\\dfrac{\\pi}{2}$。","note":"若写成 $\\arctan\\dfrac50$ 会得到未定义；纯虚数直接看轴。"}
:::

## 二、复对数与复幂

::: island Formula {"tex":"\\ln z=\\ln|z|+i\\arg z+2k\\pi i\\ (k\\in\\mathbb Z),\\qquad (-1)^i=e^{i\\ln(-1)}","label":"复对数多值；复幂按 $w^z=e^{z\\ln w}$ 定义","number":"2.1"}
:::

::: island Example {"index":4,"title":"24-25 第 7 题","problem":"设 $e^z=1-i$，求 $\\operatorname{Im}z$。","steps":["把右端写成指数形式：$1-i=\\sqrt2\\,e^{-i\\pi/4}$。","取对数：$z=\\ln\\sqrt2+i\\left(-\\dfrac{\\pi}{4}+2k\\pi\\right)$，$k\\in\\mathbb Z$。","故 $\\operatorname{Im}z=-\\dfrac{\\pi}{4}+2k\\pi$。"],"answer":"$-\\dfrac{\\pi}{4}+2k\\pi$，主值 $-\\dfrac{\\pi}{4}$。","note":"右端在第四象限，辐角是 $-\\pi/4$ 而非 $7\\pi/4$；若题目只要主值，写 $-\\dfrac{\\pi}{4}$ 即可。"}
:::

::: island Example {"index":5,"title":"23-24 第 7 题","problem":"计算 $(-1)^i$。","steps":["按定义：$(-1)^i=e^{i\\ln(-1)}$。","$\\ln(-1)=\\ln1+i(\\pi+2k\\pi)=i(2k+1)\\pi$。","代入：$e^{i\\cdot i(2k+1)\\pi}=e^{-(2k+1)\\pi}$，全部为实数。","主值取 $k=0$：$e^{-\\pi}$。"],"answer":"$e^{-(2k+1)\\pi}$（$k\\in\\mathbb Z$），主值 $e^{-\\pi}$。","note":"$(-1)^i$ 是多值的，且每个值都是正实数，这一点常被误答成复数。"}
:::

## 三、收敛半径与收敛圆周

::: island Table {"head":["题目给的条件","能推出什么","半径"],"rows":[["在 $z=z_1$ 绝对收敛","$|z_1-z_0|<R$","$R>|z_1-z_0|$"],["在 $z=z_1$ 条件收敛","$|z_1-z_0|=R$","$R=|z_1-z_0|$"],["在 $z=z_1$ 发散","$|z_1-z_0|\\ge R$","$R\\le|z_1-z_0|$"],["$\\sum a_n(z-z_0)^n$，$\\lim\\left|\\dfrac{a_n}{a_{n+1}}\\right|$ 存在","比值法","等于该极限"]]}
:::

::: island Example {"index":6,"title":"24-25 第 8 题","problem":"求幂级数 $\\displaystyle\\sum_{n=0}^{\\infty}2^nz^{2n}$ 的收敛半径 $R$。","steps":["这是缺项级数，不能直接用 $\\dfrac{a_n}{a_{n+1}}$，先换元：令 $\\zeta=z^2$。","级数变成 $\\displaystyle\\sum_{n=0}^{\\infty}(2\\zeta)^n$，公比 $2\\zeta$。","收敛条件：$|2\\zeta|<1$，即 $|\\zeta|<\\dfrac12$，也就是 $|z|^2<\\dfrac12$。","故 $|z|<\\dfrac{1}{\\sqrt2}=\\dfrac{\\sqrt2}{2}$。"],"answer":"$R=\\dfrac{\\sqrt2}{2}$。","note":"若误用系数比法，把 $z^{2n}$ 当成 $z^n$，会算出 $R=\\dfrac12$，正好差一个开方。"}
:::

::: island Example {"index":7,"title":"23-24 第 8 题","problem":"幂级数 $\\displaystyle\\sum_{n=0}^{\\infty}c_nz^n$ 在 $z=2$ 处条件收敛，求收敛半径 $R$。","steps":["条件收敛点必在收敛圆周上：$|2-0|=R$。","反证补充：若 $R>2$，$z=2$ 应绝对收敛，矛盾；若 $R<2$，$z=2$ 应发散，也矛盾。","故 $R=2$。"],"answer":"$R=2$。","note":"关键在「条件」二字：只给「收敛」只能得 $R\\ge2$，加上「不绝对」才能锁定 $R=2$。"}
:::

::: island Example {"index":8,"title":"21-22 第 10 题","problem":"将 $f(z)=\\dfrac{z}{(z+1)(z+2)}$ 在 $z_0=2$ 处展开成泰勒级数，求收敛半径 $R$。","steps":["奇点：$z=-1$ 与 $z=-2$。","计算到展开中心的距离：$|2-(-1)|=3$，$|2-(-2)|=4$。","泰勒级数的收敛半径等于到最近奇点的距离：$R=\\min\\{3,4\\}=3$。"],"answer":"$R=3$。","note":"不必真的展开。若题目还要展开式，再拆部分分式 $\\dfrac{z}{(z+1)(z+2)}=\\dfrac{2}{z+2}-\\dfrac{1}{z+1}$ 后各自按 $(z-2)$ 的幂整理。"}
:::

## 四、零点阶数与留数

::: island Example {"index":9,"title":"24-25 第 9 题","problem":"$z=0$ 是 $z-\\sin z$ 的 $k$ 级零点，求 $k$。","steps":["展开：$\\sin z=z-\\dfrac{z^3}{6}+\\dfrac{z^5}{120}-\\cdots$。","相减：$z-\\sin z=\\dfrac{z^3}{6}-\\dfrac{z^5}{120}+\\cdots$。","最低次幂为 $z^3$，系数 $\\dfrac16\\neq0$，故为三阶零点。"],"answer":"$k=3$。","note":"也可以逐阶求导：$f(0)=0$，$f'(0)=1-\\cos0=0$，$f''(0)=\\sin0=0$，$f'''(0)=\\cos0=1\\neq0$，同样是 3 阶。"}
:::

::: island Example {"index":10,"title":"24-25 第 10 题","problem":"求 $\\operatorname{Res}\\left[\\dfrac{e^z}{z^3},0\\right]$。","steps":["展开：$\\dfrac{e^z}{z^3}=\\dfrac{1}{z^3}+\\dfrac{1}{z^2}+\\dfrac{1}{2!z}+\\dfrac{1}{3!}+\\cdots$。","读出 $\\dfrac1z$ 的系数：$\\dfrac12$。","也可用三阶极点公式：$\\dfrac{1}{2!}\\lim_{z\\to0}\\dfrac{d^2}{dz^2}e^z=\\dfrac12$。"],"answer":"$\\dfrac12$。","note":"千万别写成 $e^0=1$：那是 $\\operatorname{Res}\\left[\\dfrac{e^z}{z},0\\right]$ 的答案，阶数不同，系数差一个阶乘。"}
:::

::: island Example {"index":11,"title":"23-24 第 10 题","problem":"求 $\\operatorname{Res}\\left[\\dfrac{1}{z^2(z-1)},0\\right]$。","steps":["方法一（展开）：$\\dfrac{1}{z^2(z-1)}=-\\dfrac{1}{z^2}\\cdot\\dfrac{1}{1-z}=-\\dfrac{1}{z^2}(1+z+z^2+\\cdots)$。","得 $-\\dfrac{1}{z^2}-\\dfrac1z-1-\\cdots$，留数为 $-1$。","方法二（二阶极点公式）：$\\dfrac{1}{1!}\\dfrac{d}{dz}\\left[\\dfrac{1}{z-1}\\right]\\Big|_{z=0}=-\\dfrac{1}{(z-1)^2}\\Big|_{0}=-1$。"],"answer":"$-1$。","note":"本题最易错的是符号：$\\dfrac{1}{z-1}=-\\dfrac{1}{1-z}$ 提出负号后，展开式三项全为负。"}
:::

::: island Example {"index":12,"title":"21-22 第 8 题","problem":"计算 $\\displaystyle\\oint_{|z|=2}\\dfrac{1}{z^2}dz$（正向）。","steps":["$z=0$ 是二阶极点，且 $n=2\\ge2$。","由基本积分公式 $\\displaystyle\\oint\\dfrac{dz}{z^n}=0\\ (n\\ne1)$。"],"answer":"$0$。","note":"与 $\\displaystyle\\oint\\dfrac{dz}{z}=2\\pi i$ 严格区分。若题目问 $\\displaystyle\\oint\\dfrac{1}{z^2+1}dz$，则要算两个留数。"}
:::

## 五、由解析性定参数

这类题的固定思路：解析 ⇒ 实部调和 ⇒ $\Delta u=0$，一个方程定一个参数。比逐项写 CR 方程快得多。

::: island Example {"index":13,"title":"23-24 第 9 题","problem":"设 $f(z)=u+iv$ 解析，$u=\\dfrac{kxy^2-x^3}{4}$，求 $k$。","steps":["$u_{xx}=-\\dfrac{3x}{2}$，$u_{yy}=\\dfrac{kx}{2}$。","令 $u_{xx}+u_{yy}=0$：$\\dfrac{(k-3)x}{2}=0$，对一切 $x$ 成立。","得 $k=3$。"],"answer":"$k=3$。","note":"原卷写作「$4du=kxy^2-x^3$」，其中 $du$ 为 $u$ 之误：若真是微分式，量纲不对且方程无解。本题答案 $k=3$ 对应 $u=-\\dfrac{\\operatorname{Re}z^3}{4}$，可回代验证。"}
:::

::: island Example {"index":14,"title":"21-22 第 9 题","problem":"设 $f(z)=u+iv$ 解析，且 $u=x^2-ky^2$，求 $k$。","steps":["$u_{xx}=2$，$u_{yy}=-2k$。","$\\Delta u=2-2k=0$ ⇒ $k=1$。","验证：$k=1$ 时 $u=x^2-y^2$，对应 $f=z^2$，确实解析。"],"answer":"$k=1$。","note":"若 $k\\neq1$，$u$ 不调和，也就不可能存在与之配对的 $v$。"}
:::

## 六、填空题通用策略与变式训练

::: island Steps {"items":[{"title":"先判类型","text":"辐角题先化最简复数；对数题先写指数形式；半径题先找奇点或条件收敛点；留数题先定阶数。"},{"title":"只写必要步骤","text":"填空题不写过程，但草稿上必须留一行关键式子（如展开的最低负幂），便于 10 秒复核。"},{"title":"单位与区间","text":"辐角写弧度、落在 $(-\\pi,\\pi]$；多值结果写 $+2k\\pi$，问主值就只留 $k=0$。"},{"title":"符号复核","text":"留数符号用「展开第一项正负」核对；半径不会为负，也不会大于到最近奇点的距离。"}]}
:::

::: island Example {"index":15,"title":"变式 1：幂次化简","problem":"求 $(1+i)^{10}$ 的辐角主值。","steps":["$1+i=\\sqrt2\\,e^{i\\pi/4}$，故 $(1+i)^{10}=(\\sqrt2)^{10}e^{i10\\pi/4}=32e^{i5\\pi/2}$。","归约：$e^{i5\\pi/2}=e^{i(2\\pi+\\pi/2)}=e^{i\\pi/2}$，即 $32i$。","主值 $\\dfrac{\\pi}{2}$。"],"answer":"$\\dfrac{\\pi}{2}$，且 $(1+i)^{10}=32i$。","note":"先把角归约到 $(-\\pi,\\pi]$ 再报答案，直接写 $\\dfrac{5\\pi}{2}$ 会失分。"}
:::

::: island Example {"index":16,"title":"变式 2：三阶极点留数","problem":"求 $\\operatorname{Res}\\left[\\dfrac{1}{z^3(z-2)},0\\right]$。","steps":["展开：$-\\dfrac{1}{2z^3}\\cdot\\dfrac{1}{1-z/2}=-\\dfrac{1}{2z^3}\\left(1+\\dfrac z2+\\dfrac{z^2}{4}+\\cdots\\right)$。","得 $-\\dfrac{1}{2z^3}-\\dfrac{1}{4z^2}-\\dfrac{1}{8z}-\\cdots$。","留数为 $-\\dfrac18$；用公式核对：$\\dfrac{1}{2!}\\dfrac{d^2}{dz^2}\\dfrac{1}{z-2}\\Big|_0=\\dfrac{1}{(z-2)^3}\\Big|_0=-\\dfrac18$。"],"answer":"$-\\dfrac18$。","note":"与 23-24 第 10 题同型，只是阶数从 2 升到 3，系数多一个 $\\dfrac1{2!}$ 与一次求导。"}
:::

## 七、易错点

- 辐角主值不归约，写出 $\dfrac{7\pi}{4}$、$-\dfrac{5\pi}{4}$ 这类区间外的值。
- $e^z=1-i$ 求 $\operatorname{Im}z$ 时忘记 $+2k\pi$，或把角算成 $\dfrac{7\pi}{4}$。
- 缺项幂级数直接用系数比，忘记先换元 $\zeta=z^2$。
- 条件收敛点定半径时忽略「条件」二字，只写 $R\ge2$。
- $\operatorname{Res}\left[\dfrac{e^z}{z^3},0\right]$ 答成 $1$，把阶数当成了 1。
- 由 $u$ 定参数时直接套 CR 方程，算量比 $\Delta u=0$ 大一倍且更易出错。
