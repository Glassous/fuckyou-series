---
id: laurent-series
moduleId: series
title: 洛朗级数展开
summary: 在环形区域内，解析函数可以同时展开成正幂与负幂：正则部分刻画「正常行为」，主部刻画奇点。同一个函数在不同环域有不同展开，这是留数计算的基础。
order: 13
tags:
  - 洛朗展开
  - 环形域
  - 主部
keywords:
  - 洛朗
  - Laurent
  - 环域
  - 主部
  - 正则部分
  - 负幂
  - 几何级数
  - 展开
goals:
  - 写清洛朗级数的收敛环域 $R_1<|z-z_0|<R_2$ 与展开唯一性
  - 用部分分式 + 几何级数在指定环域内正确展开
  - 从主部读出奇点类型（衔接孤立奇点分类）
relatedIds:
  - taylor-series
  - singularity-types
  - radius-convergence
  - residue-computation
---
泰勒级数要求函数在圆盘内解析，一旦圆盘里有奇点就失效。洛朗级数允许「挖掉」中心：只要在环形区域内解析，就能展开，而且允许负幂项。负幂部分（主部）正是奇点信息的载体。

## 一、洛朗定理

::: island Formula {"tex":"f(z)=\\sum_{n=-\\infty}^{+\\infty}c_n(z-z_0)^n,\\qquad R_1<|z-z_0|<R_2","label":"洛朗展开：在环域内绝对收敛且内闭一致收敛","number":"1.1"}
:::

::: island Formula {"tex":"c_n=\\frac{1}{2\\pi i}\\oint_{C}\\frac{f(\\zeta)}{(\\zeta-z_0)^{n+1}}\\,d\\zeta,\\qquad n\\in\\mathbb{Z}","label":"系数公式（$C$ 为环域内绕 $z_0$ 的任一逆时针闭曲线）","number":"1.2"}
:::

展开在给定环域内唯一。分成两部分：$\sum_{n\ge0}c_n(z-z_0)^n$ 称为正则部分（解析部分），$\sum_{n<0}c_n(z-z_0)^n$ 称为主部。若 $R_1=0$ 且主部为空，就退化为泰勒级数。

::: key 为什么会有负幂
在环域里，$\dfrac{1}{z-z_0}$ 本身是解析的，但它在圆盘 $|z-z_0|<R$ 内无定义。负幂项正是为了描述「靠近内边界时函数发散」的行为，因此主部越「长」，奇点越强。
:::

## 二、展开方法：部分分式 + 几何级数

考试题几乎都是有理函数，标准流程是：先把函数拆成 $\dfrac{A}{z-a}$ 这样的简单分式，再根据 $z$ 所在的环域决定用哪一个几何级数模板。

::: tip 两个模板必须背下来
$|z|<|a|$ 时 $\dfrac{1}{z-a}=-\dfrac1a\cdot\dfrac{1}{1-z/a}=-\dfrac1a\sum\left(\dfrac za\right)^n$；$|z|>|a|$ 时 $\dfrac{1}{z-a}=\dfrac1z\cdot\dfrac{1}{1-a/z}=\dfrac1z\sum\left(\dfrac az\right)^n$。选错模板，展开就发散。
:::

::: island Steps {"items":[{"title":"找奇点、定环域","text":"把 $f$ 的奇点从小到大排好，环域的边界就由这些模长决定。"},{"title":"部分分式","text":"把 $f$ 拆成 $\\sum\\dfrac{A_k}{z-a_k}$ 与多项式之和。"},{"title":"逐项选模板","text":"对每个 $\\dfrac{1}{z-a}$，比较 $|z|$ 与 $|a|$：小于用正幂模板，大于用负幂模板。"},{"title":"合并同类项","text":"按 $(z-z_0)^n$ 归并系数，写清收敛环域，必要时标出主部。"}]}
:::

## 三、例题与详解

::: island Example {"index":1,"title":"一个函数，三种展开","problem":"将 $f(z)=\\dfrac{1}{(z-1)(z-2)}$ 分别在 (a) $|z|<1$、(b) $1<|z|<2$、(c) $|z|>2$ 内展开。","steps":["部分分式：$f=\\dfrac{1}{z-2}-\\dfrac{1}{z-1}$。","(a) $|z|<1<2$：$\\dfrac{1}{z-2}=-\\dfrac12\\sum\\left(\\dfrac z2\\right)^n$，$\\dfrac{1}{z-1}=-\\sum z^n$，故 $f=\\sum_{n\\ge0}\\left(1-2^{-(n+1)}\\right)z^n$（无主部，$z=0$ 是解析点）。","(b) $1<|z|<2$：$\\dfrac{1}{z-2}=-\\sum\\dfrac{z^n}{2^{n+1}}$；$\\dfrac{1}{z-1}=\\dfrac1z\\sum\\left(\\dfrac1z\\right)^n=\\sum z^{-n-1}$，取负号得 $-\\sum z^{-n-1}$。","(c) $|z|>2$：$\\dfrac{1}{z-2}=\\sum\\dfrac{2^n}{z^{n+1}}$，$\\dfrac{1}{z-1}=\\sum z^{-n-1}$，故 $f=\\sum_{n\\ge0}\\dfrac{2^n-1}{z^{n+1}}$。"],"answer":"(a) $\\displaystyle\\sum_{n=0}^{\\infty}\\left(1-\\frac1{2^{n+1}}\\right)z^n$；(b) $\\displaystyle-\\sum_{n=1}^{\\infty}z^{-n}-\\sum_{n=0}^{\\infty}\\frac{z^n}{2^{n+1}}$；(c) $\\displaystyle\\sum_{n=0}^{\\infty}\\frac{2^n-1}{z^{n+1}}$。","note":"同一函数三种展开都正确，因为环域不同。答题时必须先写清环域，否则答案没有意义。"}
:::

::: island Example {"index":2,"title":"本性奇点的展开","problem":"将 $f(z)=e^{1/z}$ 在 $0<|z|<\\infty$ 内展开。","steps":["$e^w=\\sum\\dfrac{w^n}{n!}$ 对任意 $w$ 成立，取 $w=\\dfrac1z$。","得 $e^{1/z}=\\sum_{n=0}^{\\infty}\\dfrac{1}{n!\\,z^n}=1+\\dfrac1z+\\dfrac1{2!z^2}+\\cdots$。","主部有无穷多项（所有负幂都出现）。"],"answer":"$\\displaystyle e^{1/z}=1+\\frac1z+\\frac{1}{2!z^2}+\\frac{1}{3!z^3}+\\cdots,\\quad 0<|z|<\\infty$。","note":"主部无穷多项正是 $z=0$ 为本性奇点的标志，也说明 $\\lim_{z\\to0}e^{1/z}$ 不存在。"}
:::

::: island Example {"index":3,"title":"含 $\\frac1z$ 的环域展开","problem":"将 $f(z)=\\dfrac{1}{z(z-1)}$ 在 $0<|z|<1$ 内展开。","steps":["拆分：$\\dfrac{1}{z(z-1)}=-\\dfrac1z\\cdot\\dfrac{1}{1-z}$。","因 $|z|<1$，$\\dfrac{1}{1-z}=\\sum z^n$。","相乘：$-\\dfrac1z\\sum z^n=-\\sum_{n=0}^{\\infty}z^{n-1}$。"],"answer":"$\\displaystyle-\\frac1z-1-z-z^2-\\cdots,\\quad 0<|z|<1$。","note":"主部只有 $\\dfrac{-1}{z}$ 一项，说明 $z=0$ 是一阶极点，$\\operatorname{Res}(f,0)=-1$。"}
:::

## 四、展开与奇点的对应关系

| 主部形态 | 奇点类型 | 典型例子 |
| --- | --- | --- |
| 无负幂项 | 可去奇点 | $\dfrac{\sin z}{z}=1-\dfrac{z^2}{6}+\cdots$ |
| 最高负幂为 $\dfrac{1}{(z-z_0)^m}$ | $m$ 阶极点 | $\dfrac{1}{z^2(1-z)}=\dfrac1{z^2}+\dfrac1z+1+\cdots$ |
| 负幂项无穷多 | 本性奇点 | $e^{1/z}$、$\sin\dfrac1z$ |

### 真题对照：三年第 14 题

::: island Example {"index":4,"title":"真题 24-25 · 第 14 题：三级极点","problem":"将 $f(z)=\\dfrac{1-\\cos z}{z^5}$ 在 $0<|z|<+\\infty$ 内展开成洛朗级数，并判断 $z=0$ 处的奇点类型。","steps":["$1-\\cos z=\\dfrac{z^2}{2}-\\dfrac{z^4}{24}+\\dfrac{z^6}{720}-\\cdots$。","逐项除以 $z^5$：$f=\\dfrac{1}{2z^3}-\\dfrac{1}{24z}+\\dfrac{z}{720}-\\cdots$。","最高负幂为 $z^{-3}$，主部分有限，故为三级极点，留数 $-\\dfrac{1}{24}$。"],"answer":"$f=\\dfrac{1}{2z^3}-\\dfrac{1}{24z}+\\dfrac{z}{720}-\\cdots$，三级极点。","note":"主部分缺 $z^{-2}$ 项不影响阶数，阶数由最高负幂决定。"}
:::

::: island Example {"index":5,"title":"真题 23-24 · 第 14 题：本性奇点","problem":"将 $f(z)=z^2\\sin\\dfrac1z$ 在 $0<|z|<+\\infty$ 内展开，并判断 $z=0$ 处的奇点类型。","steps":["$\\sin\\dfrac1z=\\dfrac1z-\\dfrac{1}{6z^3}+\\dfrac{1}{120z^5}-\\cdots$。","乘 $z^2$：$f=z-\\dfrac{1}{6z}+\\dfrac{1}{120z^3}-\\dfrac{1}{5040z^5}+\\cdots$。","负幂项无穷多，故为本性奇点，留数 $-\\dfrac16$。"],"answer":"$f=\\displaystyle\\sum_{k=0}^{\\infty}\\dfrac{(-1)^k}{(2k+1)!}z^{1-2k}$，本性奇点。","note":"乘 $z^2$ 相当于把每一项幂次整体加 2，不要只改首项。"}
:::

::: island Example {"index":6,"title":"真题 21-22 · 第 14 题：指数型本性奇点","problem":"将 $f(z)=z^2e^{1/z}$ 在 $0<|z|<+\\infty$ 内展开，并判断奇点类型。","steps":["$e^{1/z}=1+\\dfrac1z+\\dfrac{1}{2z^2}+\\dfrac{1}{6z^3}+\\cdots$。","乘 $z^2$：$f=z^2+z+\\dfrac12+\\dfrac{1}{6z}+\\dfrac{1}{24z^2}+\\cdots$。","负幂项无限多 ⇒ 本性奇点，留数 $\\dfrac16$。"],"answer":"$f=z^2+z+\\dfrac12+\\dfrac{1}{6z}+\\dfrac{1}{24z^2}+\\cdots$，本性奇点。","note":"本性奇点不能用极点公式求留数，只能读 $z^{-1}$ 的系数。"}
:::

## 五、易错点

::: warning 三个高频错误
① 用错几何级数模板（$|z|>|a|$ 时仍用正幂展开）；② 展开区间写得含糊（只写「展开」不写环域）；③ 拆部分分式时符号错，导致所有系数整体反号。
:::

- 在 $1<|z|<2$ 内，$\dfrac{1}{z-2}$ 用正幂、$\dfrac{1}{z-1}$ 用负幂，两者不能统一。
- 合并时漏掉常数项：负幂模板 $\dfrac1z\sum(a/z)^n$ 的 $n=0$ 项是 $\dfrac1z$，没有常数项。
- 忘记检查结果在给定环域内是否真的收敛（可代入一个具体点粗验）。
