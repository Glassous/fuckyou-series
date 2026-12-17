---
title: Matplotlib 数据可视化
desc: plot 折线 · scatter 散点 · hist 直方图 · bar / barh 条形 · pie 饼图 · subplot 子图 · 中文显示
order: 1
tags: [核心, Matplotlib]
---

::: tip 考点
往年题里 Matplotlib 只出 1 道：**`subplot(2,2,1)` 参数含义**（2 行 2 列布局中的第 1 个子图）。
其余高频考点是：**每种图的函数名与用途**（`plot` 折线、`scatter` 散点、`hist` 直方图、`bar`/`barh` 条形图、`pie` 饼图）、**中文显示两行配置**、`barh` 是横向条形图。
:::

## 1. 基本绘图流程

```python
import numpy as np
import matplotlib.pyplot as plt

x = np.array([1, 2, 3, 4])
y = np.array([2, 3, 5, 7])
plt.plot(x, y)          # 绘制折线图
plt.show()              # 显示图形
```

常见套路（课件统一写法）：

```python
plt.rcParams['font.sans-serif'] = ['SimHei']   # 显示中文（Windows 用黑体）
plt.rcParams['axes.unicode_minus'] = False     # 正常显示负号
f = plt.figure(figsize=(8, 4), dpi=80)         # 画布大小（宽 8 英寸、高 4 英寸）、分辨率
```

- `figure(figsize=(w, h), dpi=n)`：创建画布；`dpi` 越大越清晰。`f.set_facecolor((r, g, b))` 可设背景色。
- `show()` 显示图形；`savefig('路径.png', dpi=...)` 保存图片（要在 `show()` 之前保存，否则可能保存成空白）。
- 不设置 `font.sans-serif` 时，标题/标签里的中文会显示成方框；不设置 `axes.unicode_minus=False` 时，负号会显示异常。

## 2. 子图：subplot / add_subplot

| 写法 | 说明 |
|---|---|
| `plt.subplot(2, 2, 1)` 或 `plt.subplot(221)` | 把画布分成 **2 行 2 列**，选中第 **1** 个子图 |
| `fig.add_subplot(2, 2, 1)` | 在 `fig` 画布上创建并选中第 1 个子图 |
| `fig, axes = plt.subplots(2, 2)` | 一次创建 2×2 子图对象数组（现代常用） |

- 三个参数含义：**行数、列数、子图编号**；编号从 1 开始、按**行优先**从左到右从上到下，最大为 `row * col`。
- 分块写法 `subplot(2, 2, 1)` 与 `subplot(221)` 等价。
- 调用 `subplot` 选中某个子图后，后面的 `plot`、`title`、`xlabel`、`legend` 都作用于该子图。
- 多子图用 `add_subplot` 时，图例、标题用子图对象的方法：`ax1.plot(x, x)`、`ax1.legend(['y=x'])`。

::: exam 往年题 2-9
使用 `subplot(2,2,1)` 时，该参数的含义是（ ）。
A. 在 2 行 2 列的布局中创建第 1 个子图　B. 在 1 行 2 列的布局中创建第 2 个子图　C. 创建长度为 2 的子图　D. 在位置 (2,2) 创建第 1 个子图
**答案：A**。
:::

```python
fig = plt.figure(figsize=(8, 6), dpi=80)
x = np.arange(0, 10)
ax1 = fig.add_subplot(2, 2, 1); ax1.plot(x, x);    ax1.legend(['y=x'])
ax2 = fig.add_subplot(2, 2, 2); ax2.plot(x, -x, 'r'); ax2.legend(['y=-x'])
ax3 = fig.add_subplot(2, 2, 3); ax3.plot(x, x ** 2, 'b')
ax4 = fig.add_subplot(2, 2, 4); ax4.plot(x, x ** 3, 'g'); ax4.legend(['y=x^3'], loc='lower right')
plt.show()
```

## 3. 坐标轴、标题、图例与文本

| 函数 | 作用 | 常用参数 |
|---|---|---|
| `plt.title(s)` | 图标题 | `fontsize` |
| `plt.xlabel(s)` / `plt.ylabel(s)` | x / y 轴标签 | `fontsize` |
| `plt.xlim(a, b)` / `plt.ylim(a, b)` | 设置坐标轴**范围**（元组或两个数） | — |
| `plt.xticks(ticks, labels, rotation=0)` | 设置刻度位置与刻度文字 | `fontsize`、`rotation` 旋转角度 |
| `plt.yticks(...)` | 同上，作用于 y 轴 | — |
| `plt.grid(True)` | 显示网格线（默认 `False`） | — |
| `plt.legend(labels, loc='best', fontsize=10)` | 图例；`labels` 为列表 | `loc`：`'upper left'`、`'lower right'`、`'upper center'`、`'center'` 等 |
| `plt.text(x, y, s)` | 在坐标 `(x, y)` 处写文字 | `fontsize`、`color` |
| `plt.axis('off')` / `plt.axis('equal')` | 关闭坐标轴 / 等比例 | — |

::: warning `legend` 的两种常见写法
1. 先画图再给标签：`plt.legend(['sin', 'cos'], fontsize=12)`；
2. 画图时写 `label=`：`plt.plot(x, y, label='sin')`，再 `plt.legend()`。

两种写法的标签**顺序要与画图顺序对应**。
:::

## 4. 折线图与散点图

### 4.1 plot(x, y, fmt)

`fmt` 格式串 = `[颜色][点型][线型]`，例如 `'bo-'` 表示蓝色、圆点、实线；`'r--'` 表示红色破折线。也可以用关键字单独指定（推荐，可读性好）：

```python
plt.plot(x, y, color='red', marker='o', linestyle='-',
         linewidth=1, markersize=6, alpha=0.6)
```

| 类别 | 取值（简写） |
|---|---|
| 颜色 `color` / `c` | `b` 蓝、`g` 绿、`r` 红、`y` 黄、`c` 青、`k` 黑、`m` 品红、`w` 白 |
| 点型 `marker` | `o` 圆、`.` 点、`s` 方块、`p` 五边形、`*` 星、`+` 加号、`x` 叉、`d`/`D` 菱形、`^`/`v`/`<`/`>` 三角、`h`/`H` 六边形、`,` 像素点 |
| 线型 `linestyle` / `ls` | `'-'` 实线（默认）、`'--'` 破折线、`'-.'` 点划线、`':'` 点线、`'steps'` 阶梯线、`'None'` 不画线 |
| 其他 | `linewidth`/`lw` 线宽、`markersize` 点大小、`alpha` 透明度（0~1，越大越不透明）、`label` 图例标签 |

::: note 画多条线
多次调用 `plt.plot()` 即可在同一张图上画多条折线，再用一个 `plt.legend([...])` 统一加图例；或每次 `plot(..., label='...')` 后调用 `plt.legend()`。
:::

### 4.2 scatter(x, y)

| 参数 | 说明 |
|---|---|
| `x, y` | 横、纵坐标数据 |
| `s` | 点的大小（面积）；**可以传列表**让每个点大小不同 |
| `color` / `c` | 颜色；**可以传颜色列表**让每个点颜色不同 |
| `marker` | 点型（默认 `'o'`） |
| `alpha` | 透明度 0~1 |

```python
x = np.linspace(0, 16, 10)
y = x ** 3
size = [20 + i ** 3 for i in range(10)]
c = ['red' if i % 2 == 0 else 'blue' for i in range(10)]
plt.scatter(x, y, color=c, s=size, alpha=0.7)
plt.legend(['y=x^3'], fontsize=10)
```

- 散点图反映两个变量之间的**相关关系**。
- `scatter` 不能一次调用画不同形状的点：分类显示不同点型时，**按类别分别调用多次 `scatter`**（如类别 0 用 `marker='o'` 红色，类别 1 用 `marker='+'` 蓝色）。

## 5. 直方图 plt.hist()

直方图用于展示**连续数据的分布**：先把数据分成若干区间（bins），统计每个区间内数据出现的频数/频率。

```python
(n_arr, bins, patches) = plt.hist(x, bins=10, density=None,
        color=None, facecolor=None, edgecolor=None,
        alpha=None, label=None, stacked=False, **kwargs)
```

| 参数 | 说明 |
|---|---|
| `x` | 数据数组（一维） |
| `bins` | 分组数或区间边界（课件示例 `plt.hist(d, 30, ...)` 表示分 30 组） |
| `density` | `0`/`False`：纵轴为**频数**（默认）；`1`/`True`：纵轴为**概率密度**（面积和为 1） |
| `color` / `facecolor` | 柱体填充色 |
| `edgecolor` | 柱体边框颜色（如 `'white'`、`'k'`） |
| `alpha` | 透明度 |
| `label` | 图例标签 |
| `stacked` | 多组数据时是否堆叠 |

- **返回值**是三元组 `(n, bins, patches)`：`n` 为各柱子高度数组，`bins` 为分组边界数组，`patches` 为柱子对象列表。
- 常配合 `plt.plot(bins, y, 'r-')` 在直方图上叠加正态分布密度曲线。

```python
np.random.seed(0)
d = np.random.normal(0, 1, 10000)
n, bins, patches = plt.hist(d, 30, density=1, facecolor='blue',
                            alpha=0.8, edgecolor='white', lw=1)
plt.show()
```

::: warning `hist` 不是 `hint`
课件文字里有一处把 `hist()` 误写成 `hint()`，函数名正确拼写是 **`hist`**（histogram 的缩写）。
:::

## 6. 条形图：bar 与 barh

| 函数 | 方向 | 必需参数 | 宽/高参数 |
|---|---|---|---|
| `plt.bar(x, height, width=0.8, color='r', alpha=0.8, ...)` | **竖放**（柱子高度表示数值） | `x` 类别位置、`height` 柱子高度 | `width` 柱宽，默认 0.8 |
| `plt.barh(y, width, height=0.8, color='r', alpha=0.8, ...)` | **横放**（柱子长度表示数值） | `y` 类别位置、`width` 柱子长度 | `height` 柱高，默认 0.8 |

公共参数：`tick_label` 类别标签（如年份元组）、`edgecolor` 边框颜色、`label` 图例标签、`alpha` 透明度、`color` 可为单个颜色或**颜色列表**（每个柱子不同色）。

```python
x = ('2016', '2017', '2018', '2019', '2020')
y = [177, 201, 238, 290, 341]
plt.bar(x, y, color='b', width=0.45, tick_label=x, edgecolor='k')
plt.title('我国硕士研究生报考人数(2016-2020年)', fontsize=13)
plt.show()
```

```python
plt.barh(y, w, height=0.5, color=['g', 'r', 'b', 'g', 'b'], tick_label=y)
plt.xlabel('人数', fontsize=12)
plt.ylabel('年份', fontsize=12)
```

### 6.1 并列条形图（多次调用 + 错开横坐标）

```python
x = ('2016', '2017', '2018', '2019', '2020')
h1, h2, h3 = [765, 795, 820, 834, 874], [177, 201, 238, 290, 341], [59, 72.2, 76.3, 80, 111.4]
bar_width = 0.6
bar1 = np.arange(0, len(x) * 2, 2)      # 第一组柱子的位置：0, 2, 4, 6, 8
bar2 = bar1 + bar_width                 # 第二组右移一个柱宽
bar3 = bar2 + bar_width                 # 第三组再右移
plt.bar(bar1, height=h1, width=bar_width, color='b', label='毕业人数')
plt.bar(bar2, height=h2, width=bar_width, color='g', label='报考人数')
plt.bar(bar3, height=h3, width=bar_width, color='r', label='录取人数')
plt.xticks(bar1 + bar_width, x, fontsize=12)   # 刻度对准三组柱子的中间
plt.legend(loc='upper left')
```

**要点**：每组类别占 `len(组数) * 柱宽` 的宽度；用 `label=` + `plt.legend()` 区分图例；`xticks` 的位置要放在这一组柱子的中间。

## 7. 饼图 plt.pie()

```python
plt.pie(x, explode=None, labels=None, colors=None, autopct=None,
        pctdistance=0.6, shadow=False, labeldistance=1.1,
        startangle=None, radius=None, **kwargs)
```

| 参数 | 说明 |
|---|---|
| `x` | 各部分数值（自动归一化成比例） |
| `explode` | 列表，指定每一项离圆心的距离（几个半径），0 表示不突出，如 `[0, 0, 0.1]` |
| `labels` | 每一项的名称列表 |
| `colors` | 颜色列表 |
| `autopct` | 百分比显示格式，如 `'%1.1f%%'`、`'%1.0f%%'`（**有两个 `%`**，第一个是格式符，最后一个要写 `%%` 才输出百分号） |
| `pctdistance` | 百分比文字距圆心的距离，默认 0.6 |
| `labeldistance` | 标签文字距圆心的距离，默认 1.1 |
| `shadow` | 是否画阴影，默认 `False` |
| `startangle` | 起始角度（默认从 x 轴正方向逆时针） |
| `radius` | 饼图半径 |

```python
label = ['幼儿园', '小学生', '初中生', '高中生', '高校生', '研究生', '其他']
data = [4713.88, 10561.24, 4827.14, 3994.9, 3715.63, 286.37, 101]
exp = [0, 0, 0, 0, 0.1, 0, 0.32]
plt.pie(x=data, labels=label, explode=exp, shadow=True, autopct='%1.0f%%')
plt.legend()
plt.show()
```

## 8. 动态图（了解即可）

课件用 `plt.ion()` 打开交互模式，在循环里 `plt.cla()` / `plt.clf()` 清屏、重新绘图、`plt.pause(0.2)` 暂停，再用 `imageio` 把每帧 `savefig` 的图片合成为 `.gif`；最后 `plt.ioff()` 关闭交互模式。另一种写法是用 `matplotlib.animation.FuncAnimation(fig, func, frames, interval)`。期末只需认识概念，不必手写。

## 9. 函数速查

| 需求 | 函数 |
|---|---|
| 折线图 | `plt.plot(x, y, fmt, ...)` |
| 散点图 | `plt.scatter(x, y, s=, color=, marker=, alpha=)` |
| 直方图 | `plt.hist(x, bins, density=0/1, ...)` → `(n, bins, patches)` |
| 竖放条形图 | `plt.bar(x, height, width=0.8, tick_label=, color=, edgecolor=)` |
| 横放条形图 | `plt.barh(y, width, height=0.8, tick_label=, color=)` |
| 饼图 | `plt.pie(x, labels=, explode=, autopct='%1.1f%%', shadow=)` |
| 画布 / 子图 | `plt.figure(figsize=, dpi=)`、`fig.add_subplot(r, c, k)`、`plt.subplot(r, c, k)` |
| 标题 / 轴标签 / 范围 / 刻度 | `title`、`xlabel`/`ylabel`、`xlim`/`ylim`、`xticks`/`yticks` |
| 图例 / 网格 / 文本 / 保存 / 显示 | `legend`、`grid(True)`、`text(x, y, s)`、`savefig`、`show` |

## 10. 自测

::: details 1. 要在同一画布上画 3 行 1 列的 3 个子图，第 2 个子图怎么选中？第 1 个子图的标题怎么设？
`plt.subplot(3, 1, 2)` 或 `fig.add_subplot(3, 1, 2)`；选中后用 `plt.title('...')`（用 add_subplot 返回的 `ax` 时是 `ax.set_title('...')`）。
:::

::: details 2. 下列哪个函数画的是直方图？
`plot`、`scatter`、`hist`、`pie`、`barh` → **`hist`**。`barh` 是横放条形图，`scatter` 是散点图。
:::

::: details 3. `plt.pie(data, autopct='%1.1f%%')` 中为什么要写两个 `%`？
在 `%` 格式化里 `%%` 表示输出一个字面百分号；`%1.1f` 输出保留 1 位小数的数值，两者合起来就是 `12.3%`。
:::

::: details 4. 画出来的图中文全是方框，怎么修？
在绘图前设置：
```python
plt.rcParams['font.sans-serif'] = ['SimHei']
plt.rcParams['axes.unicode_minus'] = False
```
:::
