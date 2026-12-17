---
id: formula-sheet
moduleId: appendix
title: 公式速查表
summary: 把三年真题真正用到的公式压成一页：复数与欧拉、CR 与解析、柯西三公式、五个展开、留数四公式、两组变换对。考前十分钟只看这一页。
order: 25
tags:
  - 公式表
  - 速查
  - 考前
  - 默写
keywords:
  - 公式速查
  - 欧拉公式
  - CR 方程
  - 柯西积分公式
  - 泰勒展开
  - 留数公式
  - 变换对
goals:
  - 在五分钟内默写出本页所有公式，并标出每个公式的适用条件
  - 做题时按题型快速定位到对应公式块，不再翻讲义
  - 记住傅里叶与拉普拉斯两套约定的差别
relatedIds:
  - residue-computation
  - radius-convergence
  - fourier-transform
  - laplace-application
  - exam-checklist
---
这一页只收「考场要用」的公式，不收定义与证明。每块前面的条件是必须写的：条件不写，公式用错也不会被发现。

::: key 两套约定先分清
傅里叶：$F(\omega)=\displaystyle\int f(t)e^{-i\omega t}dt$，$f(t)=\dfrac{1}{2\pi}\displaystyle\int F(\omega)e^{i\omega t}d\omega$。拉普拉斯：$F(s)=\displaystyle\int_0^{+\infty}f(t)e^{-st}dt$，下限是 $0^-$，所以初值会自动进入像函数。
:::

## 一、复数与初等函数

::: island FormulaGrid {"items":[{"label":"三种表示","tex":"z=x+iy=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}"},{"label":"模与辐角","tex":"r=|z|=\\sqrt{x^2+y^2},\\quad \\tan\\theta=\\frac yx"},{"label":"欧拉公式","tex":"e^{i\\theta}=\\cos\\theta+i\\sin\\theta"},{"label":"棣莫弗公式","tex":"(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta"},{"label":"复对数（多值）","tex":"\\ln z=\\ln|z|+i(\\arg z+2k\\pi)"},{"label":"复幂","tex":"z^\\alpha=e^{\\alpha\\ln z}"},{"label":"乘除的模与角","tex":"|z_1z_2|=|z_1||z_2|,\\ \\arg(z_1z_2)=\\arg z_1+\\arg z_2"},{"label":"共轭与模方","tex":"z\\bar z=|z|^2,\\quad \\frac1z=\\frac{\\bar z}{|z|^2}"}]}
:::

::: warning 主值区间
本册统一取 $\arg z\in(-\pi,\pi]$。负实轴的主值是 $\pi$，不是 $-\pi$；第四象限的角度写负值。
:::

## 二、可导、解析与 CR 方程

::: island FormulaGrid {"items":[{"label":"CR 方程","tex":"u_x=v_y,\\qquad u_y=-v_x"},{"label":"导数公式","tex":"f'(z)=u_x+iv_x=v_y-iu_y"},{"label":"解析的充分条件","tex":"u,v\\ \\text{可微且满足 CR}\\ \\Longrightarrow\\ f\\ \\text{解析}"},{"label":"调和方程","tex":"\\Delta u=u_{xx}+u_{yy}=0"},{"label":"解析 ⇒ 调和","tex":"f=u+iv\\ \\text{解析}\\ \\Longrightarrow\\ \\Delta u=\\Delta v=0"},{"label":"由 $u$ 求 $v$","tex":"v=\\int u_x\\,dy+\\varphi(x),\\ \\text{再用}\\ v_x=-u_y\\ \\text{定}\\ \\varphi"}]}
:::

判定流程：先算四个偏导，解 CR 得可导点集；若该集合含开区域，才继续讨论解析。CR 只在一条曲线上成立时，只能说「在曲线上可导，处处不解析」。

## 三、复积分的三个公式

::: island Table {"head":["名称","公式","条件"],"rows":[["柯西定理","$\\displaystyle\\oint_Cf(z)dz=0$","$f$ 在 $C$ 内及 $C$ 上解析"],["柯西积分公式","$\\displaystyle\\oint_C\\frac{f(z)}{z-z_0}dz=2\\pi if(z_0)$","$f$ 解析，$z_0$ 在 $C$ 内"],["高阶导数公式","$\\displaystyle\\oint_C\\frac{f(z)}{(z-z_0)^{n+1}}dz=\\frac{2\\pi i}{n!}f^{(n)}(z_0)$","同上，$n\\ge1$"],["基本积分","$\\displaystyle\\oint_{|z-z_0|=r}\\frac{dz}{(z-z_0)^n}=\\begin{cases}2\\pi i,&n=1\\\\0,&n\\ne1\\end{cases}$","$n$ 为整数"],["参数化","$\\displaystyle\\int_Cf(z)dz=\\int_\\alpha^\\beta f\\big(z(t)\\big)z'(t)dt$","被积函数不解析时用"]]}
:::

::: island Formula {"tex":"\\left|\\oint_Cf(z)dz\\right|\\le ML,\\qquad M=\\max_{z\\in C}|f(z)|,\\ L=\\text{弧长}","label":"弧长估计：证明题与「积分趋于零」的标准工具","number":"3.1"}
:::

## 四、级数与收敛半径

::: island FormulaGrid {"items":[{"label":"几何级数","tex":"\\frac{1}{1-z}=\\sum_{n=0}^{\\infty}z^n\\quad(|z|<1)"},{"label":"指数函数","tex":"e^z=\\sum_{n=0}^{\\infty}\\frac{z^n}{n!}\\quad(|z|<\\infty)"},{"label":"正弦","tex":"\\sin z=\\sum_{k=0}^{\\infty}\\frac{(-1)^kz^{2k+1}}{(2k+1)!}"},{"label":"余弦","tex":"\\cos z=\\sum_{k=0}^{\\infty}\\frac{(-1)^kz^{2k}}{(2k)!}"},{"label":"对数","tex":"\\ln(1+z)=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}z^n}{n}\\quad(|z|<1)"},{"label":"二项式","tex":"(1+z)^\\alpha=1+\\alpha z+\\frac{\\alpha(\\alpha-1)}{2!}z^2+\\cdots"}]}
:::

::: island Table {"head":["判据","用法","结论"],"rows":[["比值法","$\\lim\\left|\\dfrac{c_{n+1}}{c_n}\\right|=\\ell$","$R=\\dfrac1\\ell$（$\\ell=0$ 则 $R=\\infty$）"],["根值法","$\\lim\\sqrt[n]{|c_n|}=\\ell$","$R=\\dfrac1\\ell$"],["缺项级数","先换元 $\\zeta=z^k$，再求 $\\zeta$ 的半径","开 $k$ 次方"],["条件收敛点","该点在收敛圆周上","$R=|z_1-z_0|$"],["到最近奇点","在 $z_0$ 处作泰勒展开","$R=\\min|z_k-z_0|$"]]}
:::

## 五、奇点与留数

| 类型 | 判据 | 留数 |
| --- | --- | --- |
| 可去奇点 | 洛朗展开无负幂项 | $0$ |
| $m$ 阶极点 | 最高负幂为 $-(m)$ | $\dfrac{1}{(m-1)!}\lim\dfrac{d^{m-1}}{dz^{m-1}}\big[(z-z_0)^mf\big]$ |
| 一阶极点 | $\lim(z-z_0)f$ 有限非零 | $\lim\limits_{z\to z_0}(z-z_0)f(z)$ |
| 商函数 | $f=\dfrac PQ$，$Q(z_0)=0,Q'(z_0)\ne0$ | $\dfrac{P(z_0)}{Q'(z_0)}$ |
| 本性奇点 | 负幂项无限多 | 只能展开取 $a_{-1}$ |
| 无穷远点 | $\operatorname{Res}(f,\infty)=-\operatorname{Res}\left[\dfrac{1}{z^2}f\left(\dfrac1z\right),0\right]$ | 常用于整体校验 |

::: island Formula {"tex":"\\oint_Cf(z)dz=2\\pi i\\sum_{z_k\\in C}\\operatorname{Res}(f,z_k),\\qquad \\sum_{\\text{全部奇点（含}\\infty)}\\operatorname{Res}(f,z_k)=0","label":"留数定理与「留数和为零」：圈内极点难算时反过来算圈外","number":"5.1"}
:::

## 六、傅里叶变换

| $f(t)$ | $F(\omega)$ | 备注 |
| --- | --- | --- |
| $\delta(t)$ | $1$ | 冲激 |
| $\delta(t-t_0)$ | $e^{-i\omega t_0}$ | 时移 |
| $1$ | $2\pi\delta(\omega)$ | 直流 |
| $e^{i\omega_0t}$ | $2\pi\delta(\omega-\omega_0)$ | 单频 |
| $\cos\omega_0t$ | $\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$ | 双边 |
| $u(t)$ | $\dfrac1{i\omega}+\pi\delta(\omega)$ | 阶跃 |
| $e^{-at}u(t)$ | $\dfrac{1}{a+i\omega}$ | $a>0$ |

::: island FormulaGrid {"items":[{"label":"线性","tex":"\\mathcal F[af+bg]=a\\mathcal F[f]+b\\mathcal F[g]"},{"label":"时移","tex":"\\mathcal F[f(t-t_0)]=e^{-i\\omega t_0}F(\\omega)"},{"label":"频移","tex":"\\mathcal F[e^{i\\omega_0t}f(t)]=F(\\omega-\\omega_0)"},{"label":"求导","tex":"\\mathcal F[f']=i\\omega F(\\omega)"},{"label":"卷积","tex":"\\mathcal F[f*g]=F(\\omega)G(\\omega)"}]}
:::

## 七、拉普拉斯变换

| $f(t)$ | $F(s)$ | 备注 |
| --- | --- | --- |
| $1$ | $\dfrac1s$ | $s>0$ |
| $t^n$ | $\dfrac{n!}{s^{n+1}}$ | 幂函数 |
| $e^{at}$ | $\dfrac{1}{s-a}$ | 指数 |
| $\sin\omega t$ | $\dfrac{\omega}{s^2+\omega^2}$ | 正弦 |
| $\cos\omega t$ | $\dfrac{s}{s^2+\omega^2}$ | 余弦 |
| $\delta(t)$ | $1$ | 冲激 |
| $t^ne^{at}$ | $\dfrac{n!}{(s-a)^{n+1}}$ | 重根 |

::: island FormulaGrid {"items":[{"label":"一阶导","tex":"\\mathcal L[y']=sY-y(0)"},{"label":"二阶导","tex":"\\mathcal L[y'']=s^2Y-sy(0)-y'(0)"},{"label":"三阶导","tex":"\\mathcal L[y''']=s^3Y-s^2y(0)-sy'(0)-y''(0)"},{"label":"位移","tex":"\\mathcal L[e^{at}f(t)]=F(s-a)"},{"label":"延迟","tex":"\\mathcal L[f(t-t_0)u(t-t_0)]=e^{-st_0}F(s)"},{"label":"卷积","tex":"\\mathcal L[f*g]=F(s)G(s)"}]}
:::

## 八、默写顺序

1. 欧拉公式与三种表示（30 秒）。
2. CR 方程与导数公式，加一句「偏导连续才充分」（1 分钟）。
3. 柯西三公式：定理、积分公式、高阶导数公式，各带条件（2 分钟）。
4. 五个展开：几何、$e^z$、$\sin$、$\cos$、$\ln(1+z)$（2 分钟）。
5. 留数四公式：一阶、$m$ 阶、商函数、无穷远（2 分钟）。
6. 傅里叶与拉普拉斯两个表，各挑最常用的三对（2 分钟）。
7. 最后默写「留数和为零」与柯西估计，这两条是证明题的救场工具（1 分钟）。
