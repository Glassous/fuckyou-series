---
id: delta-fourier
moduleId: transform
title: δ 函数与广义傅里叶变换
summary: 普通函数做傅里叶变换时，常数、正弦、冲激这些「不收敛」的对象只能用 $\delta$ 函数表示。三年真题的第 16 题都落在这里，考法固定：要么正变换，要么逆变换。
order: 18
tags:
  - δ 函数
  - 傅里叶变换
  - 广义函数
  - 冲激
keywords:
  - δ函数
  - 冲激函数
  - 傅里叶变换
  - 逆变换
  - 2πδ(ω)
  - e^{iω_0t}
  - 筛选性质
goals:
  - 写出 $\delta$ 函数的定义式与三条常用性质
  - 记住 $1$、$e^{i\omega_0t}$、$\delta(t-t_0)$ 三类广义傅里叶变换对
  - 完成真题里的正变换与逆变换，并把 $2\pi$ 放在正确位置
relatedIds:
  - fourier-transform
  - laplace-application
  - exam-calc
---
前三年的计算题第 16 题形式不同、本质相同：给一个含 $\delta$ 的式子求正变换，或给一个含 $\delta$ 的频谱求逆变换。这类题只有两个失分点——变压器约定，以及 $2\pi$ 记在谁头上。

::: key 全书统一约定
正变换 $F(\omega)=\displaystyle\int_{-\infty}^{+\infty}f(t)e^{-i\omega t}\,dt$，逆变换 $f(t)=\dfrac{1}{2\pi}\displaystyle\int_{-\infty}^{+\infty}F(\omega)e^{i\omega t}\,d\omega$。在这套约定下 $\mathcal F[1]=2\pi\delta(\omega)$，系数 $2\pi$ 恒在常数一侧，不在指数上。
:::

## 一、$\delta$ 函数的定义与性质

$\delta(t)$ 不是普通函数，而是按「对测试函数的作用」定义的广义函数：它把 $\varphi$ 在 $0$ 处的值筛出来。

::: island Formula {"tex":"\\int_{-\\infty}^{+\\infty}\\delta(t)\\varphi(t)\\,dt=\\varphi(0),\\qquad \\int_{-\\infty}^{+\\infty}\\delta(t-t_0)\\varphi(t)\\,dt=\\varphi(t_0)","label":"筛选性质（定义式）：只取 $t=t_0$ 一点的值","number":"1.1"}
:::

::: island FormulaGrid {"items":[{"label":"归一化","tex":"\\int_{-\\infty}^{+\\infty}\\delta(t)\\,dt=1"},{"label":"偶函数","tex":"\\delta(-t)=\\delta(t)"},{"label":"缩放","tex":"\\delta(at)=\\frac{1}{|a|}\\delta(t)"},{"label":"与函数相乘","tex":"f(t)\\delta(t-t_0)=f(t_0)\\delta(t-t_0)"}]}
:::

::: tip 算积分时只做一件事
看到 $\displaystyle\int \delta(\cdot)\,e^{i\omega t}\,d\omega$，先找 $\delta$ 的零点，把被积函数在零点取值，$\delta$ 就消失了。真题里的逆变换全是这一步。
:::

## 二、三类基本变换对

| $f(t)$ | $F(\omega)$ | 怎么记 |
| --- | --- | --- |
| $\delta(t)$ | $1$ | 冲激含全频，幅度为 1 |
| $\delta(t-t_0)$ | $e^{-i\omega t_0}$ | 时移只改相位 |
| $1$ | $2\pi\delta(\omega)$ | 直流只在零频 |
| $e^{i\omega_0t}$ | $2\pi\delta(\omega-\omega_0)$ | 单频搬移 |
| $\cos\omega_0t$ | $\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$ | 两个对称峰 |
| $e^{-at}u(t)$ | $\dfrac{1}{a+i\omega}$ | 因果指数衰减 |
| $u(t)$ | $\dfrac{1}{i\omega}+\pi\delta(\omega)$ | 阶跃的广义变换 |

::: island Formula {"tex":"\\mathcal F\\big[e^{i\\omega_0t}\\big]=\\int e^{i\\omega_0t}e^{-i\\omega t}dt=\\int e^{-i(\\omega-\\omega_0)t}dt=2\\pi\\delta(\\omega-\\omega_0)","label":"单频信号的变换：把 $2\\pi\\delta(0)$ 理解成「频率对上了」","number":"2.1"}
:::

::: warning $2\pi$ 的位置
$\mathcal F[1]=2\pi\delta(\omega)$，而 $\mathcal F[\delta(t)]=1$。两者互为逆变换，$2\pi$ 永远跟着「常数」走。写成 $\mathcal F[1]=\delta(\omega)$ 就会被扣掉整个常数项。
:::

## 三、求逆变换

逆变换按定义做一次积分，$\delta$ 的筛选性质会把积分变成代值。注意积分变量是 $\omega$，结果里的自变量是 $t$。

::: island Formula {"tex":"f(t)=\\frac{1}{2\\pi}\\int F(\\omega)e^{i\\omega t}\\,d\\omega","label":"逆变换：$\\delta(\\omega-\\omega_0)$ 直接给出 $\\dfrac{1}{2\\pi}e^{i\\omega_0t}$","number":"3.1"}
:::

::: island Example {"index":1,"title":"冲激频谱的逆变换（24-25 Q16）","problem":"求 $F(\\omega)=\\delta(\\omega-1)$ 的傅里叶逆变换。","steps":["代入逆变换定义：$f(t)=\\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\infty}^{+\\infty}\\delta(\\omega-1)e^{i\\omega t}\\,d\\omega$。","$\\delta(\\omega-1)$ 的零点为 $\\omega=1$，把 $e^{i\\omega t}$ 在 $\\omega=1$ 取值得 $e^{it}$。","剩余系数为 $\\dfrac1{2\\pi}$，故 $f(t)=\\dfrac{1}{2\\pi}e^{it}$。"],"answer":"$f(t)=\\dfrac{1}{2\\pi}e^{it}$。","note":"常见错误是漏掉 $\\dfrac1{2\\pi}$，直接写 $e^{it}$。检验办法：再正变换一次，$\\mathcal F\\left[\\dfrac{1}{2\\pi}e^{it}\\right]=\\dfrac{1}{2\\pi}\\cdot2\\pi\\delta(\\omega-1)=\\delta(\\omega-1)$，正好还原。"}
:::

::: island Example {"index":2,"title":"冲激加复指数（23-24 Q16）","problem":"求 $f(t)=\\delta(t)+e^{it}$ 的傅里叶变换。","steps":["变换是线性的，拆成两项。","$\\mathcal F[\\delta(t)]=1$。","$e^{it}$ 是 $\\omega_0=1$ 的单频信号，$\\mathcal F[e^{it}]=2\\pi\\delta(\\omega-1)$。","相加：$F(\\omega)=1+2\\pi\\delta(\\omega-1)$。"],"answer":"$F(\\omega)=1+2\\pi\\delta(\\omega-1)$。","note":"$1$ 与 $2\\pi\\delta(\\omega-1)$ 不能合并，前者是连续谱，后者是集中在一个频点的冲激。"}
:::

::: island Example {"index":3,"title":"常数加冲激（21-22 Q16）","problem":"求 $f(t)=3+2\\pi\\delta(t)$ 的傅里叶变换。","steps":["拆项：$\\mathcal F[3]=3\\cdot2\\pi\\delta(\\omega)=6\\pi\\delta(\\omega)$。","$\\mathcal F[2\\pi\\delta(t)]=2\\pi\\cdot1=2\\pi$。","相加得 $F(\\omega)=6\\pi\\delta(\\omega)+2\\pi$。"],"answer":"$F(\\omega)=2\\pi+6\\pi\\delta(\\omega)$。","note":"把 $2\\pi$ 写在 $\\delta$ 里面会得到 $\\mathcal F[3]=2\\pi\\cdot3\\delta(\\omega)$ 之外的形式，数值全错；这类题一写完就用「常数项对应 $\\delta$」自查。"}
:::

## 四、常见变形与运算性质

::: island FormulaGrid {"items":[{"label":"线性","tex":"\\mathcal F[af+bg]=a\\mathcal F[f]+b\\mathcal F[g]"},{"label":"时移","tex":"\\mathcal F[f(t-t_0)]=e^{-i\\omega t_0}F(\\omega)"},{"label":"频移","tex":"\\mathcal F[e^{i\\omega_0t}f(t)]=F(\\omega-\\omega_0)"},{"label":"求导","tex":"\\mathcal F[f'(t)]=i\\omega F(\\omega)"},{"label":"乘 $t$","tex":"\\mathcal F[tf(t)]=i\\frac{d}{d\\omega}F(\\omega)"},{"label":"卷积","tex":"\\mathcal F[f*g]=F(\\omega)G(\\omega)"}]}
:::

真题只考定义式，但选择题偶尔用性质走捷径。比如求 $\mathcal F[\delta(t-2)]$，不必积分，直接由时移得 $e^{-2i\omega}$。

## 五、易错点

- 逆变换漏乘 $\dfrac{1}{2\pi}$，或把 $\dfrac1{2\pi}$ 乘到结果外面的常数上。
- 把 $\mathcal F[1]$ 写成 $\delta(\omega)$，漏掉 $2\pi$。
- 把 $\delta(\omega-1)$ 当成 $\delta(\omega)-1$，或把 $e^{i\omega t}$ 里的 $\omega$ 与 $t$ 弄反。
- 写 $\mathcal F[e^{it}]=2\pi\delta(\omega+1)$：频移方向搞反，$e^{i\omega_0t}$ 对应 $\delta(\omega-\omega_0)$。
- 结果里留下未消去的积分号，说明没有用筛选性质代值。
