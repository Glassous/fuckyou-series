---
id: exam-choice
moduleId: exam
title: 选择题 · 三年对照
summary: 三年选择题考的是同一批东西：复数方程、分式映射、围道积分、奇点类型、级数敛散。把同类题摆在一起，套路就只剩下五个。
order: 21
tags:
  - 真题
  - 选择题
  - 高频考点
  - 排除法
keywords:
  - 选择题
  - 真题
  - 分式映射
  - 围道积分
  - 奇点类型
  - 敛散性
  - 留数
goals:
  - 用「实虚部分离」一次解决复数方程类选择题
  - 记住 $w=c/z$ 把直线、圆映成什么的通用代换
  - 判断围道积分是否为零，并识破奇点阶数与敛散性的干扰项
relatedIds:
  - mapping-basics
  - cauchy-theorem
  - singularity-types
  - radius-convergence
  - exam-fill
---
选择题共 5 道、每题 4 分，三年考点几乎逐字重复。下面的速览表可以直接当考前提醒：看到哪一类，就往对应的解法上靠。

| 年份 | 题号 | 考点 | 答案 |
| --- | --- | --- | --- |
| 24-25 | 1 | 复数方程的几何含义 | D |
| 24-25 | 2 | 分式映射：直线 → 直线 | A |
| 24-25 | 3 | 围道积分是否为零 | D |
| 24-25 | 4 | 奇点类型（一阶极点） | B |
| 24-25 | 5 | 复级数敛散性 | C |
| 23-24 | 1 | 分式映射：圆 → 圆 | B |
| 23-24 | 2 | 围道积分（柯西积分公式） | B |
| 23-24 | 3 | 奇点类型（一阶极点） | B |
| 23-24 | 4 | 解析与 CR 方程的命题判断 | B |
| 23-24 | 5 | 复级数敛散性 | B |
| 21-22 | 1 | 分式映射：圆 → 圆 | C |
| 21-22 | 2 | 高阶极点处的围道积分 | B |
| 21-22 | 3 | 奇点类型（可去） | A |
| 21-22 | 4 | 阿贝尔定理与收敛半径 | C |
| 21-22 | 5 | 留数计算 | D |

## 一、复数方程与几何含义

形如 $z^2=(\bar z)^2$ 的方程，不要急着设 $z=x+iy$ 硬代。先把等式移项成平方差，再用 $z\pm\bar z$ 翻译成实部虚部。

::: island Formula {"tex":"z-\\bar z=2i\\operatorname{Im}z,\\qquad z+\\bar z=2\\operatorname{Re}z","label":"把复数的对称部分翻译成实部虚部","number":"1.1"}
:::

::: island Example {"index":1,"title":"24-25 第 1 题","problem":"若 $z^2=(\\bar z)^2$，则必有（　）A. $z=0$　B. $\\operatorname{Re}z=0$　C. $\\operatorname{Im}z=0$　D. $\\operatorname{Re}z\\cdot\\operatorname{Im}z=0$","steps":["移项：$z^2-\\bar z^2=0$，即 $(z-\\bar z)(z+\\bar z)=0$。","代入：$2i\\operatorname{Im}z\\cdot2\\operatorname{Re}z=0$，即 $4i\\operatorname{Re}z\\cdot\\operatorname{Im}z=0$。","故 $\\operatorname{Re}z=0$ 或 $\\operatorname{Im}z=0$：$z$ 落在虚轴或实轴上（含原点）。","逐项排除：A 漏掉了 $z=1$ 这类解；B 只剩虚轴；C 只剩实轴；只有 D 同时覆盖两条轴。"],"answer":"D。","note":"代两个数就能验：$z=1$ 时 $1=1$ 成立，排除 A；$z=i$ 时 $(-1)=(-1)$ 成立，B、C 各自只能容纳其中一个，故都不对。"}
:::

## 二、分式映射把曲线变成什么

三年考了三次，全是 $w=\dfrac{c}{z}$ 型。统一做法：反解 $z=\dfrac{c}{w}$，把 $z=x+iy$ 用 $u,v$ 表示，再代入原来的曲线方程。

::: island Formula {"tex":"z=\\frac1w=\\frac{\\bar w}{|w|^2}=\\frac{u-iv}{u^2+v^2}\\ \\Longrightarrow\\ x=\\frac{u}{u^2+v^2},\\quad y=\\frac{-v}{u^2+v^2}","label":"$w=1/z$ 的实虚部表达式：分母永远是 $u^2+v^2$","number":"2.1"}
:::

::: island Example {"index":2,"title":"24-25 第 2 题：直线映成直线","problem":"$w=\\dfrac1z$ 把 $z$ 平面上的直线 $y=x$ 变成 $w$ 平面上的（　）A. $u=-v$　B. $u^4+v^4=2$　C. $u^2+v^2=1$　D. $u=v$","steps":["用上面的代换，$y=x$ 变为 $\\dfrac{-v}{u^2+v^2}=\\dfrac{u}{u^2+v^2}$。","在 $w\\neq0$ 时约去分母：$-v=u$，即 $u=-v$。","几何上：过原点的直线被 $1/z$ 映成过原点的直线，只是方向关于虚轴对称；本题 $y=x$ 的倾角 $45^\\circ$，映像倾角 $-45^\\circ$。"],"answer":"A。","note":"原点本身没有像（$z=0$ 不在定义域），所以严格说是挖掉原点的直线 $u=-v$；选择题按整条直线选即可。"}
:::

::: island Example {"index":3,"title":"23-24 第 1 题：圆映成圆","problem":"$w=\\dfrac2z$ 把圆周 $x^2+y^2=2$ 变成（　）A. $u=2$　B. $u^2+v^2=2$　C. $u^2+v^2=\\dfrac12$　D. $u=\\dfrac12$","steps":["反解 $z=\\dfrac2w=\\dfrac{2(u-iv)}{u^2+v^2}$，故 $x=\\dfrac{2u}{u^2+v^2}$，$y=\\dfrac{-2v}{u^2+v^2}$。","算模长：$x^2+y^2=\\dfrac{4(u^2+v^2)}{(u^2+v^2)^2}=\\dfrac{4}{u^2+v^2}$。","代入 $x^2+y^2=2$：$\\dfrac{4}{u^2+v^2}=2$，即 $u^2+v^2=2$。","圆心在原点的圆被 $c/z$ 映成圆心在原点的圆，半径由 $r\\mapsto |c|/r$。"],"answer":"B。","note":"半径口诀：$|z|=r$ 在 $w=c/z$ 下变成 $|w|=\\dfrac{|c|}{r}$。本题 $|c|=2$、$r=\\sqrt2$，得 $\\sqrt2$，与 $u^2+v^2=2$ 一致。"}
:::

::: island Example {"index":4,"title":"21-22 第 1 题：同一口诀再验一次","problem":"$w=\\dfrac1z$ 把 $x^2+y^2=2$ 变成（　）A. $u^2+v^2+1=0$　B. $u^2+v^2=2$　C. $u^2+v^2=\\dfrac12$　D. $u^2+v^2+v=0$","steps":["由 $|z|^2=2$ 且 $|w|=\\dfrac1{|z|}$，直接得 $|w|^2=\\dfrac12$。","展开即 $u^2+v^2=\\dfrac12$。"],"answer":"C。","note":"A 是矛盾方程（平方和非负，不可能等于 $-1$），D 是圆心偏移的圆，属于把圆映射成圆但圆心算错的干扰项。"}
:::

::: tip 映射题的一行判据
过原点的直线 $\mapsto$ 过原点的直线；不过原点的直线 $\mapsto$ 过原点的圆；圆心在原点的圆 $\mapsto$ 圆心在原点的圆；一般圆 $\mapsto$ 一般圆或直线。先看曲线过不过原点，再看选项形状，能省掉一半计算。
:::

## 三、围道积分：先看奇点在不在圈里

选择题里的积分全是 $\displaystyle\oint\dfrac{dz}{(z-z_0)^n}$ 或其线性组合。判断顺序只有两步：奇点在不在围道内，阶数是不是 1。

::: island Table {"head":["积分","条件","值"],"rows":[["$\\displaystyle\\oint_{|z-z_0|=r}\\dfrac{dz}{(z-z_0)^n}$","$n=1$","$2\\pi i$"],["$\\displaystyle\\oint_{|z-z_0|=r}\\dfrac{dz}{(z-z_0)^n}$","$n\\ge2$ 为整数","$0$"],["$\\displaystyle\\oint_C f(z)\\,dz$","$f$ 在 $C$ 内及 $C$ 上解析","$0$"],["$\\displaystyle\\oint_C \\dfrac{f(z)}{z-z_0}\\,dz$","$z_0$ 在 $C$ 内，$f$ 解析","$2\\pi i f(z_0)$"]]}
:::

::: island Example {"index":5,"title":"24-25 第 3 题：谁不为零","problem":"下列积分中值不为零的是（　）A. $\\displaystyle\\oint_{|z|=2}\\dfrac{dz}{z-3}$　B. $\\displaystyle\\oint_{|z|=2}\\dfrac{dz}{z^3}$　C. $\\displaystyle\\oint_{|z|=1}\\dfrac{dz}{z^2-5z+6}$　D. $\\displaystyle\\oint_{|z|=1}\\dfrac{\\sin z}{z^2}dz$","steps":["A：奇点 $z=3$ 在 $|z|=2$ 外，被积函数在圆内解析，积分为 $0$。","B：$z=0$ 在圆内，但阶数 $n=3\\ge2$，积分为 $0$。","C：$z^2-5z+6=(z-2)(z-3)$，两个奇点都在 $|z|=1$ 外，积分为 $0$。","D：$\\dfrac{\\sin z}{z^2}=\\dfrac1z-\\dfrac z6+\\cdots$，$z=0$ 是一阶极点，留数为 $1$，积分为 $2\\pi i$。"],"answer":"D。","note":"这道题的设计意图是让你把「奇点在圈内」与「阶数为 1」两个条件同时用上：A、C 错在位置，B 错在阶数，只有 D 同时满足。"}
:::

::: island Example {"index":6,"title":"23-24 第 2 题：柯西积分公式直接套","problem":"$\\displaystyle\\oint_{|z|=2}\\dfrac{dz}{(z-1)(z-3)}$ 的值为（　）A. $0$　B. $-\\pi i$　C. $\\pi i$　D. 以上都不对","steps":["奇点 $z=1$、$z=3$；只有 $z=1$ 在 $|z|=2$ 内。","写成 $\\displaystyle\\oint\\dfrac{\\frac{1}{z-3}}{z-1}dz$，用柯西积分公式：$2\\pi i\\cdot\\dfrac{1}{1-3}=-\\pi i$。","或用留数：$\\operatorname{Res}(f,1)=\\dfrac{1}{1-3}=-\\dfrac12$，乘 $2\\pi i$ 得 $-\\pi i$。"],"answer":"B。","note":"若两个奇点都在圈内，由留数和为零可得积分为 $0$；本题 $z=3$ 在圈外，不能套这个结论。"}
:::

::: island Example {"index":7,"title":"21-22 第 2 题：高阶极点看系数","problem":"$\\displaystyle\\int_{|z|=5}\\dfrac{e^z}{z^{10}}dz$ 的值为（　）A. $0$　B. $\\dfrac{2\\pi i}{9!}$　C. $\\dfrac{2\\pi i}{10!}$　D. 以上都不对","steps":["展开：$e^z=\\displaystyle\\sum_{n=0}^{\\infty}\\dfrac{z^n}{n!}$，故 $\\dfrac{e^z}{z^{10}}=\\displaystyle\\sum_{n=0}^{\\infty}\\dfrac{z^{n-10}}{n!}$。","含 $\\dfrac1z$ 的项对应 $n-10=-1$，即 $n=9$，系数为 $\\dfrac1{9!}$。","留数为 $\\dfrac1{9!}$，积分为 $\\dfrac{2\\pi i}{9!}$。"],"answer":"B。","note":"这是「高阶导数公式」的变形：$\\displaystyle\\oint\\dfrac{e^z}{z^{10}}dz=\\dfrac{2\\pi i}{9!}\\left(e^z\\right)^{(9)}\\Big|_{z=0}=\\dfrac{2\\pi i}{9!}$。C 项把 $10$ 当成了求导次数，是标准干扰项。"}
:::

## 四、奇点类型：展开看最低负幂

三年各考一道。判断方法统一：在奇点处做洛朗展开，主部分（负幂项）的项数决定类型——没有负幂项是可去，有限项是极点（最高负幂的绝对值就是阶数），无限项是本性奇点。

::: island Example {"index":8,"title":"24-25 第 4 题：$z=1$ 处的阶数","problem":"$z=1$ 是 $f(z)=\\dfrac{\\sin(\\pi z)}{(1-z)^2}$ 的（　）A. 可去奇点　B. 一级极点　C. 二级极点　D. 三级极点","steps":["令 $t=z-1$，则 $1-z=-t$，$(1-z)^2=t^2$。","化简分子：$\\sin(\\pi z)=\\sin\\big(\\pi(t+1)\\big)=-\\sin(\\pi t)$。","展开：$-\\sin(\\pi t)=-\\pi t+\\dfrac{\\pi^3t^3}{6}-\\cdots$。","除 $t^2$：$f=-\\dfrac{\\pi}{t}+\\dfrac{\\pi^3}{6}t-\\cdots$，最低负幂为 $t^{-1}$。"],"answer":"B，一级极点，留数为 $-\\pi$。","note":"干扰项 C 来自「分母是平方」的直觉，但分子在 $z=1$ 处也是一阶零点，抵消掉一阶后只剩一阶极点。判断极点必须同时数分子与分母的零点阶数。"}
:::

::: island Example {"index":9,"title":"23-24 第 3 题：分子抵消一阶","problem":"$z=0$ 是 $f(z)=\\dfrac{1-\\cos z}{z^3}$ 的（　）A. 可去奇点　B. 一级极点　C. 二级极点　D. 三级极点","steps":["展开分子：$1-\\cos z=\\dfrac{z^2}{2}-\\dfrac{z^4}{24}+\\cdots$。","相除：$f=\\dfrac{1}{2z}-\\dfrac{z}{24}+\\cdots$。","最低负幂为 $z^{-1}$，故为一阶极点，留数 $\\dfrac12$。"],"answer":"B。","note":"$1-\\cos z$ 在 $0$ 处是二阶零点，除以 $z^3$ 后剩一阶极点。若把 $1-\\cos z$ 误当成一阶零点，就会选成二级极点。"}
:::

::: island Example {"index":10,"title":"21-22 第 3 题：可去奇点","problem":"$z=0$ 是 $f(z)=\\dfrac{\\sin z}{z}$ 的（　）A. 可去奇点　B. 一级极点　C. 二级极点　D. 三级极点","steps":["展开：$\\dfrac{\\sin z}{z}=1-\\dfrac{z^2}{6}+\\dfrac{z^4}{120}-\\cdots$。","没有负幂项，$z=0$ 是可去奇点。","补充定义 $f(0)=1$ 后，函数在 $0$ 处解析。"],"answer":"A。","note":"可去奇点的留数恒为 $0$，因为展开里没有 $z^{-1}$ 项。"}
:::

## 五、复级数的敛散性

复级数收敛当且仅当实部级数与虚部级数都收敛；绝对收敛当且仅当两个实级数都绝对收敛。所以这类题只要拆成两个实级数，各判各的，再合起来定性。

::: island Formula {"tex":"\\sum a_n\\ \\text{绝对收敛}\\iff\\sum|\\operatorname{Re}a_n|<\\infty\\ \\text{且}\\ \\sum|\\operatorname{Im}a_n|<\\infty","label":"复级数的绝对收敛：实虚部分头判","number":"5.1"}
:::

::: island Example {"index":11,"title":"24-25 第 5 题：一个发散拖垮整体","problem":"$\\displaystyle\\sum_{n=1}^{\\infty}\\left[\\dfrac{(-1)^n}{n}+\\dfrac{i}{n}\\right]$ 的敛散性为（　）A. 绝对收敛　B. 条件收敛　C. 发散　D. 以上都不对","steps":["实部 $\\displaystyle\\sum\\dfrac{(-1)^n}{n}$ 是交错调和级数，收敛（条件收敛）。","虚部 $\\displaystyle\\sum\\dfrac1n$ 是调和级数，发散。","复级数收敛要求实虚部都收敛，虚部发散 ⇒ 原级数发散。","顺带检查绝对收敛也不可能：模长 $\\sqrt{1/n^2+1/n^2}=\\dfrac{\\sqrt2}{n}$，其和发散。"],"answer":"C。","note":"看到「实部收敛、虚部发散」，结论一定是发散，不要再去找条件收敛的理由。"}
:::

::: island Example {"index":12,"title":"23-24 第 5 题：两边都收敛但不是绝对","problem":"$\\displaystyle\\sum_{n=1}^{\\infty}\\left[\\dfrac{(-1)^n}{n}+\\dfrac{i}{n^2}\\right]$ 的敛散性为（　）A. 绝对收敛　B. 条件收敛　C. 发散　D. 以上都不对","steps":["实部交错调和级数收敛，虚部 $p=2$ 级数收敛 ⇒ 原级数收敛。","判绝对：模长 $\\sqrt{\\dfrac{1}{n^2}+\\dfrac{1}{n^4}}\\ge\\dfrac1n$，而 $\\sum\\dfrac1n$ 发散 ⇒ $\\sum|a_n|$ 发散。","收敛但不绝对收敛，即条件收敛。"],"answer":"B。","note":"原卷从 $n=0$ 写起，$\\dfrac{(-1)^0}{0}$ 无意义，按 $n\\ge1$ 理解。考试时遇到这种下标问题直接在卷面注明即可，不影响选项。"}
:::

## 六、命题判断与留数

这类题不靠计算，靠反例。把每个选项找一个最熟悉的函数代进去，能推翻就划掉，剩下的就是答案。

::: island Example {"index":13,"title":"23-24 第 4 题：四个命题哪个对","problem":"下列命题中正确的是（　）A. 设 $x,y$ 为实数，则 $|\\cos(x+iy)|\\le1$　B. 若 $z_0$ 是 $f$ 的奇点，则 $f$ 在 $z_0$ 不可导　C. 若 $u,v$ 在 $D$ 内满足 CR 方程，则 $f=u+iv$ 在 $D$ 内解析　D. 若 $f$ 在 $D$ 内解析，则 $\\overline{f(z)}$ 在 $D$ 内也解析","steps":["A：用 $|\\cos(x+iy)|^2=\\cos^2x+\\sinh^2y$，$y$ 增大时无界，例如 $y=2$ 时已大于 $1$，错误。","C：CR 方程只是解析的必要条件，还需要 $u,v$ 可微（偏导连续）。仅满足 CR 不能保证解析，错误。","D：取 $f(z)=z$，则 $\\overline{f(z)}=\\bar z$，$\\bar z$ 不解析（CR 方程不成立），错误。","B：按教材约定，奇点就是不解析的点，因此在该点必不可导；选 B。"],"answer":"B。","note":"严格地说，$|z|^2$ 在 $0$ 处可导却不解析，所以「不解析 ⇒ 不可导」并非普遍真理。但 A、C、D 都有明确反例，本题只能选 B——选择题的正确答案由排除法确定，不必为 B 的措辞纠结。"}
:::

::: island Example {"index":14,"title":"21-22 第 4 题：收敛半径与点的位置","problem":"$\\displaystyle\\sum_{n=0}^{\\infty}c_n(z-i)^n$ 在 $z=-2i$ 处收敛，则该级数在 $z=2+3i$ 点（　）A. 条件收敛　B. 发散　C. 绝对收敛　D. 不能确定","steps":["幂级数中心 $z_0=i$，在 $z=-2i$ 收敛 ⇒ 收敛半径 $R\\ge|-2i-i|=3$。","看 $z=2+3i$ 到中心的距离：$|2+3i-i|=|2+2i|=2\\sqrt2\\approx2.83$。","因 $2\\sqrt2<3\\le R$，该点在收敛圆内部，级数绝对收敛。","若 $z=-2i$ 是条件收敛，说明 $R$ 恰好等于 $3$，更说明内部绝对收敛。"],"answer":"C。","note":"$2\\sqrt2\\approx2.83<3$ 是关键比较；$\\sqrt{2^2+2^2}$ 若算成 $4$，会误判为发散。"}
:::

::: island Example {"index":15,"title":"21-22 第 5 题：一阶极点的留数","problem":"设 $f(z)=\\dfrac{e^z}{z^2+1}$，则 $\\operatorname{Res}\\left[\\dfrac{e^z}{z^2+1},i\\right]=$（　）A. $-\\dfrac{ie}{2}$　B. $-\\dfrac e2$　C. $\\dfrac{i}{2e}$　D. $-\\dfrac{i}{2e}$","steps":["$z^2+1=(z-i)(z+i)$，$z=i$ 是一阶极点。","商函数公式：$P=e^z$，$Q=z^2+1$，$Q'(i)=2i$。","留数 $=\\dfrac{e^i}{2i}=-\\dfrac{i}{2}e^{i}$。","数值上 $e^i\\approx0.540+0.842i$，故留数 $\\approx0.421-0.270i$。"],"answer":"四个选项都不等于 $-\\dfrac{i}{2}e^{i}$；若题面为 $\\dfrac{e^{iz}}{z^2+1}$，则留数为 $-\\dfrac{i}{2e}$，选 D。","note":"按题面 $e^z$ 应得 $-\\dfrac i2e^{i}$；选项中同时出现 $\\dfrac{i}{2e}$ 与 $-\\dfrac{i}{2e}$，说明命题人心里是 $e^{iz}$（此时 $e^{i\\cdot i}=e^{-1}$）。A 是把 $e^{i}$ 当作 $e$ 的典型错法。考场上按命题意图选 D，并在旁边注一句原函数疑为 $e^{iz}$。"}
:::

## 七、通用解法与变式训练

::: island Steps {"items":[{"title":"先定性","text":"映射题看曲线过不过原点；积分题先画圈、标奇点；奇点题先展开。"},{"title":"再算数","text":"复数方程分离实虚部；映射用 $z=c/w$；积分用柯西公式或留数；奇点看最低负幂。"},{"title":"排除干扰","text":"选项常成对出现（如 $\\pm\\pi i$、$2\\pi i/9!$ 与 $2\\pi i/10!$），差别正是指向易错点，用它反查自己是否漏了阶数或符号。"},{"title":"留 30 秒复核","text":"积分为零的题问「不为零」，奇点题问「几级」，方向题问「正向」，读错一个字就全错。"}]}
:::

::: island Example {"index":16,"title":"变式 1：同型复数方程","problem":"若 $z^2=-(\\bar z)^2$，则 $z$ 满足什么条件？","steps":["移项：$z^2+\\bar z^2=0$，即 $2\\operatorname{Re}(z^2)=0$。","设 $z=x+iy$，则 $z^2=(x^2-y^2)+2ixy$，实部 $x^2-y^2=0$。","故 $|x|=|y|$：$z$ 落在两条角平分线 $y=\\pm x$ 上（含原点）。"],"answer":"$\\operatorname{Re}z=\\pm\\operatorname{Im}z$，即 $z$ 位于 $y=x$ 或 $y=-x$ 上。","note":"与真题对照：真题是「乘积为零」（两条坐标轴），变式是「平方差为零」（两条角平分线），几何上正好相差 $45^\\circ$ 旋转。"}
:::

::: island Example {"index":17,"title":"变式 2：不为零的围道积分","problem":"计算 $\\displaystyle\\oint_{|z|=1}\\dfrac{\\cos z}{z^3}dz$。","steps":["展开：$\\cos z=1-\\dfrac{z^2}{2}+\\dfrac{z^4}{24}-\\cdots$。","相除：$\\dfrac{\\cos z}{z^3}=\\dfrac{1}{z^3}-\\dfrac{1}{2z}+\\dfrac{z}{24}-\\cdots$。","留数为 $-\\dfrac12$，故积分为 $2\\pi i\\cdot\\left(-\\dfrac12\\right)=-\\pi i$。"],"answer":"$-\\pi i$。","note":"与 24-25 第 3 题 D 项只差一个符号与系数：$\\sin z/z^2$ 留数为 $1$，$\\cos z/z^3$ 留数为 $-1/2$，展开时看清楚常数项。"}
:::

## 八、易错点

- 把 $z^2=(\bar z)^2$ 直接开方得 $z=\pm\bar z$，丢掉 $z=0$ 之外的两族解。
- 映射题忘记反解 $z=c/w$，直接在 $w=1/z$ 里令 $z=x+iy$ 硬算，符号容易错。
- 围道积分只看奇点在不在圈内，忘记阶数 $n\ge2$ 时积分为零。
- 判断极点阶数时只数分母次数，不数分子的零点阶数。
- 复级数只判实部就下结论，忽略虚部发散。
- 留数题把 $e^i$ 当成 $e$，或忘记 $Q'(i)=2i$ 这一因子。
