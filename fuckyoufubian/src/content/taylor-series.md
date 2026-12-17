---
id: taylor-series
moduleId: series
title: 泰勒级数
summary: 在解析点附近，函数一定能写成幂级数，系数被各阶导数唯一确定。考试不用算高阶导数：把函数凑成已知展开的母函数，再逐项求导、积分或相乘即可。
order: 12
tags:
  - 泰勒定理
  - 麦克劳林展开
  - 唯一性
keywords:
  - 泰勒
  - Taylor
  - 麦克劳林
  - Maclaurin
  - 展开
  - 系数唯一
  - 几何级数
  - 逐项积分
  - 收敛半径
goals:
  - 写出泰勒定理的条件与系数公式，说明展开为什么唯一
  - 默写 $e^z$、$\sin z$、$\cos z$、$\dfrac{1}{1\pm z}$、$\ln(1+z)$ 五个常用展开
  - 用部分分式 + 几何级数 / 逐项求导 / 逐项积分三种手段完成展开
  - 由「到最近奇点的距离」写出展开式成立范围
relatedIds:
  - radius-convergence
  - laurent-series
  - cauchy-derivative
---
上一章把幂级数当成独立对象研究：给定系数，问它在哪里收敛。这一章反过来：给定一个解析函数，问它能不能写成幂级数、系数是什么。泰勒定理的回答是「能，而且系数没得选」。

## 一、泰勒定理

::: island Formula {"tex":"f(z)=\\sum_{n=0}^{\\infty}\\frac{f^{(n)}(z_0)}{n!}(z-z_0)^n,\\qquad |z-z_0|<R","label":"泰勒展开（$z_0=0$ 时称为麦克劳林展开）","number":"1.1"}
:::

若 $f$ 在圆盘 $|z-z_0|<R$ 内解析，则上式在圆盘内成立，且在任意闭子圆 $|z-z_0|\le\rho<R$ 上一致收敛。系数由柯西高阶导数公式给出：$c_n=\dfrac{f^{(n)}(z_0)}{n!}=\dfrac{1}{2\pi i}\oint_{C}\dfrac{f(\zeta)}{(\zeta-z_0)^{n+1}}\,d\zeta$，所以理论上不必真的求导就能读系数。

::: key 唯一性才是解题的支柱
幂级数展开若存在则唯一。这意味着：不管你用部分分式、逐项求导还是待定系数，只要在某个圆盘内得到的幂级数等于 $f$，它就是泰勒级数，不需要回头核对 $\dfrac{f^{(n)}(z_0)}{n!}$。考研题几乎不给「用定义展开」的机会，原因就在这里。
:::

## 二、必须背下来的展开

::: island FormulaGrid {"items":[{"label":"$e^z$","tex":"e^z=\\sum_{n=0}^{\\infty}\\frac{z^n}{n!},\\quad |z|<\\infty"},{"label":"$\\sin z$","tex":"\\sin z=\\sum_{n=0}^{\\infty}\\frac{(-1)^n z^{2n+1}}{(2n+1)!},\\quad |z|<\\infty"},{"label":"$\\cos z$","tex":"\\cos z=\\sum_{n=0}^{\\infty}\\frac{(-1)^n z^{2n}}{(2n)!},\\quad |z|<\\infty"},{"label":"$\\dfrac{1}{1-z}$","tex":"\\frac{1}{1-z}=\\sum_{n=0}^{\\infty}z^n,\\quad |z|<1"},{"label":"$\\dfrac{1}{1+z}$","tex":"\\frac{1}{1+z}=\\sum_{n=0}^{\\infty}(-1)^nz^n,\\quad |z|<1"},{"label":"$\\ln(1+z)$","tex":"\\ln(1+z)=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}z^n,\\quad |z|<1"}]}
:::

::: tip 符号只有两种来源
$\dfrac{1}{1-w}=\sum w^n$ 全正；$\dfrac{1}{1+w}=\sum(-1)^nw^n$ 交替。所有符号错误都来自「分母是 $1+w$ 却用了 $1-w$ 的模板」。写答案前先念一遍分母符号。
:::

## 三、展开的固定流程

::: island Steps {"items":[{"title":"换中心","text":"确认展开中心 $z_0$，立刻令 $w=z-z_0$，之后所有运算都用 $w$，最后再换回 $z-z_0$。"},{"title":"找母函数","text":"有理函数先部分分式成 $\\dfrac{A}{z-a}$，再凑成 $1\\pm\\dfrac{w}{\\cdot}$；三角与指数函数直接用已知展开代入、相乘。"},{"title":"变形运算","text":"在收敛圆内可以做逐项求导、逐项积分、相乘与复合。求和型级数常靠求导或积分把分母上的 $n$ 消掉或造出来。"},{"title":"写收敛域","text":"半径等于 $z_0$ 到最近奇点的距离；把「$|z-z_0|<R$」写进答案，这一步单独占分。"}]}
:::

::: warning 直接法在考场上基本不可行
按 $\dfrac{f^{(n)}(z_0)}{n!}$ 硬算，只有 $e^z$、$\dfrac{1}{1\pm z}$ 这类能写出通项；$\ln(1+z)$、$\arctan z$ 的高阶导数通项都写不出来。凡是题目没有特意要求「用定义」，一律走间接法。
:::

## 四、例题与详解

::: island Example {"index":1,"title":"部分分式 + 几何级数","problem":"将 $f(z)=\\dfrac{1}{z^2+3z+2}$ 在 $z_0=0$ 处展开成泰勒级数，并写出收敛半径。","steps":["因式分解：$z^2+3z+2=(z+1)(z+2)$，奇点为 $z=-1$ 与 $z=-2$。","部分分式：$\\dfrac{1}{(z+1)(z+2)}=\\dfrac{1}{z+1}-\\dfrac{1}{z+2}$。","$\\dfrac{1}{z+1}=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^nz^n$（$|z|<1$）；$\\dfrac{1}{z+2}=\\dfrac12\\cdot\\dfrac{1}{1+z/2}=\\dfrac12\\displaystyle\\sum_{n=0}^{\\infty}\\left(-\\dfrac z2\\right)^n$（$|z|<2$）。","两式相减并合并同类项：$f=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^n\\left(1-\\dfrac{1}{2^{n+1}}\\right)z^n$。","收敛半径取两者公共部分：$R=\\min\\{1,2\\}=1$。"],"answer":"$f(z)=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^n\\left(1-\\frac{1}{2^{n+1}}\\right)z^n$，$|z|<1$。","note":"两个分式的公比不同（$|w|=|z|$ 与 $|w|=|z|/2$），必须取更小的收敛范围，不能各写各的。"}
:::

::: island Example {"index":2,"title":"逐项求导造出 $n$ 因子","problem":"求 $f(z)=\\dfrac{1}{(1-z)^2}$ 在 $z_0=0$ 处的泰勒展开。","steps":["从几何级数出发：$\\displaystyle\\sum_{n=0}^{\\infty}z^n=\\dfrac{1}{1-z}$，$|z|<1$。","两边逐项求导：$\\displaystyle\\sum_{n=1}^{\\infty}nz^{n-1}=\\dfrac{1}{(1-z)^2}$。","把指标改成 $n\\to n+1$，让幂次回到 $z^n$：$\\dfrac{1}{(1-z)^2}=\\displaystyle\\sum_{n=0}^{\\infty}(n+1)z^n$。"],"answer":"$f(z)=\\displaystyle\\sum_{n=0}^{\\infty}(n+1)z^n$，$|z|<1$。","note":"求导会改变幂次，交卷前一定把通项整理成 $(z-z_0)^n$ 的形状；同理 $\\dfrac{1}{(1+z)^2}=\\sum(-1)^n(n+1)z^n$。"}
:::

::: island Example {"index":3,"title":"逐项积分处理对数","problem":"求 $f(z)=\\ln(1+z)$ 在 $z_0=0$ 处的泰勒展开（取 $\\ln1=0$ 的分支）。","steps":["先求导：$f'(z)=\\dfrac{1}{1+z}=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^nz^n$，$|z|<1$。","逐项积分：$f(z)=C+\\displaystyle\\sum_{n=0}^{\\infty}\\dfrac{(-1)^n}{n+1}z^{n+1}$。","用初值定常数：$f(0)=\\ln1=0$，故 $C=0$。","改指标写成从 $n=1$ 起：$f(z)=\\displaystyle\\sum_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{n}z^n$。"],"answer":"$\\ln(1+z)=\\displaystyle\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n}z^n$，$|z|<1$。","note":"积分后漏定常数项是最常见的失分点；另一个分支 $\\ln(1+z)+2k\\pi i$ 只差常数，系数不变。"}
:::

::: island Example {"index":4,"title":"中心不在原点的完整写法","problem":"将 $f(z)=\\dfrac{1}{z^2-1}$ 在 $z_0=2$ 处展开成泰勒级数，并求收敛半径。","steps":["奇点 $z=\\pm1$，到 $2$ 的距离为 $1$ 与 $3$，故 $R=\\min\\{1,3\\}=1$。","令 $w=z-2$，则 $z^2-1=(z-1)(z+1)=(1+w)(3+w)$。","部分分式：$\\dfrac{1}{z^2-1}=\\dfrac12\\left(\\dfrac{1}{z-1}-\\dfrac{1}{z+1}\\right)$。","$\\dfrac{1}{z-1}=\\dfrac{1}{1+w}=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^nw^n$；$\\dfrac{1}{z+1}=\\dfrac{1}{3+w}=\\dfrac13\\displaystyle\\sum_{n=0}^{\\infty}\\left(-\\dfrac w3\\right)^n$。","合并：$f=\\dfrac12\\displaystyle\\sum_{n=0}^{\\infty}(-1)^n\\left(1-\\dfrac{1}{3^{n+1}}\\right)(z-2)^n$。"],"answer":"$f(z)=\\dfrac12\\displaystyle\\sum_{n=0}^{\\infty}(-1)^n\\left(1-\\frac{1}{3^{n+1}}\\right)(z-2)^n$，$|z-2|<1$。","note":"$z=-1$ 处的奇点距离只有 $1$，把收敛范围写成 $|z-2|<3$ 就错了——半径永远取最近的那个奇点。"}
:::

### 真题对照：三年第 13 题都是同一件事

| 年份 | 题号 | 函数与中心 | 关键一步 |
| --- | --- | --- | --- |
| 24-25 | 13 | $\dfrac{1}{2+z}$，$z_0=3$ | 凑 $5\left(1+\dfrac w5\right)$，系数交替 |
| 23-24 | 13 | $\dfrac{1}{5-z}$，$z_0=3$ | 凑 $2\left(1-\dfrac w2\right)$，系数全正 |
| 21-22 | 10 / 13 | $\dfrac{z}{(z+1)(z+2)}$，$z_0=2$ | 先部分分式，半径取 $\min\{3,4\}=3$ |

::: island Example {"index":5,"title":"真题 24-25 · 第 13 题：格式齐全的答卷","problem":"将 $f(z)=\\dfrac{1}{2+z}$ 在 $z_0=3$ 处展开成泰勒级数，并指出成立范围。","steps":["令 $w=z-3$，则 $2+z=5+w=5\\left(1+\\dfrac w5\\right)$。","$f=\\dfrac15\\cdot\\dfrac{1}{1+w/5}=\\dfrac15\\displaystyle\\sum_{n=0}^{\\infty}\\left(-\\dfrac w5\\right)^n$。","收敛半径等于奇点 $z=-2$ 到中心 $3$ 的距离：$R=5$，故 $|z-3|<5$。","把通项整理成 $(z-3)^n$ 的形式：$\\dfrac{(-1)^n}{5^{n+1}}(z-3)^n$。"],"answer":"$f(z)=\\displaystyle\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{5^{n+1}}(z-3)^n$，$|z-3|<5$。","note":"这三步对应判卷的三处给分点：分母首项化为 $1$、$1+w$ 型带 $(-1)^n$、写出收敛范围。"}
:::

## 五、易错点

::: warning 四个高频失分点
① 分母是 $1+w$ 却用全正模板；② 忘记把常数因子提出来（$\dfrac{1}{2+z}\neq\sum(-z)^n$）；③ 逐项积分后不定常数项；④ 收敛半径照抄上一小问，中心变了不重算。
:::

- 展开式必须写成 $(z-z_0)^n$ 的幂次；写成 $z^n$ 而中心不是 $0$ 时，答案无效。
- 在 $|z-z_0|>R$ 的区域不能再用正幂，那里属于洛朗展开的范围。
- 复合函数（如 $e^{z-1}$、$\sin(z-2)$）要先换元再代入，不能直接把原展开里的 $z$ 换掉一半。
