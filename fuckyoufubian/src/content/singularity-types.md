---
id: singularity-types
moduleId: residue
title: 孤立奇点分类
summary: 把奇点分成三类：可去奇点、极点（含阶数）、本性奇点。判断依据是洛朗展开的主部形态，速判工具是极限，进阶工具是零点阶数。
order: 14
tags:
  - 奇点
  - 极点阶数
  - 本性奇点
keywords:
  - 孤立奇点
  - 可去奇点
  - 极点
  - m阶极点
  - 本性奇点
  - 零点
  - 无穷远点
  - 主部
goals:
  - 用洛朗主部、极限、零点阶数三条路径判断奇点类型
  - 正确数出极点的阶数（尤其含 $\sin$、$1-\cos$ 的题）
  - 处理 $z=\infty$ 的奇点类型
relatedIds:
  - laurent-series
  - residue-theorem
  - residue-computation
---
奇点分两类：孤立奇点与非孤立奇点。考试只考孤立奇点——存在 $0<|z-z_0|<R$ 使 $f$ 在其中解析。三类的区分标准只有一条：洛朗展开的主部（负幂部分）长什么样。

## 一、三类奇点

| 类型 | 主部 | 极限行为 | 例子 |
| --- | --- | --- | --- |
| 可去奇点 | 没有负幂项 | $\lim f$ 存在且有限 | $\dfrac{\sin z}{z}$ 在 $0$ |
| $m$ 阶极点 | 最高为 $\dfrac{c_{-m}}{(z-z_0)^m}$，$c_{-m}\neq0$ | $\lim f=\infty$ | $\dfrac{1}{z^2}$ 在 $0$（2 阶） |
| 本性奇点 | 负幂项无穷多 | 极限不存在（也不为 $\infty$） | $e^{1/z}$ 在 $0$ |

::: key 一条判据串起全部
$\lim_{z\to z_0}f(z)$ 是有限数 → 可去；是 $\infty$ → 极点；不存在且不为 $\infty$ → 本性。极限法与主部法等价，但极限法更快。
:::

可去奇点并不意味着函数在该点有定义。例如 $\dfrac{\sin z}{z}$ 在 $z=0$ 无定义，但补充定义 $f(0)=1$ 后就解析，因此称为「可去」。

## 二、用零点阶数数极点

若 $f=\dfrac{g}{h}$，$g(z_0)\neq0$，$h$ 在 $z_0$ 有 $m$ 阶零点（即 $h=(z-z_0)^m\varphi(z)$，$\varphi(z_0)\neq0$），则 $z_0$ 是 $f$ 的 $m$ 阶极点。这是最快的判定法。

::: island Formula {"tex":"z_0\\ \\text{是}\\ f\\ \\text{的}\\ m\\ \\text{阶极点}\\iff z_0\\ \\text{是}\\ \\frac1f\\ \\text{的}\\ m\\ \\text{阶零点}","label":"极点与倒函数的零点阶数一致","number":"2.1"}
:::

::: tip 阶数速算
分母每个因子贡献自己的零点阶数，分子若也带零点要先抵消。例如 $\dfrac{z^2-1}{z(z-1)^2}=\dfrac{(z-1)(z+1)}{z(z-1)^2}=\dfrac{z+1}{z(z-1)}$，在 $z=1$ 处是 1 阶极点而非 2 阶。
:::

## 三、无穷远点

$z=\infty$ 的类型看 $f\left(\dfrac1t\right)$ 在 $t=0$ 的类型；也可看 $|z|>R$ 的大范围洛朗展开（按 $\dfrac1z$ 的幂）。$z^2$ 在 $\infty$ 是 2 阶极点，$e^z$ 在 $\infty$ 是本性奇点，$\dfrac1z$ 在 $\infty$ 是可去奇点。

## 四、例题与详解

::: island Example {"index":1,"title":"$\\sin z/z^3$ 是几阶极点？","problem":"指出 $f(z)=\\dfrac{\\sin z}{z^3}$ 在 $z=0$ 的奇点类型。","steps":["展开分子：$\\sin z=z-\\dfrac{z^3}{3!}+\\dfrac{z^5}{5!}-\\cdots$。","除以 $z^3$：$f=\\dfrac1{z^2}-\\dfrac16+\\dfrac{z^2}{120}-\\cdots$。","主部只有 $\\dfrac{1}{z^2}$ 一项，最高负幂为 2。","故 $z=0$ 是 2 阶极点。"],"answer":"$z=0$ 为 2 阶极点。","note":"不要因为分母是 $z^3$ 就说 3 阶：分子的零点抵消了一阶。"}
:::

::: island Example {"index":2,"title":"可去奇点：约分之后","problem":"判断 $f(z)=\\dfrac{1-\\cos z}{z^2}$ 在 $z=0$ 的奇点类型。","steps":["展开：$\\cos z=1-\\dfrac{z^2}{2}+\\dfrac{z^4}{24}-\\cdots$。","分子：$1-\\cos z=\\dfrac{z^2}{2}-\\dfrac{z^4}{24}+\\cdots$。","除以 $z^2$：$f=\\dfrac12-\\dfrac{z^2}{24}+\\cdots$，无负幂项。","极限 $\\lim_{z\\to0}f=\\dfrac12$ 存在有限。"],"answer":"$z=0$ 为可去奇点（补充定义 $f(0)=\\dfrac12$ 后解析）。","note":"这类题用等价无穷小 $1-\\cos z\\sim\\dfrac{z^2}{2}$ 也能快速看出是 2 阶零点抵消。"}
:::

::: island Example {"index":3,"title":"本性奇点与极限","problem":"说明 $z=0$ 是 $f(z)=e^{1/z}$ 的本性奇点。","steps":["沿正实轴：$z=x\\to0^+$，$e^{1/x}\\to+\\infty$。","沿负实轴：$z=x\\to0^-$，$e^{1/x}\\to0$。","两条路径的极限不同，故 $\\lim_{z\\to0}$ 不存在，且不为无穷大。","洛朗展开 $1+\\dfrac1z+\\dfrac1{2!z^2}+\\cdots$ 的负幂项无穷多，确认为本性奇点。"],"answer":"$z=0$ 是本性奇点。","note":"本性奇点附近函数取值「几乎覆盖整个复平面」（Picard 大定理），行为远比极点复杂。"}
:::

::: island Example {"index":4,"title":"分母含两个零点","problem":"求 $f(z)=\\dfrac{1}{z\\sin z}$ 的孤立奇点及其类型（$z=0$ 处）。","steps":["分母 $h(z)=z\\sin z$。","展开：$\\sin z=z-\\dfrac{z^3}{6}+\\cdots$，故 $h=z^2-\\dfrac{z^4}{6}+\\cdots=z^2\\left(1-\\dfrac{z^2}{6}+\\cdots\\right)$。","$h$ 在 $0$ 有 2 阶零点，括号内因子在 $0$ 处为 $1\\neq0$。","由极点–零点对应关系，$f$ 在 $0$ 有 2 阶极点。"],"answer":"$z=0$ 为 2 阶极点；$z=k\\pi\\ (k\\neq0)$ 为 1 阶极点。","note":"$z=k\\pi$ 处 $\\sin z$ 是 1 阶零点，$z$ 不为零，所以是 1 阶极点。"}
:::

### 真题对照：奇点类型（第 3、4 题）

::: island Example {"index":5,"title":"真题 24-25 · 第 4 题：分子分母同时消阶","problem":"$z=1$ 是 $f(z)=\\dfrac{\\sin(\\pi z)}{(1-z)^2}$ 的（　）A. 可去奇点　B. 一级极点　C. 二级极点　D. 三级极点","steps":["令 $t=z-1$，则 $1-z=-t$，分母为 $t^2$。","$\\sin(\\pi z)=\\sin(\\pi(t+1))=-\\sin(\\pi t)=-\\pi t+\\dfrac{\\pi^3t^3}{6}-\\cdots$。","相除：$f=-\\dfrac{\\pi}{t}+\\dfrac{\\pi^3}{6}t-\\cdots$，最低负幂为 $t^{-1}$。"],"answer":"B，一级极点，留数 $-\\pi$。","note":"分母是平方，但分子也是一阶零点，抵消后只剩一阶。只数分母会误选 C。"}
:::

::: island Example {"index":6,"title":"真题 23-24 · 第 3 题：二阶零点除以三次幂","problem":"$z=0$ 是 $f(z)=\\dfrac{1-\\cos z}{z^3}$ 的（　）A. 可去奇点　B. 一级极点　C. 二级极点　D. 三级极点","steps":["$1-\\cos z=\\dfrac{z^2}{2}-\\dfrac{z^4}{24}+\\cdots$。","相除：$f=\\dfrac{1}{2z}-\\dfrac z{24}+\\cdots$。","最低负幂 $z^{-1}$，故为一阶极点，留数 $\\dfrac12$。"],"answer":"B。","note":"$1-\\cos z$ 在 $0$ 是二阶零点，除以 $z^3$ 后剩一阶。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 3 题：可去奇点","problem":"$z=0$ 是 $f(z)=\\dfrac{\\sin z}{z}$ 的（　）A. 可去奇点　B. 一级极点　C. 二级极点　D. 三级极点","steps":["$\\dfrac{\\sin z}{z}=1-\\dfrac{z^2}{6}+\\dfrac{z^4}{120}-\\cdots$。","没有负幂项，故为可去奇点。"],"answer":"A。","note":"可去奇点的留数恒为 $0$，因为展开里没有 $z^{-1}$ 项。"}
:::

### 真题对照：零点阶数（24-25 第 9 题）

::: island Example {"index":8,"title":"真题 24-25 · 第 9 题：$z-\\sin z$ 的零点阶","problem":"$z=0$ 是 $z-\\sin z$ 的 $k$ 级零点，求 $k$。","steps":["$\\sin z=z-\\dfrac{z^3}{6}+\\dfrac{z^5}{120}-\\cdots$。","相减：$z-\\sin z=\\dfrac{z^3}{6}-\\dfrac{z^5}{120}+\\cdots$。","最低次幂 $z^3$ 且系数非零，故为三阶零点。"],"answer":"$k=3$。","note":"逐阶求导也可：$f(0)=f'(0)=f''(0)=0$，$f'''(0)=1\\ne0$。"}
:::

## 五、易错点

::: warning 阶数不是分母的幂次
极点阶数由「分子、分母零点抵消后」的净阶数决定。分母 $z^3$、分子 $z$ 的一阶零点，净结果是 2 阶极点。
:::

- 把可去奇点当成「没有奇点」，忽略函数在该点本身无定义。
- 只算极限不验证方向的多样性，把本性奇点误判为极点。
- 忘记 $\infty$ 也可能是奇点，题目问「所有奇点」时漏掉。
- 把 $\dfrac{1}{\sin z}$ 在 $z=0$ 判成一阶极点（正确，因为 $\sin z$ 是 1 阶零点），但把 $\dfrac{1}{z\sin z}$ 也判成一阶（错误）。
