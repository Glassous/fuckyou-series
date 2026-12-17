---
id: argument-principal
moduleId: basics
title: 辐角主值
summary: 把无穷多个辐角收束为 (-π, π] 内的唯一值。它是三角形式、乘方与开方运算的入口，也是象限判定类题目最容易失分的地方。
order: 0
tags:
  - 复数的表示
  - 象限判定
keywords:
  - Arg
  - arg z
  - 主值
  - 辐角
  - 象限
  - arctan
  - 负实轴
goals:
  - 准确区分多值辐角 $\arg z$ 与主值 $\operatorname{Arg} z$
  - 按象限与坐标轴快速写出主值，避免差 $\pi$ 的错误
  - 用辐角加法性质处理乘法、除法与乘方的角度
relatedIds:
  - sin-cos-euler
  - complex-power
---
同一个方向可以对应无穷多个角：转一圈回来还是它。因此做题时必须区分「辐角」这个多值集合与「辐角主值」这个唯一确定的值——绝大多数失分都来自这两者的混用。

## 一、从几何出发：辐角是什么

把 $z=x+iy$ 画成复平面上的点 $(x,y)$，它到原点的连线与正实轴的夹角就是辐角。长度 $r=|z|=\sqrt{x^2+y^2}$ 唯一，夹角却不唯一：$\theta$ 与 $\theta+2k\pi$ 指向同一方向。

::: island Formula {"tex":"z=x+iy=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta},\\qquad r=|z|","label":"三角形式与指数形式","number":"1.1"}
:::

::: key 两个概念
多值辐角 $\arg z=\theta+2k\pi\ (k\in\mathbb{Z})$；主值 $\operatorname{Arg} z\in(-\pi,\pi]$，且 $\arg z=\operatorname{Arg} z+2k\pi$。约定 $z=0$ 的辐角无意义。
:::

## 二、四个象限的主值公式

注意到 $\arctan\dfrac{y}{x}$ 的值域是 $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$，只覆盖右半平面，所以左半平面必须做 $\pm\pi$ 修正。

| 点的位置 | 主值范围 | $\operatorname{Arg} z$ |
| --- | --- | --- |
| 第一象限 $x>0,y>0$ | $(0,\pi/2)$ | $\arctan\dfrac{y}{x}$ |
| 第二象限 $x<0,y>0$ | $(\pi/2,\pi)$ | $\arctan\dfrac{y}{x}+\pi$ |
| 第三象限 $x<0,y<0$ | $(-\pi,-\pi/2)$ | $\arctan\dfrac{y}{x}-\pi$ |
| 第四象限 $x>0,y<0$ | $(-\pi/2,0)$ | $\arctan\dfrac{y}{x}$ |
| 正实轴 $x>0,y=0$ | $0$ | $0$ |
| 负实轴 $x<0,y=0$ | 右端点 | $\pi$ |
| 正虚轴 $x=0,y>0$ | $\pi/2$ | $\dfrac{\pi}{2}$ |
| 负虚轴 $x=0,y<0$ | $-\pi/2$ | $-\dfrac{\pi}{2}$ |

::: tip 两步法
先用 $\arctan(y/x)$ 求参考角，再判断点是否落在左半平面：是就 $pm\pi$ 修正，使结果落进 $(-\pi,\pi]$。坐标轴上的点直接看轴，不要套公式。
:::

## 三、辐角的运算性质

- $\arg(z_1z_2)=\arg z_1+\arg z_2\ (\mathrm{mod}\ 2\pi)$：乘法等于模相乘、角相加。
- $\arg\dfrac{z_1}{z_2}=\arg z_1-\arg z_2\ (\mathrm{mod}\ 2\pi)$。
- $\arg(z^n)=n\arg z\ (\mathrm{mod}\ 2\pi)$：乘方把角度「翻倍」。
- $\arg\bar z=-\arg z$（$z$ 不在负实轴上），共轭是镜像。
- $\arg(-z)=\arg z\pm\pi$：乘 $-1$ 相当于旋转 $\pi$。

::: key 多值等式与单值等式
上面这些等式对多值辐角严格成立；对主值只在模 $2\pi$ 的意义下成立。求出主值之和后必须归约回 $(-\pi,\pi]$，不能直接当答案。
:::

## 四、例题与详解

::: island Example {"index":1,"title":"第二象限的典型角","problem":"求 $z=-1+\\sqrt{3}i$ 的模与辐角主值，并写成三角形式。","steps":["定位：$x=-1<0,\\ y=\\sqrt{3}>0$，点在第二象限。","算模：$r=\\sqrt{(-1)^2+(\\sqrt{3})^2}=2$。","算参考角：$\\arctan\\dfrac{\\sqrt{3}}{1}=\\dfrac{\\pi}{3}$。","第二象限加 $\\pi$：$\\operatorname{Arg} z=\\pi-\\dfrac{\\pi}{3}=\\dfrac{2\\pi}{3}$。"],"answer":"$|z|=2$，$\\operatorname{Arg} z=\\dfrac{2\\pi}{3}$，故 $z=2\\left(\\cos\\dfrac{2\\pi}{3}+i\\sin\\dfrac{2\\pi}{3}\\right)=2e^{2\\pi i/3}$。","note":"若直接用 $\\arctan(-\\sqrt{3})=-\\dfrac{\\pi}{3}$ 再加 $\\pi$，得到同一个 $\\dfrac{2\\pi}{3}$，两条路径等价。"}
:::

::: island Example {"index":2,"title":"第三象限与反三角表示","problem":"求 $z=-3-4i$ 的辐角主值（保留反三角形式并给出近似值）。","steps":["定位：$x<0,y<0$，第三象限，主值应为负角。","算模：$r=\\sqrt{9+16}=5$，参考角 $\\arctan\\dfrac{4}{3}\\approx0.9273$。","第三象限取负：$\\operatorname{Arg} z=-\\pi+\\arctan\\dfrac{4}{3}$。","数值：$-3.1416+0.9273\\approx-2.2143$，即约 $-126.87^\\circ$。"],"answer":"$\\operatorname{Arg} z=-\\pi+\\arctan\\dfrac{4}{3}\\approx-2.214$。","note":"写成 $\\pi+\\arctan\\dfrac{4}{3}\\approx3.785$ 就冲出了 $(-\\pi,\\pi]$，是最常见的错误答案。"}
:::

::: island Example {"index":3,"title":"由辐角反求复数","problem":"已知 $|z|=4$，$\\operatorname{Arg} z=\\dfrac{2\\pi}{3}$，求 $z$ 的代数形式。","steps":["写指数形式：$z=4e^{2\\pi i/3}$。","展开三角函数：$\\cos\\dfrac{2\\pi}{3}=-\\dfrac12$，$\\sin\\dfrac{2\\pi}{3}=\\dfrac{\\sqrt3}{2}$。","相乘：$z=4\\left(-\\dfrac12+\\dfrac{\\sqrt3}{2}i\\right)$。"],"answer":"$z=-2+2\\sqrt3\\,i$。"}
:::

::: island Example {"index":4,"title":"坐标轴上的三个特例","problem":"求 $\\operatorname{Arg}(-5)$、$\\operatorname{Arg}(-5i)$ 与 $\\operatorname{Arg}(-1-i)$。","steps":["$-5$ 在负实轴上，落在主值区间的右端点：$\\operatorname{Arg}(-5)=\\pi$。","$-5i$ 在负虚轴上：$\\operatorname{Arg}(-5i)=-\\dfrac{\\pi}{2}$。","$-1-i$ 在第三象限：$\\arctan\\dfrac{-1}{-1}=\\dfrac{\\pi}{4}$，再减 $\\pi$ 得 $-\\dfrac{3\\pi}{4}$。"],"answer":"$\\pi$，$-\\dfrac{\\pi}{2}$，$-\\dfrac{3\\pi}{4}$。","note":"负实轴是主值区间的「接缝」：$operatorname{Arg}$ 在这里从 $-pi$ 跳到 $pi$，这个不连续正是后面讨论支点与割线的起点。"}
:::

### 真题对照：三年第 6 题

::: island Example {"index":5,"title":"真题 24-25 · 第 6 题：幂次化简后取主值","problem":"设 $z=i^{50}+i^{49}$，求其辐角主值。","steps":["按周期 $4$ 降幂：$i^{50}=i^{4\\times12+2}=i^2=-1$，$i^{49}=i^{4\\times12+1}=i$。","合并：$z=-1+i$，位于第二象限。","模 $\\sqrt2$，参考角 $\\dfrac{\\pi}{4}$，第二象限取 $\\pi-\\dfrac{\\pi}{4}$。"],"answer":"$\\dfrac{3\\pi}{4}$。","note":"先化简再判象限，比把 $i^{50}$ 当成 $1$ 硬算稳；结果必须落在 $(-\\pi,\\pi]$。"}
:::

::: island Example {"index":6,"title":"真题 23-24 · 第 6 题：第一象限直接写","problem":"求复数 $z=1+\\sqrt3 i$ 的辐角主值。","steps":["定位：$x>0,y>0$，第一象限，主值取 $\\arctan\\dfrac yx$。","$\\tan\\theta=\\sqrt3$，故 $\\theta=\\dfrac{\\pi}{3}$。"],"answer":"$\\dfrac{\\pi}{3}$。","note":"题目没说单位时一律写弧度；$60^\\circ$ 与 $\\dfrac{\\pi}{3}$ 不能混着写。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 6 题：正虚轴","problem":"求复数 $z=5i$ 的辐角主值。","steps":["$\\operatorname{Re}z=0$，$\\operatorname{Im}z=5>0$，落在正虚轴。","正虚轴对应 $\\dfrac{\\pi}{2}$。"],"answer":"$\\dfrac{\\pi}{2}$。","note":"纯虚数不要套 $\\arctan\\dfrac yx$（分母为 $0$），直接看轴：正虚轴 $\\dfrac{\\pi}{2}$，负虚轴 $-\\dfrac{\\pi}{2}$。"}
:::

## 五、易错清单

::: warning 区间约定要统一
本课程统一取 $(-\pi,\pi]$。部分教材取 $[0,2\pi)$，此时第四象限的主值要加 $2\pi$。考试时按老师给出的约定作答，别把两套标准混在一份卷子上。
:::

- 把 $\operatorname{Arg} z$ 写成多值形式（漏掉单值性）。
- 只对 $y/x$ 取反正切、不看象限，导致第二象限答案少了 $\pi$。
- 主值相加后忘记归约：如 $\dfrac{3\pi}{4}+\dfrac{3\pi}{4}=\dfrac{3\pi}{2}$，应写成 $-\dfrac{\pi}{2}$。
- 误以为 $\operatorname{Arg}(-a)=\pi$ 对所有实数 $a>0$ 都是「主值为正」而忽略区间右端点闭合。
- 把 $z=0$ 也说成辐角为 $0$。
