---
id: laplace-application
moduleId: transform
title: 拉普拉斯变换的应用
summary: 拉普拉斯变换把 $t$ 域的微分方程变成 $s$ 域的代数方程，再用部分分式反演回时域。初值自动进入方程，是解 ODE 与电路暂态问题的主力工具。
order: 19
tags:
  - 拉普拉斯变换
  - 解微分方程
  - 反演
keywords:
  - Laplace
  - 拉普拉斯
  - F(s)
  - s域
  - 微分方程
  - 部分分式
  - 初值定理
  - 终值定理
goals:
  - 写出常用信号的拉氏变换并确定收敛域
  - 用微分性质把含初值的 ODE 化为代数方程
  - 用部分分式与位移定理完成反演，得到时域解
relatedIds:
  - fourier-transform
  - mapping-basics
  - residue-theorem
---
拉普拉斯变换可以理解为「先把信号乘一个衰减因子，再做傅里叶变换」。这个衰减因子让很多不满足绝对可积的信号也能变换，代价是只在半边平面收敛。工程上用它解 ODE，流程固定、几乎不会卡住。

## 一、定义与收敛域

::: island Formula {"tex":"F(s)=\\int_{0}^{+\\infty}f(t)\\,e^{-st}\\,dt,\\qquad s=\\sigma+i\\omega","label":"单边拉普拉斯变换（只取 $t\\ge0$ 的部分）","number":"1.1"}
:::

收敛域是一个右半平面 $\operatorname{Re}s>\sigma_0$，$\sigma_0$ 由 $f$ 的增长阶决定。例如 $e^{at}$ 的收敛域是 $\operatorname{Re}s>a$。变换表达式相同而收敛域不同，对应不同的时域信号，因此严格来说要写「变换 + 收敛域」。

::: key 与傅里叶变换的关系
$F(s)=\mathcal{F}\left[f(t)u(t)e^{-\sigma t}\right]\Big|_{s=\sigma+i\omega}$。即：先截断到 $t\ge0$，再乘指数衰减，再做傅里叶变换。这也是 $F(s)$ 在虚轴上取值的物理含义。
:::

## 二、核心性质

| 性质 | 时域 | $s$ 域 |
| --- | --- | --- |
| 线性 | $af+bg$ | $aF+bG$ |
| 一阶导 | $f'(t)$ | $sF(s)-f(0)$ |
| 二阶导 | $f''(t)$ | $s^2F(s)-sf(0)-f'(0)$ |
| 积分 | $\int_0^tf(\tau)d\tau$ | $\dfrac{F(s)}{s}$ |
| 位移 | $e^{at}f(t)$ | $F(s-a)$ |
| 延迟 | $f(t-t_0)u(t-t_0)$ | $e^{-st_0}F(s)$ |
| 乘 $t$ | $tf(t)$ | $-F'(s)$ |
| 卷积 | $f*g$ | $F(s)G(s)$ |

::: tip 初值自动进场
微分性质里的 $-f(0)$、$-sf(0)-f'(0)$ 就是初值条件。解 ODE 时不需要先求通解再定常数：初值在变换这一步就已经用掉了，这是拉氏变换相对经典解法的最大优势。
:::

## 三、常用变换对与两个定理

::: island FormulaGrid {"items":[{"label":"单位阶跃","tex":"1\\ \\longleftrightarrow\\ \\frac1s"},{"label":"幂函数","tex":"t^n\\ \\longleftrightarrow\\ \\frac{n!}{s^{n+1}}"},{"label":"指数","tex":"e^{at}\\ \\longleftrightarrow\\ \\frac{1}{s-a}"},{"label":"正弦","tex":"\\sin bt\\ \\longleftrightarrow\\ \\frac{b}{s^2+b^2}"},{"label":"余弦","tex":"\\cos bt\\ \\longleftrightarrow\\ \\frac{s}{s^2+b^2}"},{"label":"衰减正弦","tex":"e^{at}\\sin bt\\ \\longleftrightarrow\\ \\frac{b}{(s-a)^2+b^2}"}]}
:::

::: island Formula {"tex":"\\lim_{s\\to\\infty}sF(s)=f(0^+),\\qquad \\lim_{s\\to0}sF(s)=f(+\\infty)","label":"初值定理与终值定理（终值存在时）","number":"3.1"}
:::

::: warning 终值定理的前提
$sF(s)$ 的极点必须全在左半平面（虚轴上至多允许 $s=0$ 处一阶极点），否则 $f(t)$ 不收敛，终值定理给出错误答案。例如 $\sin t$ 的 $sF=\dfrac{s}{s^2+1}$ 极点在虚轴，终值不存在。
:::

## 四、解微分方程的四步

::: island Steps {"items":[{"title":"取变换","text":"对方程两边做拉氏变换，用微分性质把 $y''$、$y'$ 换成 $s^2Y-sy(0)-y'(0)$ 与 $sY-y(0)$。"},{"title":"解代数方程","text":"把 $Y(s)$ 解出来，整理成有理分式。"},{"title":"部分分式","text":"分母因式分解，拆成 $\\dfrac{A}{s-a}$、$\\dfrac{Bs+C}{(s-a)^2+b^2}$ 等标准块。"},{"title":"查表反演","text":"逐项对应 $e^{at}$、$\\cos bt$、$e^{at}\\sin bt$，写出 $y(t)$ 并注明 $t\\ge0$。"}]}
:::

## 五、例题与详解

::: island Example {"index":1,"title":"二阶齐次方程","problem":"解 $y''-3y'+2y=0$，$y(0)=0$，$y'(0)=1$。","steps":["取变换：$\\left[s^2Y-s\\cdot0-1\\right]-3\\left[sY-0\\right]+2Y=0$。","整理：$(s^2-3s+2)Y=1$，即 $Y=\\dfrac{1}{(s-1)(s-2)}$。","部分分式：$\\dfrac{1}{(s-1)(s-2)}=\\dfrac{1}{s-2}-\\dfrac{1}{s-1}$。","反演：$\\dfrac{1}{s-2}\\leftrightarrow e^{2t}$，$\\dfrac{1}{s-1}\\leftrightarrow e^{t}$。"],"answer":"$y(t)=e^{2t}-e^{t}$，$t\\ge0$。","note":"检验：$y(0)=1-1=0$，$y'(0)=2-1=1$，与初值吻合。"}
:::

::: island Example {"index":2,"title":"一阶非齐次","problem":"解 $y'+y=1$，$y(0)=0$。","steps":["取变换：$(sY-0)+Y=\\dfrac1s$。","解出：$Y=\\dfrac{1}{s(s+1)}$。","部分分式：$\\dfrac{1}{s(s+1)}=\\dfrac1s-\\dfrac{1}{s+1}$。","反演：$1\\leftrightarrow\\dfrac1s$，$e^{-t}\\leftrightarrow\\dfrac{1}{s+1}$。"],"answer":"$y(t)=1-e^{-t}$，$t\\ge0$。","note":"用终值定理校验：$\\lim_{s\\to0}sY=\\lim\\dfrac{1}{s+1}=1$，与 $y(+\\infty)=1$ 一致。"}
:::

::: island Example {"index":3,"title":"配方反演","problem":"求 $F(s)=\\dfrac{s+3}{s^2+4s+13}$ 的逆变换。","steps":["分母配方：$s^2+4s+13=(s+2)^2+9$。","分子凑形：$s+3=(s+2)+1$。","拆分：$F=\\dfrac{s+2}{(s+2)^2+3^2}+\\dfrac{1}{(s+2)^2+3^2}$。","第二项乘 $\\dfrac33$：$=\\dfrac{s+2}{(s+2)^2+9}+\\dfrac13\\cdot\\dfrac{3}{(s+2)^2+9}$。","查表：$\\dfrac{s-a}{(s-a)^2+b^2}\\leftrightarrow e^{at}\\cos bt$，$\\dfrac{b}{(s-a)^2+b^2}\\leftrightarrow e^{at}\\sin bt$。"],"answer":"$f(t)=e^{-2t}\\cos3t+\\dfrac13e^{-2t}\\sin3t$，$t\\ge0$。","note":"配方的目的是凑出 $s-a$ 与 $b$，直接查表；不要试图做部分分式（分母是复根）。"}
:::

::: island Example {"index":4,"title":"带初值的非齐次方程","problem":"解 $y''+y=1$，$y(0)=0$，$y'(0)=0$。","steps":["取变换：方程中无 $y'$ 项，故 $\\left(s^2Y-0-0\\right)+Y=\\dfrac1s$。","解出：$Y=\\dfrac{1}{s(s^2+1)}$。","部分分式：$\\dfrac{1}{s(s^2+1)}=\\dfrac1s-\\dfrac{s}{s^2+1}$。","反演：$\\dfrac1s\\leftrightarrow1$，$\\dfrac{s}{s^2+1}\\leftrightarrow\\cos t$。"],"answer":"$y(t)=1-\\cos t$，$t\\ge0$。","note":"这是无阻尼受迫振动在共振前的稳态响应；若右端为 $\\sin t$，分母会出现 $(s^2+1)^2$，解里出现 $t\\sin t$，即共振。"}
:::

### 真题对照：三年第 17 题

::: island Example {"index":5,"title":"真题 24-25 · 第 17 题：二阶单根","problem":"用拉普拉斯变换解 $y''-y=e^{4t}$，$y(0)=y'(0)=0$。","steps":["$(s^2-1)Y=\\dfrac{1}{s-4}$，故 $Y=\\dfrac{1}{(s-4)(s-1)(s+1)}$。","遮住法：$A=\\dfrac{1}{(4-1)(4+1)}=\\dfrac{1}{15}$，$B=-\\dfrac16$，$C=\\dfrac{1}{10}$。","反演：$y=\\dfrac{e^{4t}}{15}-\\dfrac{e^{t}}{6}+\\dfrac{e^{-t}}{10}$。"],"answer":"$y(t)=\\dfrac{e^{4t}}{15}-\\dfrac{e^{t}}{6}+\\dfrac{e^{-t}}{10}$。","note":"代 $t=0$ 得 $\\dfrac1{15}-\\dfrac16+\\dfrac1{10}=0$，满足零初值；求导后再代也成立。"}
:::

::: island Example {"index":6,"title":"真题 23-24 · 第 17 题：三阶重根","problem":"用拉普拉斯变换解 $y'''+3y''+3y'+y=6e^{-t}$，零初值。","steps":["左端特征多项式 $(s+1)^3$，故 $(s+1)^3Y=\\dfrac{6}{s+1}$。","解得 $Y=\\dfrac{6}{(s+1)^4}$。","$\\dfrac{1}{(s+1)^4}\\mapsto\\dfrac{t^3}{3!}e^{-t}$，故 $y=t^3e^{-t}$。"],"answer":"$y(t)=t^3e^{-t}$。","note":"分母本身就是 $(s+1)$ 的幂，直接查表比拆部分分式快，也不易漏项。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 17 题：换一个右端指数","problem":"用拉普拉斯变换解 $y''-y=e^{3t}$，$y(0)=y'(0)=0$。","steps":["$(s^2-1)Y=\\dfrac{1}{s-3}$，故 $Y=\\dfrac{1}{(s-3)(s-1)(s+1)}$。","遮住法：$A=\\dfrac18$，$B=-\\dfrac14$，$C=\\dfrac18$。","反演：$y=\\dfrac{e^{3t}}{8}-\\dfrac{e^{t}}{4}+\\dfrac{e^{-t}}{8}$。"],"answer":"$y(t)=\\dfrac{e^{3t}}{8}-\\dfrac{e^{t}}{4}+\\dfrac{e^{-t}}{8}$。","note":"与 24-25 题结构相同，只是右端指数从 $4$ 换成 $3$，系数随之改变。"}
:::

## 六、易错点

- 微分性质漏掉初值项，或把 $sf(0)$ 与 $f'(0)$ 的符号写错。
- 反演前不化部分分式，直接对 $\dfrac{1}{(s-1)(s-2)}$ 查表。
- 配方后忘记把分子系数提出（如 $\dfrac{1}{(s+2)^2+9}$ 需乘 $\dfrac13$ 才能用 $\sin$ 公式）。
- 对不满足条件的 $F(s)$ 使用终值定理。
- 忘记标注 $t\ge0$，或把单边变换结果误用于 $t<0$。
