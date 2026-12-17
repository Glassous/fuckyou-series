---
id: fourier-transform
moduleId: transform
title: 傅里叶变换
summary: $F(\omega)=\int_{-\infty}^{\infty}f(t)e^{-i\omega t}dt$ 把时间信号拆成不同频率的复指数。时移、尺度、微分、卷积四条性质，几乎覆盖所有考题。
order: 17
tags:
  - 傅里叶变换
  - 频谱
  - 卷积
keywords:
  - Fourier
  - 傅里叶
  - F(ω)
  - 频谱
  - 时移
  - 频移
  - 卷积
  - 矩形脉冲
  - sinc
  - δ函数
goals:
  - 写出傅里叶变换与逆变换，并说明 $\dfrac1{2\pi}$ 的位置
  - 用定义直接计算矩形脉冲与双边指数信号的频谱
  - 灵活使用时移、尺度、微分与卷积性质，而不是每次积回去
relatedIds:
  - laplace-application
  - complex-power
  - residue-theorem
---
傅里叶变换回答一个朴素的问题：一个信号里各频率成分各有多少？做法是把 $f(t)$ 投影到每个 $e^{i\omega t}$ 上，投影系数就是频谱 $F(\omega)$。复指数在这里不是技巧，而是「频率的坐标轴」。

## 一、定义与逆变换

::: island Formula {"tex":"F(\\omega)=\\int_{-\\infty}^{+\\infty}f(t)\\,e^{-i\\omega t}\\,dt,\\qquad f(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{+\\infty}F(\\omega)\\,e^{i\\omega t}\\,d\\omega","label":"傅里叶变换与逆变换（本课程约定）","number":"1.1"}
:::

::: warning 符号约定因教材而异
有的书用 $e^{i\omega t}$ 做正变换，把 $\dfrac1{2\pi}$ 放在正变换前，或用 $\dfrac1{\sqrt{2\pi}}$ 对称分配。做题时先看题目约定，性质公式的符号随之改变。
:::

存在性：若 $f$ 在 $(-\infty,\infty)$ 上绝对可积且分段光滑，则变换存在，且逆变换在连续点收敛到 $f(t)$。$\delta$ 函数、常数等不满足绝对可积，需要广义函数意义下的变换。

## 二、性质

::: island Table {"head":["性质","时域","频域"],"rows":[["线性","$af+bg$","$aF+bG$"],["时移","$f(t-t_0)$","$e^{-i\\omega t_0}F(\\omega)$"],["频移","$e^{i\\omega_0t}f(t)$","$F(\\omega-\\omega_0)$"],["尺度","$f(at)$","$\\dfrac{1}{|a|}F\\!\\left(\\dfrac{\\omega}{a}\\right)$"],["微分","$f^{(n)}(t)$","$(i\\omega)^nF(\\omega)$"],["卷积","$f*g$","$F(\\omega)G(\\omega)$"],["乘积","$f(t)g(t)$","$\\dfrac{1}{2\\pi}(F*G)(\\omega)$"]]}
:::

::: key 两条最常用
时移只改相位、不改幅度（$|e^{-i\omega t_0}|=1$）；卷积在频域变乘法。前者用于「延迟不改变频谱形状」，后者用于把卷积方程变成代数方程。
:::

## 三、常见变换对

::: island FormulaGrid {"items":[{"label":"单边指数","tex":"e^{-at}u(t)\\ \\longleftrightarrow\\ \\frac{1}{a+i\\omega},\\ a>0"},{"label":"双边指数","tex":"e^{-a|t|}\\ \\longleftrightarrow\\ \\frac{2a}{a^2+\\omega^2},\\ a>0"},{"label":"矩形脉冲","tex":"\\mathbf{1}_{[-\\tau,\\tau]}(t)\\ \\longleftrightarrow\\ \\frac{2\\sin\\omega\\tau}{\\omega}"},{"label":"冲激","tex":"\\delta(t)\\ \\longleftrightarrow\\ 1"},{"label":"常数","tex":"1\\ \\longleftrightarrow\\ 2\\pi\\delta(\\omega)"},{"label":"余弦","tex":"\\cos\\omega_0t\\ \\longleftrightarrow\\ \\pi\\big[\\delta(\\omega-\\omega_0)+\\delta(\\omega+\\omega_0)\\big]"},{"label":"高斯","tex":"e^{-t^2/2}\\ \\longleftrightarrow\\ \\sqrt{2\\pi}\\,e^{-\\omega^2/2}"},{"label":"Parseval","tex":"\\int|f(t)|^2dt=\\frac{1}{2\\pi}\\int|F(\\omega)|^2d\\omega"}]}
:::

## 四、例题与详解

::: island Example {"index":1,"title":"矩形脉冲的频谱","problem":"设 $f(t)=1\\ (|t|<\\tau)$，其余为 $0$，求 $F(\\omega)$ 并讨论 $\\omega\\to0$ 的极限。","steps":["按定义积分：$F(\\omega)=\\int_{-\\tau}^{\\tau}e^{-i\\omega t}dt$。","积分得 $\\left[\\dfrac{e^{-i\\omega t}}{-i\\omega}\\right]_{-\\tau}^{\\tau}$，即 $\\dfrac{e^{-i\\omega\\tau}-e^{i\\omega\\tau}}{-i\\omega}$。","用欧拉公式：$e^{-i\\omega\\tau}-e^{i\\omega\\tau}=-2i\\sin\\omega\\tau$，故 $F=\\dfrac{2\\sin\\omega\\tau}{\\omega}$。","$\\omega\\to0$ 时 $\\dfrac{\\sin\\omega\\tau}{\\omega}\\to\\tau$，故 $F(0)=2\\tau$，恰为脉冲面积。"],"answer":"$F(\\omega)=\\dfrac{2\\sin\\omega\\tau}{\\omega}$（$\\omega\\neq0$），$F(0)=2\\tau$。","note":"这是 sinc 型频谱：脉冲越窄，主瓣越宽，体现「时域压缩、频域展宽」。"}
:::

::: island Example {"index":2,"title":"双边指数信号","problem":"求 $f(t)=e^{-a|t|}\\ (a>0)$ 的傅里叶变换。","steps":["按 $t<0$ 与 $t>0$ 拆积分：$\\int_{-\\infty}^{0}e^{at}e^{-i\\omega t}dt+\\int_{0}^{\\infty}e^{-at}e^{-i\\omega t}dt$。","第一项：$\\int_{-\\infty}^{0}e^{(a-i\\omega)t}dt=\\dfrac{1}{a-i\\omega}$。","第二项：$\\int_{0}^{\\infty}e^{-(a+i\\omega)t}dt=\\dfrac{1}{a+i\\omega}$。","合并：$\\dfrac{1}{a-i\\omega}+\\dfrac{1}{a+i\\omega}=\\dfrac{2a}{a^2+\\omega^2}$。"],"answer":"$F(\\omega)=\\dfrac{2a}{a^2+\\omega^2}$，是实偶函数（因为 $f$ 是实偶函数）。","note":"实偶信号的频谱为实偶函数；实奇信号的频谱为纯虚奇函数。可用来自检。"}
:::

::: island Example {"index":3,"title":"用性质避免积分","problem":"求 $f(t)=e^{-a|t-t_0|}$ 的傅里叶变换。","steps":["识别：$f(t)=g(t-t_0)$，其中 $g(t)=e^{-a|t|}$。","已知 $G(\\omega)=\\dfrac{2a}{a^2+\\omega^2}$。","用时间平移性质：$F(\\omega)=e^{-i\\omega t_0}G(\\omega)$。"],"answer":"$F(\\omega)=\\dfrac{2a\\,e^{-i\\omega t_0}}{a^2+\\omega^2}$。","note":"平移不改变 $|F|$，只引入线性相位——这正是「延迟不影响频谱幅度」的数学表达。"}
:::

::: island Example {"index":4,"title":"用微分性质求变换","problem":"已知 $\\mathcal{F}[e^{-at}u(t)]=\\dfrac{1}{a+i\\omega}$，求 $f(t)=te^{-at}u(t)$ 的变换（$a>0$）。","steps":["对频域求导：$\\dfrac{d}{d\\omega}\\left(\\dfrac{1}{a+i\\omega}\\right)=\\dfrac{-i}{(a+i\\omega)^2}$。","利用 $\\mathcal{F}[tf(t)]=i\\dfrac{d}{d\\omega}F(\\omega)$。","故 $\\mathcal{F}[te^{-at}u(t)]=i\\cdot\\dfrac{-i}{(a+i\\omega)^2}=\\dfrac{1}{(a+i\\omega)^2}$。"],"answer":"$F(\\omega)=\\dfrac{1}{(a+i\\omega)^2}$。","note":"这条性质与拉普拉斯变换的 $\\mathcal{L}[tf(t)]=-F'(s)$ 是同一件事，只是变量名不同。"}
:::

### 真题对照：三年第 16 题

::: island Example {"index":5,"title":"真题 24-25 · 第 16 题：冲激频谱的逆变换","problem":"求 $F(\\omega)=\\delta(\\omega-1)$ 的傅里叶逆变换。","steps":["$f(t)=\\dfrac{1}{2\\pi}\\displaystyle\\int\\delta(\\omega-1)e^{i\\omega t}d\\omega$。","由筛选性质取 $\\omega=1$：$f(t)=\\dfrac{1}{2\\pi}e^{it}$。"],"answer":"$f(t)=\\dfrac{1}{2\\pi}e^{it}$。","note":"逆变换前的 $\\dfrac{1}{2\\pi}$ 不能漏；正变换回去正好还原 $\\delta(\\omega-1)$。"}
:::

::: island Example {"index":6,"title":"真题 23-24 · 第 16 题：冲激加单频","problem":"求 $f(t)=\\delta(t)+e^{it}$ 的傅里叶变换。","steps":["$\\mathcal F[\\delta(t)]=1$。","$\\mathcal F[e^{it}]=2\\pi\\delta(\\omega-1)$。","相加：$F(\\omega)=1+2\\pi\\delta(\\omega-1)$。"],"answer":"$F(\\omega)=1+2\\pi\\delta(\\omega-1)$。","note":"单频项落在 $\\omega=1$ 而非 $\\omega=-1$；两项一个是连续谱、一个是冲激，不能合并。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 16 题：常数加冲激","problem":"求 $f(t)=3+2\\pi\\delta(t)$ 的傅里叶变换。","steps":["$\\mathcal F[3]=3\\cdot2\\pi\\delta(\\omega)=6\\pi\\delta(\\omega)$。","$\\mathcal F[2\\pi\\delta(t)]=2\\pi$。"],"answer":"$F(\\omega)=2\\pi+6\\pi\\delta(\\omega)$。","note":"两个 $2\\pi$ 的来源不同：一个来自 $\\mathcal F[1]$，一个来自冲激前的系数。"}
:::

## 五、易错点

- 正逆变换的指数符号写反，或漏掉逆变换前的 $\dfrac1{2\pi}$。
- 把时移因子写成 $e^{i\omega t_0}$（约定不同会连带符号变化，务必统一）。
- 矩形脉冲在 $\omega=0$ 处直接用 $\dfrac{\sin\omega\tau}{\omega}$ 得出 $0/0$，未取极限。
- 对不满足绝对可积的信号直接套积分定义（应使用广义函数）。
- 卷积定理里漏掉 $\dfrac1{2\pi}$（乘积的变换才有，卷积没有）。
