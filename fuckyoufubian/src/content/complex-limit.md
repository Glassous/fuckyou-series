---
id: complex-limit
moduleId: basics
title: 复数的极限
summary: 复极限要求在平面上沿任意方向逼近都得到同一个值，比实轴上的极限严格得多。路径法与极坐标法是判断「不存在」的两把刀。
order: 3
tags:
  - 极限
  - 路径法
  - 连续
keywords:
  - 极限
  - ε-δ
  - 路径
  - 极坐标
  - 不存在
  - 连续
  - 无穷远点
  - z̄/z
goals:
  - 写出复极限的 $\varepsilon$-$\delta$ 定义并与实部虚部极限互化
  - 用两条路径或极坐标证明极限不存在
  - 区分「极限存在」「无穷大」与「有界但不存在」三种情形
relatedIds:
  - differentiable-analytic
  - argument-principal
---
实轴上逼近一个点只有左右两个方向，复平面上却有无限多个方向。于是复极限的要求更高：只要有一条路径给出不同的值，极限立刻不存在。也正因为要求高，后面「可导」「解析」才带来那么强的结论。

## 一、定义：去心圆盘里的逼近

::: island Formula {"tex":"\\lim_{z\\to z_0}f(z)=w_0\\iff\\forall\\varepsilon>0,\\ \\exists\\delta>0:\\ 0<|z-z_0|<\\delta\\Rightarrow|f(z)-w_0|<\\varepsilon","label":"复极限的 $\\varepsilon$-$\\delta$ 定义","number":"1.1"}
:::

这里的 $0<|z-z_0|<\delta$ 是去心圆盘，只关心 $z_0$ 附近但不等于 $z_0$ 的点，因此 $f(z_0)$ 是否有定义、取什么值都不影响极限。

::: key 与实极限的桥梁
记 $f=u+iv$，$w_0=u_0+iv_0$，则 $\lim f(z)=w_0$ 当且仅当 $\lim u=u_0$ 且 $\lim v=v_0$。所以实极限的四则运算、夹逼、复合法则全部照搬。
:::

::: island Formula {"tex":"f(z)=u(x,y)+iv(x,y),\\qquad \\lim_{z\\to z_0}f(z)=\\lim u+i\\lim v","label":"实部虚部分别取极限","number":"1.2"}
:::

## 二、无穷远点

$z\to\infty$ 的含义是 $|z|\to\infty$，方向不限。常用结论：$\lim_{z\to\infty}\dfrac1z=0$；有理函数的无穷远极限只看分子分母最高次幂。

::: island Formula {"tex":"\\lim_{z\\to\\infty}\\frac{2z^2+1}{z^2-3}=2,\\qquad \\lim_{z\\to\\infty}\\frac{z}{z^2+1}=0","number":"2.1"}
:::

## 三、判定不存在：路径法与极坐标

取两条都趋于 $z_0$ 的路径，若极限值不同，则整体极限不存在。最常用的两条路径是实轴与虚轴；当表达式含 $\bar z$ 或 $|z|$ 时，极坐标 $z=re^{i\theta}$ 往往一步到位。

::: island Formula {"tex":"\\frac{\\bar z}{z}=\\frac{re^{-i\\theta}}{re^{i\\theta}}=e^{-2i\\theta}","label":"结果依赖 $\\theta$，故 $z\\to0$ 时极限不存在","number":"3.1"}
:::

::: tip 极坐标判别口诀
把 $z=re^{i\theta}$ 代入化简，若 $r\to0$ 后结果仍含 $\theta$ 且随 $\theta$ 变化，极限不存在；若结果与 $\theta$ 无关，极限通常存在，再补一句「与方向无关」即可。
:::

## 四、连续性与伏笔

$f$ 在 $z_0$ 连续指 $\lim_{z\to z_0}f(z)=f(z_0)$。多项式、$e^z$、$\sin z$、$\cos z$ 在全平面连续；有理函数在分母非零处连续。但 $\operatorname{Arg} z$ 在负实轴上不连续——这正是后面「支点」「割线」概念的来源。

::: warning 洛必达法则不适用
洛必达需要实函数的可导结构。复极限在没确认解析性之前不能求导，$\dfrac00$ 型只能靠因式分解、有理化或极坐标。
:::

## 五、例题与详解

::: island Example {"index":1,"title":"因式分解消去零因子","problem":"求 $\\lim_{z\\to i}\\dfrac{z^2+1}{z-i}$。","steps":["分子分解：$z^2+1=(z-i)(z+i)$。","在 $z\\neq i$ 时约去 $z-i$，得 $\\dfrac{z^2+1}{z-i}=z+i$。","多项式连续，直接代入：$\\lim_{z\\to i}(z+i)=2i$。"],"answer":"$2i$。","note":"约分合法的前提是 $z\\neq i$，而极限定义正好排除了这一点，所以可以放心约。"}
:::

::: island Example {"index":2,"title":"经典不存在：$\\bar z/z$","problem":"证明 $\\lim_{z\\to0}\\dfrac{\\bar z}{z}$ 不存在。","steps":["沿实轴：$z=x\\neq0$，则 $\\dfrac{\\bar z}{z}=\\dfrac{x}{x}=1$，极限为 $1$。","沿虚轴：$z=iy\\neq0$，则 $\\dfrac{\\bar z}{z}=\\dfrac{-iy}{iy}=-1$，极限为 $-1$。","两条路径得到不同的值，故整体极限不存在。"],"answer":"极限不存在（实轴方向为 $1$，虚轴方向为 $-1$）。","note":"极坐标写法更干脆：$\\bar z/z=e^{-2i\\theta}$，取值随方向连续变化。"}
:::

::: island Example {"index":3,"title":"看似 $0/0$，其实极限为 0","problem":"求 $\\lim_{z\\to0}\\dfrac{|z|^2}{z}$。","steps":["注意 $|z|^2=z\\bar z$。","约去 $z$（$z\\neq0$）：$\\dfrac{z\\bar z}{z}=\\bar z$。","$z\\to0$ 时 $\\bar z\\to0$，故极限为 $0$。"],"answer":"$0$。","note":"与上题对照：分子是 $|z|^2$ 时方向信息被消掉；分子是 $\\bar z$ 时方向信息保留。"}
:::

::: island Example {"index":4,"title":"有界但极限不存在","problem":"讨论 $f(z)=\\dfrac{z}{|z|}\\ (z\\neq0)$ 在 $z\\to0$ 时的极限。","steps":["极坐标：$z=re^{i\\theta}$，$|z|=r$，故 $f=e^{i\\theta}$。","沿不同方向：$\\theta=0$ 时 $f=1$，$\\theta=\\dfrac{\\pi}{2}$ 时 $f=i$，值不同。","但 $|f|=1$ 始终有界，说明「有界」不足以推出极限存在。"],"answer":"极限不存在，函数值只在单位圆上随方向转动。","note":"有界并不蕴含极限存在：$|f|$ 恒为 $1$，但极限仍可不存在。"}
:::

## 六、易错点

- 只沿一条路径算出结果就宣布极限存在——必须证明与路径无关。
- 把 $\lim f=\infty$ 说成「极限存在」；在扩充复平面上它只是另一种收敛到 $\infty$ 的方式。
- 忽略 $z_0$ 必须是被逼近的点：若沿某条路径函数无定义，该路径不能使用。
- 忘记 $\operatorname{Arg} z$ 在负实轴的不连续性，导致误判连续。
