---
id: residue-theorem
moduleId: residue
title: 留数定理
summary: 闭路积分等于 $2\pi i$ 乘以内部各奇点留数之和。它把积分问题彻底变成「找奇点、算系数」的代数操作，也是计算实积分的利器。
order: 15
tags:
  - 留数
  - 闭路积分
  - 实积分
keywords:
  - 留数定理
  - Res
  - a_{-1}
  - 2πi
  - 实积分
  - 无穷远留数
  - 留数和
goals:
  - 理解留数就是洛朗系数 $a_{-1}$，并解释为什么只有它影响积分
  - 用留数定理计算含多个奇点的闭路积分
  - 把两类标准实积分化为留数计算
relatedIds:
  - residue-computation
  - singularity-types
  - cauchy-theorem
---
柯西定理说解析函数的闭路积分为零；一旦内部有奇点，结果就由奇点「贡献」。神奇的是，每个奇点只贡献一个数——洛朗展开中 $\dfrac{1}{z-z_0}$ 的系数。这就是留数。

## 一、留数的定义

::: island Formula {"tex":"\\operatorname{Res}(f,z_0)=c_{-1}=\\frac{1}{2\\pi i}\\oint_{C}f(z)\\,dz","label":"$C$ 为绕 $z_0$ 的逆时针小圆","number":"1.1"}
:::

为什么只有 $c_{-1}$ 存活？因为在 $|z-z_0|=r$ 上，$\oint (z-z_0)^n dz$ 当 $n\neq-1$ 时为 $0$，当 $n=-1$ 时为 $2\pi i$。留数定理的全部内容就压在这个积分值上。

::: key 留数不是函数值
留数是一个系数，与 $f(z_0)$ 无关（甚至 $f$ 在 $z_0$ 可能无定义）。例如 $f(z)=\dfrac1z$ 在 $0$ 的留数是 $1$，而函数在 $0$ 无值。
:::

## 二、留数定理

::: island Formula {"tex":"\\oint_{C}f(z)\\,dz=2\\pi i\\sum_{k=1}^{n}\\operatorname{Res}(f,z_k)","label":"$f$ 在 $C$ 内除 $z_1,\\dots,z_n$ 外解析，$C$ 取逆时针","number":"2.1"}
:::

使用条件：奇点必须严格位于 $C$ 内部且只有有限个；$C$ 是简单闭曲线；方向为逆时针。若曲线是顺时针，结果取负号。

::: tip 与柯西积分公式的关系
若内部只有一个一阶极点，留数就是 $\lim(z-z_0)f(z)$，定理退化为柯西积分公式。因此留数定理可以看作积分公式的「多奇点版本」。
:::

## 三、无穷远点的留数

把 $f$ 在 $|z|>R$ 展开（按 $\dfrac1z$ 的幂），$\operatorname{Res}(f,\infty)=-c_{-1}$（该展开中 $\dfrac1z$ 的系数取负）。等价定义是沿足够大的圆顺时针积分。由此得到非常有用的「留数和为零」：

::: island Formula {"tex":"\\sum_{k}\\operatorname{Res}(f,z_k)+\\operatorname{Res}(f,\\infty)=0","label":"扩充复平面上所有留数之和为 0","number":"3.1"}
:::

::: key 减少计算量
若 $f$ 在扩充复平面上只有有限个奇点，用「留数和为零」可以只算 $n-1$ 个留数。例如 $\dfrac{1}{z^4-1}$ 在 $|z|=2$ 内四个奇点，直接看出总和为 $0$，积分就是 $0$。
:::

## 四、两类标准实积分

::: island Formula {"tex":"\\int_{-\\infty}^{+\\infty}R(x)\\,dx=2\\pi i\\sum_{\\operatorname{Im}z_k>0}\\operatorname{Res}(R,z_k)","label":"有理函数积分：补上半平面大圆弧，要求分母次数 ≥ 分子次数 + 2","number":"4.1"}
:::

::: island Formula {"tex":"\\int_0^{2\\pi}R(\\cos\\theta,\\sin\\theta)\\,d\\theta=\\oint_{|z|=1}R\\!\\left(\\frac{z+z^{-1}}2,\\frac{z-z^{-1}}{2i}\\right)\\frac{dz}{iz}","label":"三角有理积分：令 $z=e^{i\\theta}$","number":"4.2"}
:::

::: warning 实积分化为留数前的三查
① 分母在实轴上无零点；② 大圆弧上的积分趋于 $0$（次数条件）；③ 只取上半平面的奇点。三者缺一，等式不成立。
:::

## 五、例题与详解

::: island Example {"index":1,"title":"两个一阶极点","problem":"计算 $\\displaystyle\\oint_{|z|=2}\\frac{z}{z^2-1}\\,dz$。","steps":["奇点：$z=\\pm1$，都在 $|z|=2$ 内。","$\\operatorname{Res}(f,1)=\\lim_{z\\to1}\\dfrac{z}{z+1}=\\dfrac12$。","$\\operatorname{Res}(f,-1)=\\lim_{z\\to-1}\\dfrac{z}{z-1}=\\dfrac12$。","留数定理：$2\\pi i\\left(\\dfrac12+\\dfrac12\\right)=2\\pi i$。"],"answer":"$2\\pi i$。","note":"若曲线改成 $|z|=0.5$，两个奇点都在外，积分为 $0$。"}
:::

::: island Example {"index":2,"title":"用留数和为零","problem":"计算 $\\displaystyle\\oint_{|z|=2}\\frac{dz}{z^4-1}$。","steps":["奇点：$\\pm1,\\pm i$，四个都在圆内。","若能算出 $\\operatorname{Res}(f,\\infty)$ 就省事：$f$ 只有这四个奇点，留数总和为 $0$。","算 $\\operatorname{Res}(f,\\infty)=-\\operatorname{Res}\\left(\\dfrac{1}{z^2}f\\left(\\dfrac1z\\right),0\\right)$。","代入 $f$ 得 $\\dfrac{1}{z^2}f\\left(\\dfrac1z\\right)=\\dfrac{z^2}{1-z^4}$，它在 $0$ 处解析且值为 $0$。","故 $\\operatorname{Res}(f,\\infty)=0$，四个有限奇点留数之和为 $0$。"],"answer":"$0$。","note":"直接算四个留数也能得到 $0$：$\\dfrac14-\\dfrac14+\\dfrac i4-\\dfrac i4=0$。对称性题优先考虑留数和。"}
:::

::: island Example {"index":3,"title":"实积分：二阶极点","problem":"计算 $\\displaystyle\\int_{-\\infty}^{+\\infty}\\frac{dx}{(1+x^2)^2}$。","steps":["补上半平面大圆弧，闭合为逆时针回路；$|z|\\to\\infty$ 时被积函数为 $O(|z|^{-4})$，大圆弧积分趋于 $0$。","上半平面奇点：$z=i$（2 阶极点）。","算留数：$\\operatorname{Res}(f,i)=\\dfrac{d}{dz}\\dfrac{1}{(z+i)^2}\\Big|_{z=i}$。","求导得 $-\\dfrac{2}{(z+i)^3}$，代入 $z=i$：$-\\dfrac{2}{(2i)^3}=\\dfrac{1}{4i}=-\\dfrac i4$。","乘 $2\\pi i$：$2\\pi i\\cdot\\left(-\\dfrac i4\\right)=\\dfrac{\\pi}{2}$。"],"answer":"$\\dfrac{\\pi}{2}$。","note":"一阶公式在这里会算错——$z=i$ 是 2 阶极点，必须求导。"}
:::

::: island Example {"index":4,"title":"三角有理积分","problem":"计算 $\\displaystyle\\int_0^{2\\pi}\\frac{d\\theta}{5+4\\cos\\theta}$。","steps":["令 $z=e^{i\\theta}$，$\\cos\\theta=\\dfrac{z+z^{-1}}{2}$，$d\\theta=\\dfrac{dz}{iz}$。","代入并化简：$5+4\\cos\\theta=\\dfrac{2z^2+5z+2}{z}$，被积式变为 $\\dfrac{1}{i}\\cdot\\dfrac{dz}{2z^2+5z+2}$。","分母分解：$2z^2+5z+2=(2z+1)(z+2)$，单位圆内只有 $z=-\\dfrac12$。","$\\operatorname{Res}=\\dfrac{1}{4z+5}\\Big|_{z=-1/2}=\\dfrac13$。","结果：$\\dfrac1i\\cdot2\\pi i\\cdot\\dfrac13=\\dfrac{2\\pi}{3}$。"],"answer":"$\\dfrac{2\\pi}{3}$。","note":"常数因子 $\\dfrac1i$ 别丢；乘 $2\\pi i$ 后 $\\dfrac1i\\cdot2\\pi i=2\\pi$。"}
:::

### 真题对照：三年第 15 题

::: island Example {"index":5,"title":"真题 24-25 · 第 15 题：无穷远留数定和","problem":"计算 $\\displaystyle\\oint_C\\dfrac{z^6}{(z-1)^3(z-2)^4}dz$，$C:|z|=3$ 正向。","steps":["圈内奇点：$1$（三级）、$2$（四级）。","$z\\to\\infty$ 时 $f\\sim\\dfrac1z$，故 $\\operatorname{Res}(f,\\infty)=-1$。","由留数和为零：$\\operatorname{Res}(1)+\\operatorname{Res}(2)=1$。","直接核对：$\\operatorname{Res}(1)=49$，$\\operatorname{Res}(2)=-48$。"],"answer":"$2\\pi i(49-48)=2\\pi i$。","note":"两次高阶求导只需算一个和，用 $\\infty$ 处留数把问题压成一个数，是最省时的路径。"}
:::

::: island Example {"index":6,"title":"真题 23-24 · 第 15 题：圈外奇点要减掉","problem":"计算 $\\displaystyle\\oint_C\\dfrac{1}{(z-1)^3(z-2)^2(z-4)}dz$，$C:|z|=3$ 正向。","steps":["圈内：$1$（三级）、$2$（二级）；圈外：$4$（一阶）。","分母 $6$ 次、分子 $0$ 次，$\\operatorname{Res}(f,\\infty)=0$，三个有限留数之和为零。","$\\operatorname{Res}(4)=\\dfrac{1}{(4-1)^3(4-2)^2}=\\dfrac{1}{108}$。","故圈内两留数之和为 $-\\dfrac{1}{108}$。"],"answer":"$-\\dfrac{2\\pi i}{108}=-\\dfrac{\\pi i}{54}$。","note":"看到「留数和为零」不能直接写 $0$：本题圈外还有 $z=4$。核对值：$\\operatorname{Res}(1)=-\\dfrac{34}{27}$，$\\operatorname{Res}(2)=\\dfrac54$。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 15 题：八级与五级极点","problem":"计算 $\\displaystyle\\oint_C\\dfrac{1}{(z-2i)^8(z-1)^5(z-4)}dz$，$C:|z|=3$ 正向。","steps":["圈内：$2i$（八级）、$1$（五级）；圈外：$4$（一阶）。","分母 $14$ 次，$z\\to\\infty$ 时 $f\\sim z^{-14}$，$\\operatorname{Res}(f,\\infty)=0$。","由留数和为零：$\\operatorname{Res}(1)+\\operatorname{Res}(2i)=-\\operatorname{Res}(4)$。","$\\operatorname{Res}(4)=\\dfrac{1}{(4-2i)^8\\cdot3^5}=\\dfrac{1}{243(4-2i)^8}$。"],"answer":"$-\\dfrac{2\\pi i}{243(4-2i)^8}$（约 $-1.6\\times10^{-7}i$）。","note":"答案不为零。若曲线改成 $|z|=5$，三个奇点全在圈内，积分才是 $0$；把圈从 $3$ 放大到 $5$ 会扫过 $z=4$，积分正好跳变 $2\\pi i\\operatorname{Res}(4)$。"}
:::

## 六、易错点

- 曲线方向取顺时针却忘记整体加负号。
- 把圆外的奇点也算进留数和。
- 实积分忘记验证大圆弧引理的条件，直接套公式。
- 三角积分换元时漏掉 $\dfrac{1}{iz}$ 因子。
- 计算留数时把多阶极点用成一阶公式。
