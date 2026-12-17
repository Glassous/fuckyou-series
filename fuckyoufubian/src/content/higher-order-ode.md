---
id: higher-order-ode
moduleId: transform
title: 拉普拉斯变换解高阶方程
summary: 三阶及以上的常系数线性方程，用拉普拉斯变换反而更省事：特征根整齐时，像函数只是一个高次分母的倒数，反演只需查表。2023-24 的三阶题就是 $(s+1)^3$ 型。
order: 20
tags:
  - 拉普拉斯变换
  - 高阶方程
  - 初值问题
  - 部分分式
keywords:
  - 拉普拉斯变换
  - 三阶微分方程
  - 重根
  - 部分分式
  - t^n e^{at}
  - 初值问题
  - 反演
goals:
  - 把 $n$ 阶常系数方程连同初值一并变换成代数方程
  - 处理重根型分母 $(s-a)^n$，不靠部分分式硬拆
  - 用查表法把像函数还原成时间函数
relatedIds:
  - laplace-application
  - exam-calc
  - formula-sheet
---
二阶方程用拉普拉斯变换已经比待定系数快；三阶以上更快，因为特征方程一旦出现重根，像函数直接就是一个幂次分母，反演一步到位。真题里 2023-24 的三阶题正是这种送分结构。

## 一、变换方程的四步

::: island Steps {"items":[{"title":"逐项取变换","text":"记 $Y(s)=\\mathcal L[y]$，用 $\\mathcal L[y']=sY-y(0)$、$\\mathcal L[y'']=s^2Y-sy(0)-y'(0)$，三阶再加 $s^3Y-s^2y(0)-sy'(0)-y''(0)$。"},{"title":"代入初值","text":"零初值把含初值的项全部砍掉，只剩 $s^nY$；非零初值必须逐项带上，符号是「减」。"},{"title":"解出 $Y(s)$","text":"得到 $Y(s)=\\dfrac{\\text{右端变换}+\\text{初值多项式}}{\\text{特征多项式}}$。"},{"title":"反演","text":"分母因式分解后查表；重根用 $\\dfrac{1}{(s-a)^n}\\mapsto\\dfrac{t^{n-1}}{(n-1)!}e^{at}$。"}]}
:::

::: island Formula {"tex":"\\mathcal L[y^{(n)}]=s^nY(s)-s^{n-1}y(0)-s^{n-2}y'(0)-\\cdots-y^{(n-1)}(0)","label":"$n$ 阶导数的变换：每降一阶，减一项初值","number":"1.1"}
:::

::: tip 零初值可以「先算右端」
初值全为 $0$ 时，$\mathcal L[\text{左端}]=P(s)Y(s)$，其中 $P$ 就是特征多项式。于是 $Y(s)=\dfrac{\mathcal L[\text{右端}]}{P(s)}$，不必逐项写初值项。
:::

## 二、反演表与重根

| $Y(s)$ | $y(t)$ | 说明 |
| --- | --- | --- |
| $\dfrac{1}{s-a}$ | $e^{at}$ | 单根 |
| $\dfrac{1}{(s-a)^2}$ | $te^{at}$ | 二重根 |
| $\dfrac{1}{(s-a)^3}$ | $\dfrac{t^2}{2}e^{at}$ | 三重根 |
| $\dfrac{n!}{(s-a)^{n+1}}$ | $t^ne^{at}$ | 一般式 |
| $\dfrac{1}{s^2+\omega^2}$ | $\dfrac{\sin\omega t}{\omega}$ | 共轭纯虚根 |
| $\dfrac{s}{s^2+\omega^2}$ | $\cos\omega t$ | 共轭纯虚根 |

::: island Formula {"tex":"Y(s)=\\frac{6}{(s+1)^4}\\ \\Longrightarrow\\ y(t)=6\\cdot\\frac{t^3}{3!}e^{-t}=t^3e^{-t}","label":"三重根配上一次多项式右端：分母直接升到四次","number":"2.1"}
:::

::: warning 重根的部分分式不能只写一项
$\dfrac{1}{(s+1)^3}$ 拆成 $\dfrac{A}{s+1}+\dfrac{B}{(s+1)^2}+\dfrac{C}{(s+1)^3}$ 三项；只写 $\dfrac{A}{s+1}$ 会得到错误的反演。若分母本来就是幂次，直接查表最快。
:::

## 三、例题

::: island Example {"index":1,"title":"三阶重根（23-24 Q17）","problem":"用拉普拉斯变换解 $y'''+3y''+3y'+y=6e^{-t}$，$y(0)=y'(0)=y''(0)=0$。","steps":["左端特征多项式：$s^3+3s^2+3s+1=(s+1)^3$，初值全零，故 $\\mathcal L[\\text{左端}]=(s+1)^3Y$。","右端：$\\mathcal L[6e^{-t}]=\\dfrac{6}{s+1}$。","解出 $Y=\\dfrac{6}{(s+1)^4}$。","查表：$\\dfrac{1}{(s+1)^4}\\mapsto\\dfrac{t^3}{3!}e^{-t}=\\dfrac{t^3}{6}e^{-t}$。","乘系数 $6$：$y(t)=t^3e^{-t}$。"],"answer":"$y(t)=t^3e^{-t}$。","note":"验证：$y(0)=0$，$y'=e^{-t}(3t^2-t^3)$，$y'(0)=0$；$y''=e^{-t}(6t-6t^2+t^3)$，$y''(0)=0$。代回左端 $(s+1)^3$ 的时域形式为 $y'''+3y''+3y'+y=6e^{-t}$，逐项相加正好成立。"}
:::

::: island Example {"index":2,"title":"二阶单根：两个不同实根（21-22 Q17）","problem":"用拉普拉斯变换解 $y''-y=e^{3t}$，$y(0)=y'(0)=0$。","steps":["$(s^2-1)Y=\\dfrac{1}{s-3}$，故 $Y=\\dfrac{1}{(s-3)(s-1)(s+1)}$。","部分分式：$Y=\\dfrac{A}{s-3}+\\dfrac{B}{s-1}+\\dfrac{C}{s+1}$。","遮住法求系数：$A=\\dfrac{1}{(3-1)(3+1)}=\\dfrac18$，$B=\\dfrac{1}{(1-3)(1+1)}=-\\dfrac14$，$C=\\dfrac{1}{(-1-3)(-1-1)}=\\dfrac18$。","逐项反演得 $y=\\dfrac18e^{3t}-\\dfrac14e^{t}+\\dfrac18e^{-t}$。"],"answer":"$y(t)=\\dfrac{e^{3t}}{8}-\\dfrac{e^{t}}{4}+\\dfrac{e^{-t}}{8}$。","note":"代 $t=0$：$\\dfrac18-\\dfrac14+\\dfrac18=0$，满足 $y(0)=0$；求导后代 $0$ 也得 $0$，两个初值都对上，说明部分分式没算错。"}
:::

::: island Example {"index":3,"title":"非零初值的处理","problem":"解 $y''-y=e^{4t}$，$y(0)=1$，$y'(0)=0$。","steps":["变换左端：$s^2Y-s\\cdot1-0-Y=\\dfrac{1}{s-4}$。","整理：$(s^2-1)Y=s+\\dfrac{1}{s-4}$，即 $Y=\\dfrac{s}{s^2-1}+\\dfrac{1}{(s-4)(s^2-1)}$。","第一部分：$\\dfrac{s}{s^2-1}=\\dfrac12\\left(\\dfrac{1}{s-1}+\\dfrac{1}{s+1}\\right)\\mapsto\\cosh t$。","第二部分与 24-25 题相同：$\\mapsto\\dfrac{e^{4t}}{15}-\\dfrac{e^{t}}{6}+\\dfrac{e^{-t}}{10}$。","相加即为解。"],"answer":"$y(t)=\\cosh t+\\dfrac{e^{4t}}{15}-\\dfrac{e^{t}}{6}+\\dfrac{e^{-t}}{10}$。","note":"初值项 $s$ 不是「多余项」：它保证 $y(0)=1$。漏掉它会让解在 $t=0$ 处归零，是最常见的整题失分点。"}
:::

## 四、易错点

- 三阶导数的初值项写错：应为 $s^3Y-s^2y(0)-sy'(0)-y''(0)$，符号全是减。
- 把 $\mathcal L[e^{4t}]$ 写成 $\dfrac{1}{s+4}$，指数符号与分母符号弄反。
- 重根只拆一项，或把 $\dfrac{1}{(s+1)^4}$ 反演成 $\dfrac{t^4}{4!}e^{-t}$（指数差一）。
- 部分分式系数算完不回代检验，导致整题答案偏一个常数。
- 在答案里保留 $s$ 或写出 $Y(s)$ 就停笔，忘记最后一步反演。
