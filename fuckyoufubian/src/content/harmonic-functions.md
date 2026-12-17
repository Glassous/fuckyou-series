---
id: harmonic-functions
moduleId: analytic
title: 调和函数与共轭调和函数
summary: 解析函数的实部与虚部都是调和函数；反过来，在单连通区域里给出一个调和函数，就能配出它的共轭调和函数。三年真题的证明题几乎都踩在这条线上。
order: 6
tags:
  - 调和函数
  - 共轭调和
  - 解析函数
  - 证明题
keywords:
  - 调和函数
  - 共轭调和函数
  - Δu=0
  - CR 方程
  - uv 调和
  - 最大模原理
  - 由 u 求 v
goals:
  - 用 $\Delta u=0$ 判断一个二元函数是不是调和函数
  - 由 $u$ 求出共轭调和函数 $v$，并写出对应的解析函数 $f=u+iv$
  - 证明 $uv$、$u^2-v^2$ 这类组合仍然是调和函数
relatedIds:
  - analytic-properties
  - differentiable-analytic
  - exam-proof
---
解析函数的理论里有一条隐线：只要 $f=u+iv$ 解析，$u$ 与 $v$ 就自动满足拉普拉斯方程。这条线一方面给出判别解析函数的工具，另一方面也是证明题的固定入口——2024-25 的压轴证明题考的就是它。

## 一、调和函数的定义

设 $u(x,y)$ 在区域 $D$ 内有二阶连续偏导数，且处处满足拉普拉斯方程，则称 $u$ 为 $D$ 内的调和函数。

::: island Formula {"tex":"\\Delta u=\\frac{\\partial^2 u}{\\partial x^2}+\\frac{\\partial^2 u}{\\partial y^2}=0","label":"拉普拉斯方程：调和的判据","number":"1.1"}
:::

::: key 只验二阶偏导之和
判断调和不需要求积分、不需要看 CR 方程，只把 $u_{xx}$ 与 $u_{yy}$ 算出来相加。多项式题基本一行结束。
:::

## 二、解析函数的实部与虚部都调和

::: island Formula {"tex":"f=u+iv\\ \\text{在}\\ D\\ \\text{内解析}\\ \\Longrightarrow\\ \\Delta u=\\Delta v=0\\ \\text{在}\\ D\\ \\text{内成立}","label":"解析 ⇒ 调和（反之不成立）","number":"2.1"}
:::

::: island Steps {"items":[{"title":"写出 CR 方程","text":"$u_x=v_y$，$u_y=-v_x$。"},{"title":"再求一次偏导","text":"对第一式求 $x$ 的偏导：$u_{xx}=v_{yx}$；对第二式求 $y$ 的偏导：$u_{yy}=-v_{xy}$。"},{"title":"相加","text":"因 $v_{xy}=v_{yx}$（解析函数偏导连续），故 $u_{xx}+u_{yy}=v_{yx}-v_{xy}=0$。同理 $v$ 也调和。"}]}
:::

::: warning 逆命题要加条件
调和函数本身不一定解析。$u=x^2+y^2$ 满足 $\Delta u=4\neq0$ 当然不解析；即使是调和函数，也必须在单连通区域内找到共轭调和函数 $v$，$u+iv$ 才解析。多连通区域里可能配不出单值 $v$，典型例子是 $u=\ln|z|$。
:::

## 三、由 $u$ 求共轭调和函数 $v$

共轭调和指的是：$u$ 与 $v$ 都调和，且满足 CR 方程。这时 $f=u+iv$ 解析，$v$ 称为 $u$ 的共轭调和函数。求 $v$ 有两条路。

### 方法一：偏积分 + 待定函数

::: island Steps {"items":[{"title":"从 $v_y=u_x$ 积分","text":"对 $y$ 积分得 $v=\\int u_x\\,dy+\\varphi(x)$，其中 $\\varphi(x)$ 是待定的任意函数。"},{"title":"代回 $v_x=-u_y$","text":"把上式对 $x$ 求偏导，令其等于 $-u_y$，解出 $\\varphi'(x)$。"},{"title":"积分定 $\\varphi$","text":"对 $\\varphi'$ 积分得到 $\\varphi(x)+C$，$C$ 由题目给定的初值确定，没给就写任意常数。"}]}
:::

### 方法二：观察法（考场上更快）

若 $u$ 在含原点的区域内调和，令 $v$ 在原点取 $0$，则对应的解析函数可以直接写成

::: island Formula {"tex":"f(z)=2u\\!\\left(\\frac z2,\\frac{z}{2i}\\right)-u(0,0)","label":"观察法：把 $x$ 换成 $z/2$、$y$ 换成 $z/(2i)$，乘 2 再减原点值","number":"3.1"}
:::

算出 $f$ 后拆成实部虚部，虚部就是 $v$。例如 $u=x^2-y^2$ 时 $f=z^2$，故 $v=2xy$。这一招对多项式型 $u$ 极快，但它默认区域含原点，遇到 $z_0\neq0$ 的题要先平移。

| $u$ | $f=u+iv$ | $v$ |
| --- | --- | --- |
| $x^2-y^2$ | $z^2$ | $2xy$ |
| $e^x\cos y$ | $e^z$ | $e^x\sin y$ |
| $\dfrac{x}{x^2+y^2}$ | $\dfrac1z$ | $-\dfrac{y}{x^2+y^2}$ |
| $x^3-3xy^2$ | $z^3$ | $3x^2y-y^3$ |

## 四、调和函数的组合规律

- 线性组合：$u_1,u_2$ 调和 ⇒ $au_1+bu_2$ 调和（拉普拉斯算子是线性的）。
- 乘积：$u$ 与它的共轭调和 $v$ 之积 $uv$ 调和，且 $\Delta(uv)=2(u_xv_x+u_yv_y)=0$。
- 平方差：$u^2-v^2$ 调和，因为它是 $f^2=(u^2-v^2)+2iuv$ 的实部。
- 模方：$|f|^2=u^2+v^2$ 一般不是调和函数，$\Delta|f|^2=4|f'|^2$，只有当 $f$ 为常数时才为零。
- $\ln|f|$ 在 $f\neq0$ 的区域调和，$|f|$ 本身一般不调和（除非 $f$ 为常数）。

::: island Formula {"tex":"\\Delta(uv)=u\\,\\Delta v+v\\,\\Delta u+2(u_xv_x+u_yv_y)=2(u_xv_x+u_yv_y)","label":"乘积法则：两个调和函数的乘积未必调和，必须再验交叉项","number":"4.1"}
:::

## 五、最大模原理与刘维尔定理

$f$ 在有界区域 $D$ 内解析、在闭包上连续，则 $|f|$ 的最大值只能在边界取到；若 $|f|$ 在区域内某点取到最大值，则 $f$ 为常数。刘维尔定理是它的推论：有界的整函数必为常数。

::: warning 最大模不能直接给导数定界
看到「$|f|\le1$ 在单位圆上成立，证明 $|f''(0)|\le1$」这类题，要先想柯西估计 $|f^{(n)}(0)|\le\dfrac{n!M}{R^n}$。它在单位圆上只给出 $|f''(0)|\le2$，题目若要求 $1$，多数是题面写错了。
:::

## 六、例题

::: island Example {"index":1,"title":"由调和函数配解析函数","problem":"已知 $u=x^2-y^2+2x$，求共轭调和函数 $v$ 及解析函数 $f=u+iv$。","steps":["验调和：$u_{xx}=2$，$u_{yy}=-2$，和为 $0$，可以配。","由 $v_y=u_x=2x+2$ 对 $y$ 积分：$v=2xy+2y+\\varphi(x)$。","对 $x$ 求偏导：$v_x=2y+\\varphi'(x)$，令其等于 $-u_y=2y$，得 $\\varphi'(x)=0$，即 $\\varphi=C$。","取 $C=0$：$v=2xy+2y$。","拼出 $f=u+iv=(x^2-y^2+2x)+i(2xy+2y)=z^2+2z$。"],"answer":"$v=2xy+2y+C$，$f=z^2+2z+iC$。","note":"用观察法核对：$f(z)=2u(z/2,z/(2i))-u(0,0)=2\\left(\\dfrac{z^2}{4}+\\dfrac{z^2}{4}+z\\right)=z^2+2z$，与偏积分结果一致。"}
:::

::: island Example {"index":2,"title":"真题 24-25 · 证明题：$uv$ 是调和函数","problem":"设 $v$ 是 $u$ 的共轭调和函数，证明 $uv$ 也是调和函数。","steps":["$f=u+iv$ 解析 ⇒ $u$、$v$ 都调和，即 $\\Delta u=\\Delta v=0$。","用乘积法则：$\\Delta(uv)=u\\Delta v+v\\Delta u+2(u_xv_x+u_yv_y)$。","前两项为零，只剩 $2(u_xv_x+u_yv_y)$。","代入 CR 方程 $u_x=v_y$、$u_y=-v_x$：$u_xv_x+u_yv_y=v_yv_x+(-v_x)v_y=0$。","故 $\\Delta(uv)=0$，$uv$ 调和。"],"answer":"$\\Delta(uv)=0$，结论成立。","note":"更短的写法：$f^2=(u^2-v^2)+2iuv$ 解析，解析函数的虚部调和，所以 $2uv$ 调和。两步即可交卷，但评分标准通常要求写出「解析 ⇒ 实虚部调和」这一步依据。"}
:::

::: island Example {"index":3,"title":"真题 23-24 · 第 9 题：用调和性定参数","problem":"设 $f(z)=u+iv$ 解析，且 $u=\\dfrac{kxy^2-x^3}{4}$，求 $k$。","steps":["$f$ 解析 ⇒ $u$ 调和，$\\Delta u=0$。","$u_x=\\dfrac{ky^2-3x^2}{4}$，$u_{xx}=-\\dfrac{3x}{2}$。","$u_y=\\dfrac{kxy}{2}$，$u_{yy}=\\dfrac{kx}{2}$。","相加：$\\dfrac{kx}{2}-\\dfrac{3x}{2}=0$，对一切 $x$ 成立 ⇒ $k=3$。"],"answer":"$k=3$。","note":"原卷写作「$4du=kxy^2-x^3$」，$du$ 应为 $u$，否则 $\\Delta u=0$ 无解。取 $k=3$ 后 $u=-\\dfrac{x^3-3xy^2}{4}=-\\dfrac{\\operatorname{Re}z^3}{4}$，对应 $f=-\\dfrac{z^3}{4}$，可作核对。"}
:::

::: island Example {"index":4,"title":"$|f|^2$ 什么时候调和","problem":"设 $f=u+iv$ 解析，问 $|f|^2$ 在什么条件下是调和函数。","steps":["$|f|^2=u^2+v^2$，直接算：$\\Delta(u^2+v^2)=2(u_x^2+u_y^2+v_x^2+v_y^2)+2u\\Delta u+2v\\Delta v$。","$\\Delta u=\\Delta v=0$，且由 CR 方程 $u_x^2+u_y^2=v_x^2+v_y^2=|f'|^2$。","于是 $\\Delta|f|^2=4|f'|^2$。","要使它恒为零，必须 $f'=0$，即 $f$ 为常数。"],"answer":"仅当 $f$ 为常数时 $|f|^2$ 调和；一般情况下 $\\Delta|f|^2=4|f'|^2\\ge0$。","note":"$\\Delta|f|^2\\ge0$ 说明 $|f|^2$ 是次调和函数，这正好与最大模原理相容：$|f|$ 不能在内部取极大。"}
:::

::: island Example {"index":5,"title":"真题 21-22 · 第 9 题：由实部定参数","problem":"设 $f(z)=u+iv$ 解析，且 $u=x^2-ky^2$，求 $k$。","steps":["$u_{xx}=2$，$u_{yy}=-2k$。","解析 ⇒ $u$ 调和：$\\Delta u=2-2k=0$，得 $k=1$。","回代验证：$u=x^2-y^2$ 对应 $f=z^2$，确实解析。"],"answer":"$k=1$。","note":"若 $k\\neq1$，$u$ 不调和，就不存在与它配对的共轭调和函数 $v$。"}
:::

## 七、易错点

- 把「调和」与「解析」当成一回事：调和只需要一个方程，解析需要 CR 加可微。
- 由 $u$ 求 $v$ 时忘记待定函数 $\varphi(x)$，直接积分得 $v$，漏掉含 $x$ 的项。
- 用 $v_x=-u_y$ 检验时把符号写反，得到 $v=-2xy$ 这类错误答案。
- 在 $uv$ 的证明里展开 $\Delta(uv)$ 少写交叉项 $2(u_xv_x+u_yv_y)$。
- 断言 $|f|^2$ 调和：只有当 $f$ 为常数才成立。
