---
id: exam-calc
moduleId: exam
title: 计算题 · 三年对照
summary: 三年各 7 道计算题，题型逐题对应：可导性、路径积分、泰勒、洛朗、留数围道、傅里叶、拉普拉斯。同一位置放三年原题，套路一眼可见。
order: 23
tags:
  - 真题
  - 计算题
  - 留数
  - 级数展开
  - 积分变换
keywords:
  - 计算题
  - 可导与解析
  - 路径积分
  - 泰勒展开
  - 洛朗展开
  - 留数
  - 傅里叶变换
  - 拉普拉斯变换
goals:
  - 用 CR 方程判定可导点与解析区域，并说清两者的区别
  - 按「到最近奇点的距离」写出泰勒展开与收敛半径
  - 用洛朗展开判奇点类型，用留数或无穷远留数算围道积分
  - 完成傅里叶正逆变换与拉普拉斯解初值问题的标准流程
relatedIds:
  - differentiable-analytic
  - cauchy-theorem
  - laurent-series
  - residue-computation
  - fourier-transform
  - laplace-application
---
计算与解答题每题 8–9 分，是整张卷子的主体。三年题目在第 11–17 题的位置上一一对应，把同类题放在一起做，比按年份刷三遍更省时间。下面每节先给三年的题干对照，再逐题写完整过程。

| 题号 | 考点 | 三年是否同型 |
| --- | --- | --- |
| 11 | 可导与解析的判定 | 同型，只换函数 |
| 12 | 沿曲线的复积分 | 同型，解析函数用原函数 |
| 13 | 在指定点作泰勒展开 | 同型，只换分母 |
| 14 | 洛朗展开与奇点类型 | 同型，换函数 |
| 15 | 留数计算围道积分 | 同型，极点阶数不同 |
| 16 | 傅里叶变换或逆变换 | 同型，换信号 |
| 17 | 拉普拉斯解初值问题 | 同型，阶数与右端不同 |

## 一、可导与解析的判定（第 11 题）

三步走：写出 $u,v$，求四个偏导，解 CR 方程。CR 成立的点的集合若是曲线，则只在曲线上可导、处处不解析；只有在一个开区域里成立，才谈得上解析。

::: island Formula {"tex":"u_x=v_y,\\qquad u_y=-v_x","label":"柯西-黎曼方程：可导的必要条件（偏导连续时也充分）","number":"1.1"}
:::

| 年份 | 函数 | 结论 |
| --- | --- | --- |
| 24-25 | $f=2z+\bar z$ | 处处不可导，处处不解析 |
| 23-24 | $f=x^2+iy^2$ | 仅在 $y=x$ 上可导，处处不解析 |
| 21-22 | $f=x^2+iy$ | 仅在 $x=\dfrac12$ 上可导，处处不解析 |

::: island Example {"index":1,"title":"24-25 第 11 题","problem":"函数 $f(z)=2z+\\bar z$ 在何处可导，何处解析？","steps":["展开：$f=2(x+iy)+(x-iy)=3x+iy$，故 $u=3x$，$v=y$。","求偏导：$u_x=3$，$u_y=0$，$v_x=0$，$v_y=1$。","CR 方程要求 $3=1$，矛盾，无解。","偏导处处连续但 CR 处处不成立，故处处不可导；可导点集为空，自然处处不解析。"],"answer":"处处不可导，处处不解析。","note":"含 $\\bar z$ 的一次式几乎都不可导：$\\bar z$ 本身不满足 CR，它的系数会把 $u_x$ 与 $v_y$ 拉成不等。"}
:::

::: island Example {"index":2,"title":"23-24 第 11 题","problem":"函数 $f(z)=x^2+iy^2$ 在何处可导，何处解析？","steps":["$u=x^2$，$v=y^2$；$u_x=2x$，$u_y=0$，$v_x=0$，$v_y=2y$。","CR：$2x=2y$ 且 $0=0$，即 $y=x$。","四个偏导处处连续，故在直线 $y=x$ 上可导。","直线上任一点都没有一个含于直线内的邻域，故处处不解析。"],"answer":"在直线 $y=x$ 上可导，处处不解析。","note":"「可导但不解析」不矛盾：解析要求在一点的某个邻域内处处可导，单点或一条线上的可导不够。"}
:::

::: island Example {"index":3,"title":"21-22 第 11 题","problem":"函数 $f(z)=x^2+iy$ 在何处可导，何处解析？","steps":["$u=x^2$，$v=y$；$u_x=2x$，$u_y=0$，$v_x=0$，$v_y=1$。","CR：$2x=1$ 且 $0=0$，即 $x=\\dfrac12$。","故在直线 $x=\\dfrac12$ 上可导。","该直线上无解析点，故处处不解析。"],"answer":"在直线 $x=\\dfrac12$ 上可导，处处不解析。","note":"与 23-24 那题只差虚部的次数：$iy^2$ 把 CR 变成斜线，$iy$ 则给出竖线。"}
:::

## 二、沿曲线的复积分（第 12 题）

先看被积函数是否解析。解析就用原函数，只代端点；不解析才参数化。三年的第 12 题被积函数都解析，所以都是「找原函数、代端点」。

::: island Table {"head":["年份","积分与路径","结果"],"rows":[["24-25","$\\displaystyle\\int_C(z-1)dz$，$C$：$|z|=1$ 上半部分逆时针","$2$"],["23-24","$\\displaystyle\\int_Ce^zdz$，$C$：$0\\to1+i$ 的直线段","$e^{1+i}-1$"],["21-22","$\\displaystyle\\int_Cz\\,dz$，$C$：$0\\to2+i$ 的直线段","$\\dfrac32+2i$"]]}
:::

::: island Example {"index":4,"title":"24-25 第 12 题","problem":"计算 $\\displaystyle\\int_C(z-1)dz$，其中 $C$ 为 $|z|=1$ 的上半部分、逆时针方向。","steps":["被积函数 $z-1$ 是整函数，有原函数 $F(z)=\\dfrac{z^2}{2}-z$。","$C$ 的起点 $z=1$，终点 $z=-1$（逆时针沿上半圆）。","$\\displaystyle\\int_C=F(-1)-F(1)=\\left(\\dfrac12+1\\right)-\\left(\\dfrac12-1\\right)=2$。","参数化核对：$z=e^{i\\theta}$，$\\theta:0\\to\\pi$，得 $\\displaystyle\\int_0^{\\pi}(e^{i\\theta}-1)ie^{i\\theta}d\\theta=2$。"],"answer":"$2$。","note":"终点别弄反：逆时针从 $z=1$ 经 $i$ 走到 $z=-1$，若写成 $F(1)-F(-1)$ 会得到 $-2$。"}
:::

::: island Example {"index":5,"title":"23-24 第 12 题","problem":"计算 $\\displaystyle\\int_Ce^zdz$，其中 $C$ 为从原点到 $1+i$ 的直线段。","steps":["$e^z$ 是整函数，原函数为 $e^z$。","积分与路径无关，只与端点有关：$\\displaystyle\\int_C=e^{1+i}-e^0=e^{1+i}-1$。","若坚持参数化：$z=(1+i)t$，$t:0\\to1$，$dz=(1+i)dt$，得 $\\displaystyle\\int_0^1e^{(1+i)t}(1+i)dt=e^{1+i}-1$。"],"answer":"$e^{1+i}-1$，也可写成 $e(\\cos1+i\\sin1)-1$。","note":"答案不必展开成实虚部；若题目要求，再用 $e^{1+i}=e\\cos1+ie\\sin1$。"}
:::

::: island Example {"index":6,"title":"21-22 第 12 题","problem":"计算 $\\displaystyle\\int_Cz\\,dz$，其中 $C$ 为从原点到 $2+i$ 的直线段。","steps":["$z$ 解析，原函数 $\\dfrac{z^2}{2}$。","代入端点：$\\dfrac{(2+i)^2}{2}-0=\\dfrac{4+4i-1}{2}=\\dfrac32+2i$。"],"answer":"$\\dfrac32+2i$。","note":"与路径无关，所以走折线 $0\\to2\\to2+i$ 结果相同：$\\displaystyle\\int_0^2x\\,dx+\\int_0^1(2+iy)i\\,dy=2+2i-\\dfrac12=\\dfrac32+2i$。"}
:::

## 三、泰勒展开（第 13 题）

模板只有一个：把分母写成 $a\left[1-\dfrac{z-z_0}{a}\right]$ 的形状，套几何级数 $\dfrac{1}{1-w}=\sum w^n$。收敛半径顺手由「到最近奇点的距离」得出。

::: island Formula {"tex":"\\frac{1}{a-w}=\\frac1a\\cdot\\frac{1}{1-\\frac wa}=\\sum_{n=0}^{\\infty}\\frac{w^n}{a^{n+1}}\\quad(|w|<|a|)","label":"把分母凑成 $1-w$，符号自动处理","number":"3.1"}
:::

| 年份 | 函数与中心 | 展开式 | 收敛半径 |
| --- | --- | --- | --- |
| 24-25 | $\dfrac{1}{2+z}$，$z_0=3$ | $\displaystyle\sum_{n=0}^{\infty}(-1)^n\frac{(z-3)^n}{5^{n+1}}$ | $5$ |
| 23-24 | $\dfrac{1}{5-z}$，$z_0=3$ | $\displaystyle\sum_{n=0}^{\infty}\frac{(z-3)^n}{2^{n+1}}$ | $2$ |
| 21-22 | $\dfrac{1}{2-z}$，$z_0=1$ | $\displaystyle\sum_{n=0}^{\infty}(z-1)^n$ | $1$ |

::: island Example {"index":7,"title":"24-25 第 13 题","problem":"将 $f(z)=\\dfrac{1}{2+z}$ 在 $z_0=3$ 处展开成泰勒级数。","steps":["令 $w=z-3$，则 $2+z=5+w=5\\left(1+\\dfrac w5\\right)$。","$f=\\dfrac15\\cdot\\dfrac{1}{1+\\frac w5}=\\dfrac15\\displaystyle\\sum_{n=0}^{\\infty}\\left(-\\dfrac w5\\right)^n$。","整理：$f=\\displaystyle\\sum_{n=0}^{\\infty}(-1)^n\\dfrac{(z-3)^n}{5^{n+1}}$。","收敛条件 $\\left|\\dfrac{z-3}{5}\\right|<1$，即 $|z-3|<5$；这与奇点 $z=-2$ 到 $3$ 的距离 $5$ 一致。"],"answer":"$\\displaystyle\\sum_{n=0}^{\\infty}(-1)^n\\frac{(z-3)^n}{5^{n+1}}$，$|z-3|<5$。","note":"分母是 $2+z$ 不是 $2-z$，所以是「$1+w$」型，系数带 $(-1)^n$。写展开式前先确定符号型，能避免整题系数错号。"}
:::

::: island Example {"index":8,"title":"23-24 第 13 题","problem":"将 $f(z)=\\dfrac{1}{5-z}$ 在 $z_0=3$ 处展开成泰勒级数。","steps":["令 $w=z-3$，则 $5-z=2-w=2\\left(1-\\dfrac w2\\right)$。","$f=\\dfrac12\\displaystyle\\sum_{n=0}^{\\infty}\\left(\\dfrac w2\\right)^n=\\sum_{n=0}^{\\infty}\\dfrac{(z-3)^n}{2^{n+1}}$。","收敛半径：奇点 $z=5$ 到 $3$ 的距离为 $2$。"],"answer":"$\\displaystyle\\sum_{n=0}^{\\infty}\\frac{(z-3)^n}{2^{n+1}}$，$|z-3|<2$。","note":"与上一题对照：$5-z$ 是「$1-w$」型，系数全正；$2+z$ 是「$1+w$」型，系数正负交替。"}
:::

::: island Example {"index":9,"title":"21-22 第 13 题","problem":"将 $f(z)=\\dfrac{1}{2-z}$ 在 $z_0=1$ 处展开成泰勒级数，并指出收敛半径。","steps":["令 $w=z-1$，则 $2-z=1-w$。","$f=\\dfrac{1}{1-w}=\\displaystyle\\sum_{n=0}^{\\infty}(z-1)^n$。","收敛半径：奇点 $z=2$ 到 $1$ 的距离为 $1$，故 $|z-1|<1$。"],"answer":"$\\displaystyle\\sum_{n=0}^{\\infty}(z-1)^n$，$R=1$。","note":"这是最朴素的几何级数；若中心换成 $z_0=0$ 就得到 $\\sum z^n$，同样是 $|z|<1$。"}
:::

## 四、洛朗展开与奇点类型（第 14 题）

在 $0<|z|<+\infty$ 内展开，就是把已知展开（$\sin$、$\cos$、$e^{1/z}$）代进去整理，然后看负幂项：有限项是极点，项数决定阶数；无限项是本性奇点。留数永远是 $\dfrac1z$ 的系数。

| 年份 | 函数 | 主部分 | 奇点类型 |
| --- | --- | --- | --- |
| 24-25 | $\dfrac{1-\cos z}{z^5}$ | $\dfrac{1}{2z^3}-\dfrac{1}{24z}$ | 三级极点 |
| 23-24 | $z^2\sin\dfrac1z$ | $\cdots+\dfrac{1}{120z^3}-\dfrac{1}{6z}$ | 本性奇点 |
| 21-22 | $z^2e^{1/z}$ | $\dfrac{1}{6z}+\dfrac{1}{24z^2}+\cdots$ | 本性奇点 |

::: island Example {"index":10,"title":"24-25 第 14 题","problem":"将 $f(z)=\\dfrac{1-\\cos z}{z^5}$ 在 $0<|z|<+\\infty$ 内展开成洛朗级数，并判断 $z=0$ 处的奇点类型。","steps":["$\\cos z=1-\\dfrac{z^2}{2!}+\\dfrac{z^4}{4!}-\\dfrac{z^6}{6!}+\\cdots$，故 $1-\\cos z=\\dfrac{z^2}{2}-\\dfrac{z^4}{24}+\\dfrac{z^6}{720}-\\cdots$。","逐项除以 $z^5$：$f=\\dfrac{1}{2z^3}-\\dfrac{1}{24z}+\\dfrac{z}{720}-\\cdots$。","主部分只有 $z^{-3}$ 与 $z^{-1}$ 两项，最高负幂为 $-3$。"],"answer":"$f=\\dfrac{1}{2z^3}-\\dfrac{1}{24z}+\\dfrac{z}{720}-\\cdots$，$0<|z|<\\infty$；$z=0$ 是三级极点，留数 $-\\dfrac{1}{24}$。","note":"主部分「缺项」不影响阶数：$z^{-2}$ 系数为 $0$ 仍然算三级极点，因为阶数由最高负幂决定。"}
:::

::: island Example {"index":11,"title":"23-24 第 14 题","problem":"将 $f(z)=z^2\\sin\\dfrac1z$ 在 $0<|z|<+\\infty$ 内展开成洛朗级数，并判断奇点类型。","steps":["$\\sin\\dfrac1z=\\dfrac1z-\\dfrac{1}{3!z^3}+\\dfrac{1}{5!z^5}-\\cdots$。","乘 $z^2$：$f=z-\\dfrac{1}{6z}+\\dfrac{1}{120z^3}-\\dfrac{1}{5040z^5}+\\cdots$。","负幂项有无穷多项，故 $z=0$ 为本性奇点。","留数为 $\\dfrac1z$ 的系数，即 $-\\dfrac16$。"],"answer":"$f=\\displaystyle\\sum_{k=0}^{\\infty}\\dfrac{(-1)^k}{(2k+1)!}z^{1-2k}$，本性奇点，留数 $-\\dfrac16$。","note":"不要把 $\\sin(1/z)$ 的展开与 $z^2$ 相乘后仍按 $z^{-1},z^{-3}$ 的次序写；乘 $z^2$ 相当于把每一项的幂次整体加 2。"}
:::

::: island Example {"index":12,"title":"21-22 第 14 题","problem":"将 $f(z)=z^2e^{1/z}$ 在 $0<|z|<+\\infty$ 内展开成洛朗级数，并判断奇点类型。","steps":["$e^{1/z}=1+\\dfrac1z+\\dfrac{1}{2!z^2}+\\dfrac{1}{3!z^3}+\\cdots$。","乘 $z^2$：$f=z^2+z+\\dfrac12+\\dfrac{1}{6z}+\\dfrac{1}{24z^2}+\\cdots$。","负幂项无限多 ⇒ 本性奇点。","留数 $=\\dfrac16$。"],"answer":"$f=z^2+z+\\dfrac12+\\dfrac{1}{6z}+\\dfrac{1}{24z^2}+\\cdots$，本性奇点，留数 $\\dfrac16$。","note":"本性奇点不能用极点公式求留数，只能读展开系数。这里若套三阶极点公式会得到完全错误的数。"}
:::

## 五、留数计算围道积分（第 15 题）

先标出圈内奇点与阶数，再决定直接算还是借「留数之和为零」。当圈内极点阶数很高、而圈外只剩一个一阶极点时，反过来算圈外那个，往往一步解决。

::: island Formula {"tex":"\\oint_Cf(z)\\,dz=2\\pi i\\sum_{z_k\\in C}\\operatorname{Res}(f,z_k),\\qquad \\sum_{\\text{全部奇点（含}\\infty)}\\operatorname{Res}=0","label":"留数定理与「留数和为零」：两条路都通向同一个答案","number":"5.1"}
:::

| 年份 | 被积函数 | 圈内奇点 | 结果 |
| --- | --- | --- | --- |
| 24-25 | $\dfrac{z^6}{(z-1)^3(z-2)^4}$ | $1$（三级）、$2$（四级） | $2\pi i$ |
| 23-24 | $\dfrac{1}{(z-1)^3(z-2)^2(z-4)}$ | $1$（三级）、$2$（二级） | $-\dfrac{\pi i}{54}$ |
| 21-22 | $\dfrac{1}{(z-2i)^8(z-1)^5(z-4)}$ | $2i$（八级）、$1$（五级） | $-\dfrac{2\pi i}{243(4-2i)^8}$ |

::: island Example {"index":13,"title":"24-25 第 15 题","problem":"计算 $\\displaystyle\\oint_C\\dfrac{z^6}{(z-1)^3(z-2)^4}dz$，$C:|z|=3$ 取正向。","steps":["圈内奇点：$z=1$（三级）、$z=2$（四级）。直接算要两次高阶求导，先试无穷远。","$z\\to\\infty$ 时 $f\\sim\\dfrac{z^6}{z^7}=\\dfrac1z$，故 $\\operatorname{Res}(f,\\infty)=-1$。","由「全部留数之和为零」：$\\operatorname{Res}(1)+\\operatorname{Res}(2)=1$。","直接核对：$\\operatorname{Res}(1)=\\dfrac1{2!}\\dfrac{d^2}{dz^2}\\dfrac{z^6}{(z-2)^4}\\Big|_{1}=49$，$\\operatorname{Res}(2)=\\dfrac1{3!}\\dfrac{d^3}{dz^3}\\dfrac{z^6}{(z-1)^3}\\Big|_{2}=-48$。","积分为 $2\\pi i(49-48)=2\\pi i$。"],"answer":"$2\\pi i$。","note":"这是本题最省时的路线：用 $\\infty$ 处留数把「两个高阶留数」压成一个数。若硬算，$49$ 与 $-48$ 中任一符号错，答案都会差很远，所以务必用两条路互相核对。"}
:::

::: island Example {"index":14,"title":"23-24 第 15 题","problem":"计算 $\\displaystyle\\oint_C\\dfrac{1}{(z-1)^3(z-2)^2(z-4)}dz$，$C:|z|=3$ 取正向。","steps":["圈内奇点：$1$（三级）、$2$（二级）；$z=4$ 在圈外。","分母 $6$ 次、分子 $0$ 次，$z\\to\\infty$ 时 $f\\sim\\dfrac{1}{z^6}$，故 $\\operatorname{Res}(f,\\infty)=0$。","于是三个有限奇点的留数和为零：$\\operatorname{Res}(1)+\\operatorname{Res}(2)+\\operatorname{Res}(4)=0$。","圈外的 $z=4$ 是一阶极点：$\\operatorname{Res}(4)=\\dfrac{1}{(4-1)^3(4-2)^2}=\\dfrac{1}{108}$。","故 $\\operatorname{Res}(1)+\\operatorname{Res}(2)=-\\dfrac{1}{108}$，积分为 $-\\dfrac{2\\pi i}{108}=-\\dfrac{\\pi i}{54}$。","核对：$\\operatorname{Res}(1)=-\\dfrac{34}{27}$，$\\operatorname{Res}(2)=\\dfrac54$，相加确为 $-\\dfrac{1}{108}$。"],"answer":"$-\\dfrac{\\pi i}{54}$。","note":"常见错误是看到「留数和为零」就直接写积分为 $0$：那只在所有奇点都在圈内时成立。本题圈外还有 $z=4$，必须把它的留数减掉。"}
:::

::: island Example {"index":15,"title":"21-22 第 15 题","problem":"计算 $\\displaystyle\\oint_C\\dfrac{1}{(z-2i)^8(z-1)^5(z-4)}dz$，$C:|z|=3$ 取正向。","steps":["圈内奇点：$2i$（$|2i|=2<3$，八级）、$1$（五级）；$z=4$ 在圈外。","分母 $8+5+1=14$ 次，$z\\to\\infty$ 时 $f\\sim\\dfrac{1}{z^{14}}$，$\\operatorname{Res}(f,\\infty)=0$。","全部有限留数之和为零，故 $\\operatorname{Res}(1)+\\operatorname{Res}(2i)=-\\operatorname{Res}(4)$。","圈外的 $z=4$ 是一阶极点：$\\operatorname{Res}(4)=\\dfrac{1}{(4-2i)^8(4-1)^5}=\\dfrac{1}{243(4-2i)^8}$。","所求积分为 $2\\pi i\\left[-\\operatorname{Res}(4)\\right]=-\\dfrac{2\\pi i}{243(4-2i)^8}$。"],"answer":"$-\\dfrac{2\\pi i}{243(4-2i)^8}$（约 $-1.6\\times10^{-7}i$）。","note":"八级与五级极点都在圈内，硬算几乎不可能，命题意图就是让你只算圈外那个一阶留数。注意答案不为零：若把曲线改成 $|z|=5$，三个奇点全在圈内，积分才是 $0$。把圈从 $3$ 放大到 $5$ 时会扫过 $z=4$，积分正好跳变 $2\\pi i\\operatorname{Res}(4)$。"}
:::

## 六、傅里叶变换（第 16 题）

三年的第 16 题都在 $\delta$ 函数上打转。统一约定下 $\mathcal F[1]=2\pi\delta(\omega)$、$\mathcal F[\delta(t)]=1$、$\mathcal F[e^{i\omega_0t}]=2\pi\delta(\omega-\omega_0)$，逆变换前面带 $\dfrac1{2\pi}$。

| 年份 | 题目 | 结果 |
| --- | --- | --- |
| 24-25 | $F(\omega)=\delta(\omega-1)$，求逆变换 | $\dfrac{1}{2\pi}e^{it}$ |
| 23-24 | $f(t)=\delta(t)+e^{it}$，求变换 | $1+2\pi\delta(\omega-1)$ |
| 21-22 | $f(t)=3+2\pi\delta(t)$，求变换 | $2\pi+6\pi\delta(\omega)$ |

::: island Example {"index":16,"title":"24-25 第 16 题","problem":"求 $F(\\omega)=\\delta(\\omega-1)$ 的傅里叶逆变换。","steps":["$f(t)=\\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\infty}^{+\\infty}\\delta(\\omega-1)e^{i\\omega t}d\\omega$。","用筛选性质：$\\delta(\\omega-1)$ 把 $e^{i\\omega t}$ 在 $\\omega=1$ 取值，得 $e^{it}$。","乘上系数：$f(t)=\\dfrac{1}{2\\pi}e^{it}$。"],"answer":"$f(t)=\\dfrac{1}{2\\pi}e^{it}$。","note":"逆变换的系数不能漏。校验：$\\mathcal F\\left[\\dfrac{1}{2\\pi}e^{it}\\right]=\\dfrac{1}{2\\pi}\\cdot2\\pi\\delta(\\omega-1)=\\delta(\\omega-1)$。"}
:::

::: island Example {"index":17,"title":"23-24 第 16 题","problem":"求 $f(t)=\\delta(t)+e^{it}$ 的傅里叶变换。","steps":["线性拆分：$\\mathcal F[\\delta(t)]=1$。","$\\mathcal F[e^{it}]=2\\pi\\delta(\\omega-1)$。","相加：$F(\\omega)=1+2\\pi\\delta(\\omega-1)$。"],"answer":"$F(\\omega)=1+2\\pi\\delta(\\omega-1)$。","note":"$e^{it}$ 是 $\\omega_0=1$ 的单频信号，冲激落在 $\\omega=1$，不是 $\\omega=-1$。"}
:::

::: island Example {"index":18,"title":"21-22 第 16 题","problem":"求 $f(t)=3+2\\pi\\delta(t)$ 的傅里叶变换。","steps":["$\\mathcal F[3]=3\\cdot2\\pi\\delta(\\omega)=6\\pi\\delta(\\omega)$。","$\\mathcal F[2\\pi\\delta(t)]=2\\pi\\cdot1=2\\pi$。","相加：$F(\\omega)=2\\pi+6\\pi\\delta(\\omega)$。"],"answer":"$F(\\omega)=2\\pi+6\\pi\\delta(\\omega)$。","note":"两项次序无关，但常数项必须写成 $2\\pi$ 而非 $1$：$\\delta(t)$ 的变换是 $1$，乘系数 $2\\pi$ 后是 $2\\pi$。"}
:::

## 七、拉普拉斯变换解初值问题（第 17 题）

零初值时流程最短：$P(s)Y=\mathcal L[\text{右端}]$，解出 $Y$ 后部分分式反演。三年的特征根分别是 $\pm1$、三重 $-1$、$\pm1$，右端分别是指数。

| 年份 | 方程与初值 | 解 |
| --- | --- | --- |
| 24-25 | $y''-y=e^{4t}$，$y(0)=y'(0)=0$ | $\dfrac{e^{4t}}{15}-\dfrac{e^{t}}{6}+\dfrac{e^{-t}}{10}$ |
| 23-24 | $y'''+3y''+3y'+y=6e^{-t}$，零初值 | $t^3e^{-t}$ |
| 21-22 | $y''-y=e^{3t}$，零初值 | $\dfrac{e^{3t}}{8}-\dfrac{e^{t}}{4}+\dfrac{e^{-t}}{8}$ |

::: island Example {"index":19,"title":"24-25 第 17 题","problem":"用拉普拉斯变换解 $y''-y=e^{4t}$，$y(0)=y'(0)=0$。","steps":["变换：$(s^2-1)Y=\\dfrac{1}{s-4}$，故 $Y=\\dfrac{1}{(s-4)(s-1)(s+1)}$。","部分分式：$Y=\\dfrac{A}{s-4}+\\dfrac{B}{s-1}+\\dfrac{C}{s+1}$。","遮住法：$A=\\dfrac{1}{(4-1)(4+1)}=\\dfrac{1}{15}$，$B=\\dfrac{1}{(1-4)(1+1)}=-\\dfrac16$，$C=\\dfrac{1}{(-1-4)(-1-1)}=\\dfrac{1}{10}$。","逐项反演：$y=\\dfrac{e^{4t}}{15}-\\dfrac{e^{t}}{6}+\\dfrac{e^{-t}}{10}$。"],"answer":"$y(t)=\\dfrac{e^{4t}}{15}-\\dfrac{e^{t}}{6}+\\dfrac{e^{-t}}{10}$。","note":"代 $t=0$ 得 $\\dfrac1{15}-\\dfrac16+\\dfrac1{10}=\\dfrac{2-5+3}{30}=0$，满足 $y(0)=0$；再求导代 $0$ 也成立。这个检查只花十秒，却能抓住大部分部分分式错误。"}
:::

::: island Example {"index":20,"title":"23-24 第 17 题","problem":"用拉普拉斯变换解 $y'''+3y''+3y'+y=6e^{-t}$，$y(0)=y'(0)=y''(0)=0$。","steps":["特征多项式 $s^3+3s^2+3s+1=(s+1)^3$，零初值故左端变换为 $(s+1)^3Y$。","右端：$\\mathcal L[6e^{-t}]=\\dfrac{6}{s+1}$。","解得 $Y=\\dfrac{6}{(s+1)^4}$。","反演：$\\dfrac{1}{(s+1)^4}\\mapsto\\dfrac{t^3}{3!}e^{-t}$，故 $y=t^3e^{-t}$。"],"answer":"$y(t)=t^3e^{-t}$。","note":"若先把 $(s+1)^3$ 拆成部分分式反而绕远；分母本来就是 $(s+1)$ 的幂，直接查表最快。"}
:::

::: island Example {"index":21,"title":"21-22 第 17 题","problem":"用拉普拉斯变换解 $y''-y=e^{3t}$，$y(0)=y'(0)=0$。","steps":["$(s^2-1)Y=\\dfrac{1}{s-3}$，故 $Y=\\dfrac{1}{(s-3)(s-1)(s+1)}$。","遮住法：$A=\\dfrac{1}{(3-1)(3+1)}=\\dfrac18$，$B=\\dfrac{1}{(1-3)(1+1)}=-\\dfrac14$，$C=\\dfrac{1}{(-1-3)(-1-1)}=\\dfrac18$。","反演得 $y=\\dfrac{e^{3t}}{8}-\\dfrac{e^{t}}{4}+\\dfrac{e^{-t}}{8}$。"],"answer":"$y(t)=\\dfrac{e^{3t}}{8}-\\dfrac{e^{t}}{4}+\\dfrac{e^{-t}}{8}$。","note":"与 24-25 那题结构完全相同，只是右端指数从 $4$ 换成 $3$；系数相应变为 $\\dfrac18,-\\dfrac14,\\dfrac18$。"}
:::

## 八、变式训练

::: island Example {"index":22,"title":"变式 1：模方可导性","problem":"讨论 $f(z)=|z|^2$ 的可导性与解析性。","steps":["$f=z\\bar z=x^2+y^2$，故 $u=x^2+y^2$，$v=0$。","CR：$2x=0$，$2y=0$，只有原点满足。","在 $0$ 处差商 $\\dfrac{|\\Delta z|^2}{\\Delta z}=\\overline{\\Delta z}\\to0$，故 $f'(0)=0$ 存在。","除原点外不可导；原点没有可导邻域，故处处不解析。"],"answer":"仅在 $z=0$ 可导（$f'(0)=0$），处处不解析。","note":"这题说明「CR 成立的点」与「解析点」是两回事，也解释了为什么可导不一定解析。"}
:::

::: island Example {"index":23,"title":"变式 2：洛朗展开与留数","problem":"将 $f(z)=z^3\\cos\\dfrac1z$ 在 $0<|z|<\\infty$ 内展开，判断奇点类型并求留数。","steps":["$\\cos\\dfrac1z=1-\\dfrac{1}{2z^2}+\\dfrac{1}{24z^4}-\\cdots$。","乘 $z^3$：$f=z^3-\\dfrac z2+\\dfrac{1}{24z}-\\cdots$。","负幂项无限多 ⇒ 本性奇点；留数为 $\\dfrac1{24}$。"],"answer":"$f=z^3-\\dfrac z2+\\dfrac{1}{24z}-\\cdots$，本性奇点，$\\operatorname{Res}=\\dfrac{1}{24}$。","note":"与 21-22 第 14 题的 $z^2e^{1/z}$ 只差一个因子与函数类型，方法完全相同。"}
:::

::: island Example {"index":24,"title":"变式 3：高阶极点围道积分","problem":"计算 $\\displaystyle\\oint_{|z|=2}\\dfrac{e^z}{(z-1)^4}dz$。","steps":["$z=1$ 是四级极点，留数 $=\\dfrac{1}{3!}\\lim_{z\\to1}\\dfrac{d^3}{dz^3}e^z=\\dfrac{e}{6}$。","积分为 $2\\pi i\\cdot\\dfrac e6=\\dfrac{\\pi ie}{3}$。"],"answer":"$\\dfrac{\\pi ie}{3}$。","note":"四阶极点对应 $3!$ 与三次求导；若写成 $4!$ 或求导四次，都会得到错误答案。"}
:::

## 九、易错点

- 把「在某条线上可导」写成「解析」，或反过来认为可导点存在就是解析点。
- 路径积分忘记看起点终点，逆时针沿上半圆是从 $1$ 到 $-1$，不是从 $-1$ 到 $1$。
- 泰勒展开分母符号没凑成 $1-w$，导致系数正负交替写错。
- 洛朗展开时忘记先乘 $z^2$、$z^3$，直接报 $\sin(1/z)$ 的系数。
- 极点阶数按分母次数数，忽略分子的零点抵消。
- 用「留数和为零」时没检查是否所有奇点都在圈内。
- 傅里叶逆变换漏 $\dfrac1{2\pi}$，正变换把 $\mathcal F[1]$ 写成 $\delta(\omega)$。
- 拉普拉斯部分分式系数算完不回代，答案差一个常数项。
