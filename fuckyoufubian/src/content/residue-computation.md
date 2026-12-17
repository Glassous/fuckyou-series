---
id: residue-computation
moduleId: residue
title: 留数的计算
summary: 一阶极点用极限，$m$ 阶极点用 $(m-1)$ 阶导数，本性奇点只能展开取 $a_{-1}$。选错公式是本章最集中的失分点。
order: 16
tags:
  - 留数公式
  - 极点
  - 计算技巧
keywords:
  - 留数计算
  - Res
  - 一阶极点
  - m阶极点
  - 导数公式
  - sin z
  - 无穷远
  - a_{-1}
goals:
  - 根据极点阶数选择正确的留数公式并完成计算
  - 对 $\dfrac{P}{Q}$ 型函数用 $\dfrac{P(z_0)}{Q'(z_0)}$ 秒算一阶留数
  - 处理本性奇点与 $z=\infty$ 的留数
relatedIds:
  - residue-theorem
  - singularity-types
  - laurent-series
---
留数定理把积分变成了留数求和，剩下的问题就是「怎么快速算对一个留数」。这里有三套公式，分别对应一阶极点、$m$ 阶极点和本性奇点；再加上无穷远点公式，共四种情形。

## 一、一阶极点

::: island Formula {"tex":"\\operatorname{Res}(f,z_0)=\\lim_{z\\to z_0}(z-z_0)f(z)","label":"一阶极点（$z_0$ 为 $f$ 的 1 阶极点）","number":"1.1"}
:::

::: island Formula {"tex":"f=\\frac{P}{Q},\\ P(z_0)\\neq0,\\ Q(z_0)=0,\\ Q'(z_0)\\neq0\\ \\Longrightarrow\\ \\operatorname{Res}(f,z_0)=\\frac{P(z_0)}{Q'(z_0)}","label":"商函数公式：分母是单零点时最快","number":"1.2"}
:::

::: tip 判断是不是一阶
先确认 $(z-z_0)f(z)$ 的极限是有限非零数。若极限为 $0$，说明这是可去奇点，留数为 $0$；若极限为 $\infty$，说明阶数高于 1，必须换公式。
:::

## 二、$m$ 阶极点

::: island Formula {"tex":"\\operatorname{Res}(f,z_0)=\\frac{1}{(m-1)!}\\lim_{z\\to z_0}\\frac{d^{m-1}}{dz^{m-1}}\\Big[(z-z_0)^m f(z)\\Big]","label":"$m$ 阶极点：先乘掉奇点，再求 $m-1$ 阶导","number":"2.1"}
:::

::: warning 顺序不能反
必须「先乘 $(z-z_0)^m$ 消掉极点，再求导」，不能先求导再乘。且 $m=1$ 时 $0!=1$、零阶导就是原式，公式自动退化为一阶情形。
:::

## 三、本性奇点与无穷远点

本性奇点没有通用公式，只能做洛朗展开取 $\dfrac1{z-z_0}$ 的系数。若函数含 $e^{1/z}$、$\sin\dfrac1z$ 这类，展开通常只有几项，不必担心。

::: island Formula {"tex":"\\operatorname{Res}(f,\\infty)=-\\operatorname{Res}\\left(\\frac{1}{z^2}f\\!\\left(\\frac1z\\right),0\\right)","label":"无穷远点留数：换元后取 $z=0$ 的留数再取负","number":"3.1"}
:::

另一条捷径：若 $f$ 在扩充复平面上只有有限个奇点，所有留数（含 $\infty$）之和为 $0$。求 $\infty$ 的留数时常比求所有有限奇点更方便。

## 四、选择公式的流程图

::: island Steps {"items":[{"title":"定阶数","text":"用零点阶数或极限判断是几阶极点，必要时先约分。"},{"title":"一阶 → 极限","text":"优先用 $\\lim(z-z_0)f(z)$；若是 $\\dfrac PQ$ 且 $Q$ 单零点，直接用 $\\dfrac{P(z_0)}{Q'(z_0)}$。"},{"title":"高阶 → 导数","text":"代入 $\\dfrac{1}{(m-1)!}$ 公式，注意求导次数是 $m-1$。"},{"title":"本性 → 展开","text":"写洛朗级数，读 $\\dfrac1{z-z_0}$ 的系数。"},{"title":"校对","text":"用「留数和为零」或对称性检查结果是否合理。"}]}
:::

## 五、例题与详解

::: island Example {"index":1,"title":"三阶极点","problem":"求 $\\operatorname{Res}\\left(\\dfrac{1}{z^3(z-1)},0\\right)$，并计算 $\\displaystyle\\oint_{|z|=1}\\frac{dz}{z^3(z-1)}$。","steps":["$z=0$ 是 3 阶极点（$z^3$ 提供 3 阶零点，$z-1$ 在 $0$ 处非零），$m=3$。","乘掉极点：$z^3f(z)=\\dfrac{1}{z-1}$。","求 $m-1=2$ 阶导：$\\dfrac{d^2}{dz^2}(z-1)^{-1}=2(z-1)^{-3}$。","在 $0$ 处取值乘系数：$\\dfrac{1}{2!}\\cdot2\\cdot(-1)^{-3}=-1$。","积分：$z=1$ 在圆外，只有 $z=0$ 贡献，故为 $2\\pi i\\cdot(-1)$。"],"answer":"$\\operatorname{Res}=-1$；积分 $=-2\\pi i$。","note":"若把 $m$ 当成 2，会得到 $\\dfrac{1}{1!}\\cdot(-1)^{-2}=1$，答案完全错误。"}
:::

::: island Example {"index":2,"title":"商函数公式","problem":"求 $\\operatorname{Res}\\left(\\dfrac{1}{\\sin z},k\\pi\\right)$，$k\\in\\mathbb{Z}$。","steps":["$\\sin z$ 在 $k\\pi$ 处是 1 阶零点（$(\\sin z)'=\\cos z$ 在此非零），故为一阶极点。","用商函数公式：$P=1$，$Q=\\sin z$，$Q'=\\cos z$。","留数 $=\\dfrac{1}{\\cos k\\pi}=(-1)^k$。"],"answer":"$\\operatorname{Res}=(-1)^k$，即 $k$ 偶时为 $1$，$k$ 奇时为 $-1$。","note":"$\\operatorname{Res}\\left(\\dfrac{1}{\\sin z},0\\right)=1$，与 $\\dfrac{1}{\\sin z}=\\dfrac1z+\\dfrac z6+\\cdots$ 的展开一致。"}
:::

::: island Example {"index":3,"title":"本性奇点：展开取系数","problem":"求 $\\operatorname{Res}\\left(z^2e^{1/z},0\\right)$。","steps":["展开：$e^{1/z}=1+\\dfrac1z+\\dfrac{1}{2!z^2}+\\dfrac{1}{3!z^3}+\\cdots$。","乘 $z^2$：$z^2+z+\\dfrac12+\\dfrac{1}{6z}+\\dfrac{1}{24z^2}+\\cdots$。","读出 $\\dfrac1z$ 的系数：$\\dfrac16$。"],"answer":"$\\dfrac16$。","note":"这是本性奇点，绝不能用一阶或高阶极点公式；展开时注意乘 $z^2$ 会平移系数位置。"}
:::

::: island Example {"index":4,"title":"无穷远留数与整体校验","problem":"求 $\\operatorname{Res}\\left(\\dfrac{1}{z^2+1},\\infty\\right)$，并计算 $\\displaystyle\\oint_{|z|=2}\\frac{dz}{z^2+1}$。","steps":["换元：$\\dfrac{1}{z^2}f\\left(\\dfrac1z\\right)=\\dfrac{1}{z^2}\\cdot\\dfrac{1}{1/z^2+1}=\\dfrac{1}{1+z^2}$。","该函数在 $0$ 解析，留数为 $0$，故 $\\operatorname{Res}(f,\\infty)=0$。","有限奇点 $\\pm i$ 都在 $|z|=2$ 内：$\\operatorname{Res}(f,i)=\\dfrac{1}{2i}$，$\\operatorname{Res}(f,-i)=-\\dfrac{1}{2i}$。","两者之和为 $0$，与 $\\operatorname{Res}(f,\\infty)=0$ 一致，积分为 $0$。"],"answer":"$\\operatorname{Res}(f,\\infty)=0$；积分 $=0$。","note":"积分等于 $0$ 并非因为函数解析（它在 $\\pm i$ 有奇点），而是两个留数互相抵消。"}
:::

### 真题对照：三年留数题

::: island Example {"index":5,"title":"真题 24-25 · 第 10 题：三阶极点","problem":"求 $\\operatorname{Res}\\left[\\dfrac{e^z}{z^3},0\\right]$。","steps":["展开：$\\dfrac{e^z}{z^3}=\\dfrac{1}{z^3}+\\dfrac{1}{z^2}+\\dfrac{1}{2!z}+\\cdots$。","$\\dfrac1z$ 的系数为 $\\dfrac12$。","核对：$\\dfrac{1}{2!}\\lim_{z\\to0}\\dfrac{d^2}{dz^2}e^z=\\dfrac12$。"],"answer":"$\\dfrac12$。","note":"答 $1$ 是把三阶当成一阶（那是 $\\operatorname{Res}\\left[\\dfrac{e^z}{z},0\\right]$ 的答案）。"}
:::

::: island Example {"index":6,"title":"真题 23-24 · 第 10 题：二阶极点","problem":"求 $\\operatorname{Res}\\left[\\dfrac{1}{z^2(z-1)},0\\right]$。","steps":["展开：$-\\dfrac{1}{z^2}\\cdot\\dfrac{1}{1-z}=-\\dfrac{1}{z^2}-\\dfrac1z-1-\\cdots$。","留数为 $-1$。","核对：$\\dfrac{1}{1!}\\dfrac{d}{dz}\\dfrac{1}{z-1}\\Big|_{0}=-\\dfrac{1}{(z-1)^2}\\Big|_{0}=-1$。"],"answer":"$-1$。","note":"符号来自 $\\dfrac{1}{z-1}=-\\dfrac{1}{1-z}$，提出负号后整个展开都带负号。"}
:::

::: island Example {"index":7,"title":"真题 21-22 · 第 5 题：一阶极点的商函数公式","problem":"设 $f(z)=\\dfrac{e^z}{z^2+1}$，则 $\\operatorname{Res}\\left[\\dfrac{e^z}{z^2+1},i\\right]=$（　）A. $-\\dfrac{ie}{2}$　B. $-\\dfrac e2$　C. $\\dfrac{i}{2e}$　D. $-\\dfrac{i}{2e}$","steps":["$z^2+1=(z-i)(z+i)$，$z=i$ 是一阶极点。","商函数公式：$P=e^z$，$Q=z^2+1$，$Q'(i)=2i$。","留数 $=\\dfrac{e^i}{2i}=-\\dfrac i2e^{i}\\approx0.421-0.270i$。"],"answer":"按题面四个选项都不符；若被积函数为 $\\dfrac{e^{iz}}{z^2+1}$，则留数为 $-\\dfrac{i}{2e}$，选 D。","note":"选项里出现 $e^{-1}$，说明命题人心中有 $e^{iz}$（此时 $e^{i\\cdot i}=e^{-1}$）。A 是把 $e^i$ 当作 $e$ 的错误答案；考场按命题意图选 D。"}
:::

## 六、易错点

- 阶数看错：$\dfrac{1}{z^2\sin z}$ 在 $0$ 是 3 阶，不是 2 阶。
- $m$ 阶公式漏掉 $\dfrac{1}{(m-1)!}$ 或求导次数多一次。
- 一阶公式套在多阶极点上（得 $0$ 或 $\infty$）。
- 无穷远留数漏掉负号，或换元时忘乘 $\dfrac{1}{z^2}$。
- 算出留数后不做合理性检查（如留数和应为 $0$）。
