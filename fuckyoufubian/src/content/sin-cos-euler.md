---
id: sin-cos-euler
moduleId: basics
title: sin cos 与欧拉公式
summary: 欧拉公式把三角函数与指数函数缝在一起：$e^{i\theta}=\cos\theta+i\sin\theta$。掌握它，三角恒等式不必再背，乘方、积分与变换都有了统一写法。
order: 1
tags:
  - 欧拉公式
  - 三角形式
  - 恒等式
keywords:
  - sin
  - cos
  - e^{iθ}
  - 欧拉
  - 棣莫弗
  - 降幂
  - 倍角
  - 三角形式
goals:
  - 由欧拉公式写出 $\sin\theta$、$\cos\theta$ 的指数表达
  - 用二项式展开推出倍角与降幂公式，而不是死记
  - 识别标准三角形式的两个硬性条件：$r\ge0$ 与中间的加号
relatedIds:
  - argument-principal
  - complex-power
---
实分析里 $\sin$ 与 $\cos$ 是两条独立的曲线；在复数世界里，它们只是同一个指数函数 $e^{i\theta}$ 的实部与虚部。几乎所有三角恒等式都能由这一句话推出来。

## 一、欧拉公式与它的逆用

::: island Formula {"tex":"e^{i\\theta}=\\cos\\theta+i\\sin\\theta,\\qquad \\theta\\in\\mathbb{R}","label":"欧拉公式","number":"1.1"}
:::

把 $e^{i\theta}$ 与 $e^{-i\theta}=\cos\theta-i\sin\theta$ 相加、相减，立刻得到三角函数的指数表达：

::: island Formula {"tex":"\\cos\\theta=\\frac{e^{i\\theta}+e^{-i\\theta}}{2},\\qquad \\sin\\theta=\\frac{e^{i\\theta}-e^{-i\\theta}}{2i}","label":"反解出 sin 与 cos","number":"1.2"}
:::

::: key 欧拉恒等式
取 $\theta=\pi$ 得 $e^{i\pi}=-1$，即 $e^{i\pi}+1=0$。它把 $e,i,\pi,1,0$ 五个常数放进一个式子，也说明「乘 $-1$ 就是转半圈」。
:::

## 二、三角形式与旋转意义

::: island Formula {"tex":"z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta},\\qquad r=|z|\\ge0","label":"复数的标准三角形式","number":"2.1"}
:::

乘上 $e^{i\varphi}$ 的效果是把点绕原点逆时针旋转 $\varphi$，长度不变。因此 $e^{i\theta}$ 是单位圆上的点，$z\mapsto e^{i\varphi}z$ 是纯旋转，这正是复数的三角形式在几何题里好用的原因。

::: tip 四个必须条件反射的值
$e^{i\pi/2}=i$，$e^{i\pi}=-1$，$e^{i3\pi/2}=-i$，$e^{2\pi i}=1$。做题时先把角往这四个位置归约，比查表快得多。
:::

## 三、常用恒等式（都可推导）

::: island FormulaGrid {"items":[{"label":"二倍角（实部）","tex":"\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta"},{"label":"二倍角（虚部）","tex":"\\sin2\\theta=2\\sin\\theta\\cos\\theta"},{"label":"平方降幂","tex":"\\cos^2\\theta=\\frac{1+\\cos2\\theta}{2}"},{"label":"平方降幂","tex":"\\sin^2\\theta=\\frac{1-\\cos2\\theta}{2}"},{"label":"三倍角","tex":"\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta"},{"label":"三倍角","tex":"\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta"},{"label":"积化和差","tex":"e^{i\\alpha}e^{i\\beta}=e^{i(\\alpha+\\beta)}"},{"label":"和差化积","tex":"\\cos\\alpha\\cos\\beta=\\frac{\\cos(\\alpha+\\beta)+\\cos(\\alpha-\\beta)}{2}"}]}
:::

记忆方式：把 $e^{i\theta}$ 展开成幂级数，实部自动给出 $\cos$ 的级数、虚部给出 $\sin$ 的级数；把 $(\cos\theta+i\sin\theta)^n$ 展开，实部与虚部分别就是 $n$ 倍角公式。

## 四、例题与详解

::: island Example {"index":1,"title":"用二项式推三倍角","problem":"用欧拉公式证明 $\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta$。","steps":["左边写成指数：$e^{i3\\theta}=(e^{i\\theta})^3=(\\cos\\theta+i\\sin\\theta)^3$。","按二项式展开：$\\cos^3\\theta+3i\\cos^2\\theta\\sin\\theta-3\\cos\\theta\\sin^2\\theta-i\\sin^3\\theta$。","取实部：$\\cos3\\theta=\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta$。","把 $\\sin^2\\theta=1-\\cos^2\\theta$ 代入：$\\cos^3\\theta-3\\cos\\theta+3\\cos^3\\theta$。"],"answer":"$\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta$，同理取虚部得 $\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta$。"}
:::

::: island Example {"index":2,"title":"三次幂降为一次式","problem":"把 $\\sin^3\\theta$ 化成只含 $\\sin\\theta$ 与 $\\sin3\\theta$ 的一次组合。","steps":["代入 $\\sin\\theta=\\dfrac{e^{i\\theta}-e^{-i\\theta}}{2i}$，记 $w=e^{i\\theta}$，则 $\\sin^3\\theta=\\dfrac{(w-w^{-1})^3}{(2i)^3}$。","展开分子：$(w-w^{-1})^3=w^3-3w+3w^{-1}-w^{-3}$。","注意 $(2i)^3=8i^3=-8i$，所以 $\\sin^3\\theta=\\dfrac{w^3-w^{-3}}{-8i}-\\dfrac{3(w-w^{-1})}{-8i}$。","用 $\\dfrac{w^3-w^{-3}}{2i}=\\sin3\\theta$、$\\dfrac{w-w^{-1}}{2i}=\\sin\\theta$ 回代。"],"answer":"$\\sin^3\\theta=\\dfrac{3\\sin\\theta-\\sin3\\theta}{4}$。","note":"同理 $\\cos^3\\theta=\\dfrac{3\\cos\\theta+\\cos3\\theta}{4}$。这类「降幂」是傅里叶级数与三角积分的基本功。"}
:::

::: island Example {"index":3,"title":"整次幂直接归约","problem":"计算 $(1+\\sqrt3 i)^6$。","steps":["求模与主值：$|1+\\sqrt3 i|=\\sqrt{1+3}=2$，点在第一象限，$\\operatorname{Arg}=\\dfrac{\\pi}{3}$。","写成指数形式：$1+\\sqrt3 i=2e^{i\\pi/3}$。","乘方：$(2e^{i\\pi/3})^6=2^6e^{i\\,6\\cdot\\pi/3}=64e^{2\\pi i}$。","归约：$e^{2\\pi i}=1$。"],"answer":"$64$，是一个正实数。","note":"指数形式下「先乘模的幂、再乘角」，两部运算互不干扰，比二项式展开稳定得多。"}
:::

::: island Example {"index":4,"title":"进阶：余弦和的闭式","problem":"求 $S_n=1+\\cos\\theta+\\cos2\\theta+\\cdots+\\cos n\\theta$（$\\theta\\neq2k\\pi$）。","steps":["构造复数和 $\\sum_{k=0}^{n}e^{ik\\theta}$，它的实部正是 $S_n$。","这是公比 $q=e^{i\\theta}$ 的等比数列，和为 $\\dfrac{1-e^{i(n+1)\\theta}}{1-e^{i\\theta}}$。","分子提出 $e^{i(n+1)\\theta/2}$、分母提出 $e^{i\\theta/2}$，用 $e^{ix}-e^{-ix}=2i\\sin x$ 化简，得 $e^{in\\theta/2}\\dfrac{\\sin\\frac{(n+1)\\theta}{2}}{\\sin\\frac{\\theta}{2}}$。","取实部即得结果。"],"answer":"$S_n=\\dfrac{\\sin\\frac{(n+1)\\theta}{2}}{\\sin\\frac{\\theta}{2}}\\cos\\dfrac{n\\theta}{2}$。","note":"「求和看虚部、实部各取所需」是复指数法最典型的用法。"}
:::

### 真题对照：24-25 第 1 题

::: island Example {"index":5,"title":"真题 24-25 · 第 1 题：共轭与实虚部分离","problem":"若 $z^2=(\\bar z)^2$，则必有（　）A. $z=0$　B. $\\operatorname{Re}z=0$　C. $\\operatorname{Im}z=0$　D. $\\operatorname{Re}z\\cdot\\operatorname{Im}z=0$","steps":["移项成平方差：$(z-\\bar z)(z+\\bar z)=0$。","用 $z-\\bar z=2i\\operatorname{Im}z$、$z+\\bar z=2\\operatorname{Re}z$ 翻译。","得 $4i\\operatorname{Re}z\\cdot\\operatorname{Im}z=0$，即 $z$ 在实轴或虚轴上。"],"answer":"D。","note":"代 $z=1$ 与 $z=i$ 可分别排除 B、C；A 漏掉 $z=1$，只有 D 同时容纳两条轴。"}
:::

## 五、易错点

::: warning 三角形式的两个硬性条件
标准形式必须是 $r\ge0$ 且括号内为 $\cos\theta+i\sin\theta$（中间是加号）。$2(\cos\theta-i\sin\theta)$ 不是标准形式，要改写成 $2e^{-i\theta}$，或 $2(\cos(-\theta)+i\sin(-\theta))$。
:::

- 把 $\sin\theta=\dfrac{e^{i\theta}-e^{-i\theta}}{2}$ 的分母 $2i$ 写成 $2$，导致符号全错。
- 求主值时忽略 $r$ 必须非负，把负号塞进括号里。
- 用 $e^{i\theta}$ 相乘时只乘模不乘角，或只乘角不乘模。
- 把 $e^{2\pi i}=1$ 误记成 $e^{2\pi i}=e$。
