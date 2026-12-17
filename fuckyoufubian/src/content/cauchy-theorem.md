---
id: cauchy-theorem
moduleId: integral
title: 柯西定理
summary: 解析函数沿闭曲线的积分为零。它把复积分从「逐点求和」变成「看奇点」：闭合路径可以任意变形，只要不跨越奇点。
order: 8
tags:
  - 复积分
  - 积分公式
  - 路径无关
keywords:
  - 柯西定理
  - Cauchy
  - 积分公式
  - 路径无关
  - 原函数
  - 复连通
  - 挖洞
  - ML估计
goals:
  - 准确复述柯西定理的三个条件并判断能否直接使用
  - 用柯西积分公式计算含一阶奇点的闭路积分
  - 处理复连通区域：外边界与内边界的定向与相加
relatedIds:
  - cauchy-derivative
  - residue-theorem
  - analytic-properties
---
复积分的定义与实线积分类似：沿曲线 $C$ 把 $f(z)\,dz$ 累加。柯西定理给出一个惊人的结论：只要 $f$ 在曲线围成的区域内解析，这个累加的结果一定是 $0$，与路径形状完全无关。

## 一、定理与三个条件

::: island Formula {"tex":"\\oint_{C} f(z)\\,dz=0","label":"柯西定理：$f$ 在单连通区域 $D$ 内解析，$C\\subset D$ 为简单闭曲线","number":"1.1"}
:::

::: key 使用前检查三件事
① $f$ 在 $C$ 及其内部解析（不能有奇点）；② $C$ 是简单闭曲线（不自交）；③ 方向取正向（逆时针，内部在左侧）。三条缺一不可。
:::

定理的等价说法是「积分与路径无关，只与起点终点有关」。因此在解析区域内可以自由变形积分路径，这是所有后续技巧的出发点。

## 二、路径无关与原函数

若 $f$ 在单连通区域 $D$ 内解析，则 $f$ 在 $D$ 内存在原函数 $F$（$F'=f$），且沿 $D$ 内任一分段光滑曲线从 $z_0$ 到 $z_1$ 的积分等于 $F(z_1)-F(z_0)$，这就是复版的牛顿–莱布尼茨公式。

::: island Formula {"tex":"\\int_{z_0}^{z_1}f(z)\\,dz=F(z_1)-F(z_0),\\qquad F'(z)=f(z)","label":"解析区域内的积分基本公式","number":"2.1"}
:::

::: tip 变形路径不变值
若 $f$ 在两条闭曲线之间的环形区域解析，则沿两条曲线的积分相等（方向一致时）。所以遇到复杂曲线时，可以把路径「缩」成一个以奇点为中心的小圆，计算立刻简化。
:::

## 三、复连通区域与挖洞法

区域有洞时，闭曲线可能包围洞。此时把外边界 $C_0$（逆时针）与各内边界 $C_1,\dots,C_k$（顺时针）一起看作区域的正向边界，柯西定理仍然成立：所有边界积分之和为零，等价于外边界积分等于各内边界积分之和。

::: island Formula {"tex":"\\oint_{C_0}f\\,dz=\\sum_{j=1}^{k}\\oint_{C_j}f\\,dz","label":"$C_j$ 均取逆时针方向；若取顺时针则右边变号","number":"3.1"}
:::

::: warning 内边界方向别搞反
教材常用的写法里，区域边界的正向是「沿边界走时区域在左侧」，于是外边界逆时针、内边界顺时针。若你统一用逆时针，就要在等式右边整体变号，两种写法不能混。
:::

## 四、柯西积分公式

::: island Formula {"tex":"f(z_0)=\\frac{1}{2\\pi i}\\oint_{C}\\frac{f(z)}{z-z_0}\\,dz,\\qquad z_0\\ \\text{在}\\ C\\ \\text{内部}","label":"柯西积分公式（$f$ 在 $C$ 及内部解析）","number":"4.1"}
:::

公式的实用形式是反解：$\oint_C\dfrac{f(z)}{z-z_0}dz=2\pi i\,f(z_0)$。它把闭路积分变成一次函数求值，是本章计算题的主力工具。取 $f\equiv1$ 还得到 $\oint_C\dfrac{dz}{z-z_0}=2\pi i$，这是所有留数计算的原子。

## 五、例题与详解

::: island Example {"index":1,"title":"标准积分公式","problem":"计算 $\\displaystyle\\oint_{|z|=2}\\frac{e^z}{z-1}\\,dz$。","steps":["奇点：$z=1$，位于 $|z|=2$ 内部。","取 $f(z)=e^z$，它在 $|z|\\le2$ 上解析。","套用公式：$\\oint\\dfrac{f(z)}{z-1}dz=2\\pi i f(1)$。","代入：$2\\pi i\\,e$。"],"answer":"$2\\pi i\\,e$。","note":"若曲线是 $|z|=1$，则 $z=1$ 在边界上，公式失效，需按主值或挖小圆处理。"}
:::

::: island Example {"index":2,"title":"一个奇点在内、一个在外","problem":"计算 $\\displaystyle\\oint_{|z|=2}\\frac{dz}{z(z-3)}$。","steps":["奇点：$z=0$ 与 $z=3$；其中 $z=0$ 在圆内，$z=3$ 在圆外。","把 $f(z)=\\dfrac{1}{z-3}$ 看作解析部分（在 $|z|\\le2$ 上无奇点）。","套公式：$\\oint\\dfrac{f(z)}{z-0}dz=2\\pi i f(0)$。","计算：$f(0)=-\\dfrac13$，结果为 $-\\dfrac{2\\pi i}{3}$。"],"answer":"$-\\dfrac{2\\pi i}{3}$。","note":"圆外的奇点对积分没有贡献，不必管它——这是柯西定理「只看内部」的直接体现。"}
:::

::: island Example {"index":3,"title":"路径无关：直接算原函数","problem":"计算 $\\displaystyle\\int_0^{1+i} z^2\\,dz$，路径任取。","steps":["$z^2$ 是整函数，积分与路径无关，可用原函数 $F(z)=\\dfrac{z^3}{3}$。","代入端点：$F(1+i)-F(0)=\\dfrac{(1+i)^3}{3}$。","展开：$(1+i)^2=2i$，$(1+i)^3=2i(1+i)=-2+2i$。","除以 3 得结果。"],"answer":"$-\\dfrac23+\\dfrac23 i$。","note":"如果题目给出具体折线路径，用原函数比参数化快得多；但一旦函数在某处有奇点，就不能跨过它。"}
:::

::: island Example {"index":4,"title":"反例：条件不可省","problem":"计算 $\\displaystyle\\oint_{|z|=1}\\bar z\\,dz$，并说明为什么不能用柯西定理。","steps":["参数化：$z=e^{i\\theta}$，$\\bar z=e^{-i\\theta}$，$dz=ie^{i\\theta}d\\theta$。","代入：$\\bar z\\,dz=e^{-i\\theta}\\cdot ie^{i\\theta}d\\theta=i\\,d\\theta$。","积分：$\\int_0^{2\\pi}i\\,d\\theta=2\\pi i$。","$\\bar z$ 处处不解析，柯西定理的前提不成立，结果自然不为零。"],"answer":"$2\\pi i\\neq0$。","note":"这条例子说明「解析」不是装饰条件：$\\bar z$ 沿单位圆的积分恰好等于 $2\\pi i$，与 $\\oint\\frac{dz}{z}$ 相同。"}
:::

### 真题对照：围道积分是否为零

::: island Example {"index":5,"title":"真题 24-25 · 第 3 题：四个积分谁不为零","problem":"下列积分中值不为零的是（　）A. $\\displaystyle\\oint_{|z|=2}\\dfrac{dz}{z-3}$　B. $\\displaystyle\\oint_{|z|=2}\\dfrac{dz}{z^3}$　C. $\\displaystyle\\oint_{|z|=1}\\dfrac{dz}{z^2-5z+6}$　D. $\\displaystyle\\oint_{|z|=1}\\dfrac{\\sin z}{z^2}dz$","steps":["A：奇点 $z=3$ 在圆外，被积函数在圆内解析，积分为 $0$。","B：$z=0$ 在圆内但阶数 $3\\ge2$，积分为 $0$。","C：$z^2-5z+6=(z-2)(z-3)$，两奇点都在 $|z|=1$ 外，积分为 $0$。","D：$\\dfrac{\\sin z}{z^2}=\\dfrac1z-\\dfrac z6+\\cdots$，留数为 $1$，积分为 $2\\pi i$。"],"answer":"D。","note":"A、C 错在奇点位置，B 错在阶数，D 同时满足「在圈内」与「阶数为 1」。"}
:::

::: island Example {"index":6,"title":"真题 23-24 · 第 2 题：柯西积分公式","problem":"$\\displaystyle\\oint_{|z|=2}\\dfrac{dz}{(z-1)(z-3)}$ 的值为（　）A. $0$　B. $-\\pi i$　C. $\\pi i$　D. 以上都不对","steps":["奇点 $1$ 与 $3$，只有 $z=1$ 在 $|z|=2$ 内。","写成 $\\displaystyle\\oint\\dfrac{\\frac{1}{z-3}}{z-1}dz$，由柯西积分公式得 $2\\pi i\\cdot\\dfrac{1}{1-3}=-\\pi i$。","或用留数：$\\operatorname{Res}(f,1)=-\\dfrac12$，乘 $2\\pi i$ 同得 $-\\pi i$。"],"answer":"B。","note":"两个奇点都在圈内时积分才为 $0$；本题 $z=3$ 在外，不能套「留数和为零」。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 8 题：二阶极点的基本积分","problem":"计算 $\\displaystyle\\oint_{|z|=2}\\dfrac{dz}{z^2}$（正向）。","steps":["$z=0$ 是二阶极点，$n=2\\ge2$。","由基本积分公式 $\\displaystyle\\oint\\dfrac{dz}{z^n}=0\\ (n\\ne1)$。"],"answer":"$0$。","note":"与 $\\displaystyle\\oint\\dfrac{dz}{z}=2\\pi i$ 严格区分；阶数不是 1 就没有 $2\\pi i$。"}
:::

### 真题对照：沿曲线的积分（第 12 题）

::: island Example {"index":8,"title":"真题 24-25 · 第 12 题：上半单位圆","problem":"计算 $\\displaystyle\\int_C(z-1)dz$，$C$ 为 $|z|=1$ 的上半部分，逆时针。","steps":["被积函数是整函数，原函数 $F(z)=\\dfrac{z^2}{2}-z$。","$C$ 从 $z=1$ 出发，经 $i$ 到 $z=-1$。","$\\displaystyle\\int_C=F(-1)-F(1)=\\left(\\dfrac12+1\\right)-\\left(\\dfrac12-1\\right)=2$。"],"answer":"$2$。","note":"终点判断反了会得到 $-2$：逆时针沿上半圆是从 $1$ 到 $-1$。"}
:::

::: island Example {"index":9,"title":"真题 23-24 · 第 12 题：指数函数","problem":"计算 $\\displaystyle\\int_Ce^zdz$，$C$ 为从原点到 $1+i$ 的直线段。","steps":["$e^z$ 是整函数，原函数 $e^z$，积分与路径无关。","代端点：$\\displaystyle\\int_C=e^{1+i}-e^0=e^{1+i}-1$。"],"answer":"$e^{1+i}-1$。","note":"参数化 $z=(1+i)t$ 也得同一结果，但直接用原函数只要一行。"}
:::

::: island Example {"index":10,"title":"真题 21-22 · 第 12 题：一次函数","problem":"计算 $\\displaystyle\\int_Cz\\,dz$，$C$ 为从原点到 $2+i$ 的直线段。","steps":["原函数 $\\dfrac{z^2}{2}$。","代端点：$\\dfrac{(2+i)^2}{2}=\\dfrac{3+4i}{2}=\\dfrac32+2i$。"],"answer":"$\\dfrac32+2i$。","note":"沿折线 $0\\to2\\to2+i$ 计算也得 $\\dfrac32+2i$，可作为校验。"}
:::

## 六、易错点

- 忘记检查奇点是否落在曲线内部，直接套公式。
- 曲线方向默认为顺时针，导致符号相反。
- 奇点恰在积分曲线上时仍用柯西公式（应改用挖洞或主值）。
- 复连通区域中把内边界方向取错，导致结果差一个负号。
