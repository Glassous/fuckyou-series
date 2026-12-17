---
title: NumPy 数组计算
desc: ndarray 属性 · 创建与变形 · 索引切片 · 广播 · axis 统计 · 随机数 · 线性代数 · 文件读写
order: 1
tags: [核心, NumPy]
---

::: tip 考点
往年题中 NumPy 占 **5 道单选**：`np.max`、`.size`、`a * 2` 广播、`arr.sum(axis=0)`、`np.mean`。这些全是“看懂代码写结果”的送分题。
PTA 练习 9 的编程题也只考 **创建/索引/布尔索引/统计/linspace**，把本页函数表和 5 道 PTA 例题练熟即可。
:::

## 1. ndarray 与属性

```python
import numpy as np
a = np.array([[1, 2, 3], [4, 5, 6]])
```

| 属性 | 含义 | `a` 的值 |
|---|---|---|
| `a.ndim` | 维数（轴数） | `2` |
| `a.shape` | 各维度大小组成的**元组** | `(2, 3)` |
| `a.size` | 元素总数（`shape` 各数相乘） | `6` |
| `a.dtype` | 元素类型 | `int32` / `int64`（与平台有关） |
| `a.itemsize` | 单个元素所占字节数 | `4` 或 `8` |
| `a.nbytes` | 全部元素所占字节数 = `size * itemsize` | — |
| `a.T` | 转置（二维数组行列互换） | 形状 `(3, 2)` |

::: exam 往年题 2-7
NumPy 中统计数组元素个数的方法是（ ）。
A. `.size`　B. `.shape`　C. `.dtype`　D. `.ndim`
**答案：A**。`.shape` 是各维长度，`.dtype` 是类型，`.ndim` 是维数。
:::

::: warning 类型推断
`np.array([1, 2])` 默认整数（int32/int64）；`np.array([1, 2.5])` 只要有一个小数，全部变 `float64`；`np.array([1, True])` 会变成整数。需要指定类型时写 `np.array([1, 2], dtype=float)`，或用 `a.astype(int)` 转换（返回新数组）。
:::

## 2. 创建数组

### 2.1 从已有序列创建

```python
np.array([1, 2, 3])              # array([1, 2, 3])
np.array([[1, 2], [3, 4]])       # 二维数组
np.array((1, 2, 3), dtype=float) # array([1., 2., 3.])
np.array(range(5))               # array([0, 1, 2, 3, 4])
```

### 2.2 等差数列 arange / linspace / logspace

| 函数 | 说明 | 示例 → 结果 |
|---|---|---|
| `np.arange(stop)` | 同 `range`：`[0, stop)` 步长 1 | `arange(5)` → `[0 1 2 3 4]` |
| `np.arange(start, stop[, step])` | **不含终值** stop | `arange(1, 10)` → `[1 ... 9]`；`arange(0, 1, 0.2)` → `[0. 0.2 0.4 0.6 0.8]` |
| `np.linspace(start, stop, num=50)` | 等间隔取 `num` 个，**包含终值** stop | `linspace(0, 10, 5)` → `[ 0. 2.5 5. 7.5 10. ]` |
| `np.linspace(start, stop, num, endpoint=False)` | 不含终值 | — |
| `np.logspace(start, stop, num=50)` | $10^{start}$ 到 $10^{stop}$ 的等比数列 | `logspace(0, 2, 5)` → `[1. 3.162 10. 31.62 100.]` |

::: warning 易错
`arange` 不含终值、`linspace` **包含终值且个数由第三个参数决定**。`np.linspace(5.8, 7.2, 10)` 是 10 个数，不是步长 10。
:::

### 2.3 特殊数组

| 函数 | 说明 | 示例 |
|---|---|---|
| `np.zeros(shape)` | 全 0 数组（默认 float） | `zeros((2, 3))` |
| `np.ones(shape)` | 全 1 数组（默认 float） | `ones((4, 4))` → 元素 `1.` |
| `np.full(shape, val)` | 全部填充 `val` | `full((2, 2), 7)` |
| `np.eye(N, M=None, k=0)` | 单位矩阵（`k` 为对角线偏移） | `eye(3)` |
| `np.identity(N)` | N 阶单位矩阵 | `identity(2)` → `[[1. 0.] [0. 1.]]` |
| `np.diag(v, k=0)` | 用 `v` 构造对角矩阵，或取矩阵的第 `k` 条对角线 | `diag([1, 2, 3])` |
| `np.empty(shape)` | 只分配内存、不初始化（内容随机） | 不常用 |
| `np.tile(A, reps)` | 把数组 `A` 整体按 `reps` 重复平铺 | `tile([1, 2], 3)` → `[1 2 1 2 1 2]`；`tile([1, 2], (2, 2))` → 2×4 |
| `np.repeat(a, repeats)` | 把**每个元素**重复 `repeats` 次 | `repeat([1, 2, 3], 2)` → `[1 1 2 2 3 3]` |

::: note 区分 tile 与 repeat
`tile` 是“把整个数组当一块重复”，`repeat` 是“每个元素各自重复”。`np.repeat` 可多个维度重复，`tile` 按 reps 指定每个轴的平铺次数。
:::

### 2.4 特殊值 nan 与 inf

- `np.nan`：Not a Number（缺失值、未定义运算如 `inf - inf`）；`np.inf`：无穷大（如数组除以 0）。**两者都是 `float` 类型**。
- Python 列表里 `1 / 0` 报 `ZeroDivisionError`，但 NumPy 数组除以 0 **不报错**，结果是 `inf` / `-inf` / `nan` 并给出警告。
- 判断用 `np.isnan(a)`、`np.isinf(a)`、`np.isfinite(a)`，返回布尔数组；`nan == nan` 为 `False`。

## 3. 随机数组（np.random）

| 函数 | 作用 |
|---|---|
| `np.random.seed(n)` | 设置随机种子，结果可复现 |
| `np.random.random(size)` | `[0, 1)` 随机小数，`size` 为形状 |
| `np.random.rand(d0, d1, ...)` | `[0, 1)` 随机小数，参数直接写维度 `rand(2, 3)` |
| `np.random.randn(d0, d1, ...)` | 标准正态分布随机小数 |
| `np.random.normal(loc, scale, size)` | 正态分布（均值、标准差、形状） |
| `np.random.uniform(low, high, size)` | 均匀分布 |
| `np.random.randint(low, high=None, size=None)` | 整数，范围 `[low, high)`，**不含 high**；只写一个参数时是 `[0, low)` |
| `np.random.choice(a, size=None, replace=True, p=None)` | 从 `a` 中抽样；`replace=False` 不放回，`p` 为概率 |
| `np.random.permutation(x)` | 打乱顺序并**返回新数组**，原对象不变；`x` 为整数 n 时返回 `0~n-1` 的乱序数组 |
| `np.random.shuffle(x)` | **原地**打乱数组（或列表），无返回值 |

::: note permutation 与 shuffle 的区别
`permutation(x)` **不修改原数据**，把打乱后的新数组返回给你；`shuffle(x)` 直接在**原数组上**打乱，返回值是 `None`。
:::

::: warning 课件里的写法有两处要澄清
1. 课件示例写了 `np.shuffle(x)` —— 正确写法是 **`np.random.shuffle(x)`**，`np.shuffle` 不存在。
2. 课件对 `randint` 的描述是“最小值不低于 low、最大值不超过 high”，实际是**前闭后开** `[low, high)`，`np.random.randint(2, 10, size=(2, 5))` 取不到 10。
:::

```python
np.random.seed(0)
np.random.randint(1, 10, size=5)    # 5 个 [1, 10) 的整数
np.random.rand(2, 3)                # 2 行 3 列 [0, 1) 小数
np.random.randn(3, 3)               # 3 行 3 列标准正态
```

## 4. 索引、切片与变形

### 4.1 一维与二维索引

```python
a = np.arange(1, 10).reshape(3, 3)
# a = [[1 2 3]
#      [4 5 6]
#      [7 8 9]]
a[0, 2]        # 3        第 0 行第 2 列
a[1]           # [4 5 6]  第 1 行
a[1, :]        # [4 5 6]  第 1 行全部
a[:, 1]        # [2 5 8]  第 1 列全部
a[0:2, 1:]     # [[2 3] [5 6]]  前两行、第 1 列及之后
a[::-1]        # 行倒序
a[:, ::-1]     # 列倒序
```

- `a[i:j]` 切片是**视图**（不复制数据）：修改切片会影响原数组，需要独立副本用 `slice.copy()` 或 `np.array(切片)`。
- **布尔索引**：`a[a > 5]` 返回满足条件的元素组成的**一维数组** `[6 7 8 9]`。
- **整数数组索引（花式索引）**：`a[[0, 2]]` 取第 0、2 行；`a[[0, 2], [0, 2]]` 取 `(0,0)` 和 `(2,2)` 两个元素 `[1 9]`；`a[np.ix_([0,2],[0,2])]` 取对应行列组成的子矩阵。
- 负索引同列表：`a[-1, -1]` 是右下角元素。

### 4.2 变形

| 方法 | 说明 |
|---|---|
| `a.reshape(shape)` | 改变形状，元素总数必须不变；可用 `-1` 自动推算一个维度；返回视图/新数组 |
| `a.resize(shape)` | 原地改变形状（元素不够补 0，多了截断） |
| `a.ravel()` / `a.flatten()` | 拉平为一维；`ravel` 返回视图，`flatten` 返回副本 |
| `a.transpose()` / `a.T` | 转置 |
| `np.expand_dims(a, axis)` | 增加一个长度为 1 的维度 |
| `np.squeeze(a)` | 去掉长度为 1 的维度 |

```python
a = np.arange(6)            # [0 1 2 3 4 5]
b = a.reshape(2, 3)         # [[0 1 2] [3 4 5]]
a.reshape(2, -1)            # 自动算成 (2, 3)
a.reshape(-1, 2)            # 形状 (3, 2)
```

## 5. 数组运算与广播

- **同形状数组**四则运算：对应位置元素逐个运算。
- **数组与标量**运算：标量自动“广播”到每个元素。
- **不同形状**：按广播规则扩展（从最后一维往前比较，每一维要么相等、要么其中一个为 1）。对二维数组 `(m, n)`：
  - 与 `(n,)` 相加：向量广播到每一行，**每行都加上同一个向量**；
  - 与 `(m, 1)` 相加：每行加上该行对应的一个数；
  - 与 `(1, n)` 相加：每行加上同一个长度 n 的向量；
  - 与 `(m,)` **不能**直接相加（列数 m≠n 时），需要先 `reshape(m, 1)`。

```python
a = np.array([1, 2, 3, 4])
a * 2        # array([2, 4, 6, 8])   逐元素乘 2
a + a        # array([2, 4, 6, 8])
a > 2        # array([False, False,  True,  True])
a[a > 2]     # array([3, 4])
np.any(a > 3)   # True    任一满足
np.all(a > 0)   # True    全部满足
np.where(a > 2, a, 0)   # array([0, 0, 3, 4])  条件选择
```

::: exam 往年题 2-8
```python
import numpy
a = numpy.array([1, 2, 3, 4])
```
`a * 2` 的结果是（ ）。
A. `[2 4 6 8]`　B. `[2,4,6,8]`　C. `[1,2,3,4,1,2,3,4]`　D. error
**答案：A**。NumPy 数组与标量相乘是逐元素乘，结果是 ndarray，打印时元素用空格分隔、无逗号。
:::

### 5.1 元素相乘 `*`、矩阵乘法 `dot` / `@`

| 写法 | 含义 |
|---|---|
| `a * b` | **逐元素相乘**（要求可广播） |
| `np.dot(a, b)` / `a @ b` | 矩阵乘法 / 点积（维数要匹配） |
| `np.mat(a) * np.mat(b)` | 转成矩阵后的 `*` 才是矩阵乘法 |
| `np.multiply(a, b)` | 逐元素相乘 |

## 6. 统计与 axis

先记住轴的方向：对二维数组 `arr`（形状 `(m, n)`）：

- **`axis=0`**：沿行方向（竖直向下）压缩，每列得到一个结果，结果长度 = **列数 n**。课件措辞叫“对行操作（固定列）”。
- **`axis=1`**：沿列方向（水平向右）压缩，每行得到一个结果，结果长度 = **行数 m**。课件措辞叫“对列操作（固定行）”。
- **不写 `axis`**：对整个数组所有元素统计，返回一个标量。

| 函数（`a.xxx()` 或 `np.xxx(a)`） | 作用 |
|---|---|
| `sum` | 求和 |
| `prod` | 求积 |
| `mean` | 平均值 |
| `std` / `var` | 标准差 / 方差 |
| `min` / `max` | 最小值 / 最大值 |
| `argmin` / `argmax` | 最小 / 最大元素的**下标**（不写 axis 时是拉平后的下标） |
| `ptp` | 极差 = `max - min` |
| `cumsum` / `cumprod` | 累计和 / 累计积 |
| `median`（`np.median`） | 中位数 |
| `average`（`np.average`，可带 `weights`） | 加权平均 |

```python
arr = np.arange(1, 21).reshape(4, 5)

arr.sum()               # 210   所有元素之和
arr.sum(axis=0)         # [34 38 42 46 50]       每列之和（5 个数）
arr.sum(axis=1)         # [15 40 65 90]          每行之和（4 个数）
arr.mean(axis=0)        # [ 8.5  9.5 10.5 11.5 12.5]  每列平均
arr.max(axis=1)         # [ 5 10 15 20]          每行最大值
arr.argmax(axis=0)      # [3 3 3 3 3]            每列最大值所在的行号
arr.cumsum()            # 拉平后累加的一维数组
np.ptp(arr, axis=0)     # [15 15 15 15 15]       每列极差 20-5
```

::: exam 往年题 2-6 / 2-11 / 2-13
- `arr = np.array([10, 20, 30, 40, 50])`，`np.max(arr)` → **50**（D）。
- `arr = np.array([2, 4, 6, 8, 10])`，`np.mean(arr)` → `(2+4+6+8+10)/5 = 6`（B）。
- `arr = np.array([[1, 2, 3], [4, 5, 6]])`，求**每列之和**：`arr.sum(axis=0)` 或 `np.sum(arr, axis=0)` → `array([5, 7, 9])`。
  **答案：A / C**（两者等价，原题作为单选有歧义；B、D 的 `axis=1` 得到 `[6, 15]` 是每行之和）。
:::

::: warning 一句话防错
不确定 `axis` 时，想结果形状：`axis=0` 把行“压掉”，所以每列留一个数；`axis=1` 把列“压掉”，所以每行留一个数。
:::

## 7. 排序、查找与插入

| 函数 | 说明 |
|---|---|
| `a.sort(axis=-1)` | **原地**排序，返回 `None`；二维数组默认 `axis=1`（每行内部排序） |
| `np.sort(a, axis=-1)` | 返回排序后的**新数组**，默认 `axis=-1` |
| `a.argsort(axis=-1)` | 返回**排序后元素的原下标**（默认每行升序的下标） |
| `np.insert(arr, index, values, axis)` | 在指定位置插入行/列，返回新数组；`axis=0` 插行（`index` 是行号，插在该行**之前**），`axis=1` 插列；`index` 取末尾可追加 |
| `np.append(arr, values, axis)` | 追加元素/行/列 |
| `np.delete(arr, index, axis)` | 删除行/列 |
| `np.unique(a)` | 去重并升序返回 |
| `np.where(条件)` | 只传条件时返回满足条件的下标元组 |
| `np.argwhere(条件)` | 返回满足条件的元素坐标 |

```python
a = np.array([3, 1, 2])
np.sort(a)        # array([1, 2, 3])，a 仍是 [3 1 2]
a.argsort()       # array([1, 2, 0])：最小元素 1 原下标 1，其次 2 原下标 2，最大 3 原下标 0
a.sort()          # a 变成 [1 2 3]，返回 None

m = np.array([[1, 2, 3], [4, 5, 6]])
np.insert(m, 1, values=[7, 8, 9], axis=0)
# [[1 2 3]
#  [7 8 9]
#  [4 5 6]]    在第 1 行前插入一行
np.insert(m, 1, values=[0, 0], axis=1)
# [[1 0 2 3]
#  [4 0 5 6]]   在第 1 列前插入一列
```

## 8. 矩阵与线性代数

- 创建矩阵：`np.mat("1 2;3 4")` 或 `np.matrix([[1, 2], [3, 4]])`（矩阵是 ndarray 的子类，固定二维；新代码一般直接用二维数组 + `@`）。
- 矩阵属性：`mat.T` 转置、`mat.H` 共轭转置、`mat.I` 逆矩阵、`mat.A` 转成数组。
- 矩阵运算：`mat1 * mat2` 是矩阵乘法，`np.multiply(mat1, mat2)` 是对应元素相乘。

| 函数 | 作用 |
|---|---|
| `np.dot(a, b)` / `a @ b` | 点积 / 矩阵乘法 |
| `np.linalg.inv(A)` | 逆矩阵（仅方阵且可逆） |
| `np.linalg.pinv(A)` | 伪逆（广义逆） |
| `np.linalg.det(A)` | 行列式 |
| `np.linalg.eigvals(A)` | 特征值 |
| `np.linalg.eig(A)` | 返回 `(特征值数组, 特征向量矩阵)` 元组 |
| `np.linalg.svd(A)` | 奇异值分解 |
| `np.linalg.norm(x, ord=None, axis=None)` | 范数：默认 2-范数；`ord=1` 为绝对值之和；`ord=np.inf` 为绝对值最大值 |
| `np.trace(A)` / `np.transpose(A)` | 迹 / 转置 |

```python
x = np.array([3, 4])
np.linalg.norm(x)            # 5.0
np.linalg.norm(x, ord=1)     # 7.0
np.linalg.norm(x, ord=np.inf)  # 4.0

A = np.array([[1, 2], [3, 4]])
np.linalg.det(A)             # -2.0000000000000004
np.linalg.inv(A)             # 逆矩阵
```

## 9. 数组、列表、矩阵互转

- 列表 → 数组：`np.array(list)`；数组 → 嵌套列表：`a.tolist()`（**逐层转成 Python 列表**）。
- `list(a)` 对二维数组得到的是“每行一个 ndarray”的列表，不等于嵌套列表；要嵌套列表用 `a.tolist()`。
- 数组 ↔ 矩阵：`np.mat(arr)`、`np.array(mat)`。
- 一维列表 → 矩阵会变成 `(1, n)`：`np.mat([1,2,3]).tolist()` → `[[1, 2, 3]]`，和原列表不同，这是课件特别提醒的细节。

## 10. 文件读写

### 10.1 二进制 .npy / .npz（专用格式）

```python
np.save('arr.npy', a)           # 保存一个数组；不写后缀会自动补 .npy
b = np.load('arr.npy')          # 读取时必须写完整后缀（如 .npy）
np.save('arr', a)               # 生成 arr.npy
np.savez('data.npz', a, k=b)    # 保存多个数组：未命名的是 arr_0、arr_1…；命名用键
d = np.load('data.npz')         # 返回 NpzFile，按键访问：d['arr_0']、d['k']
np.savez_compressed('data.npz', a, b)   # 压缩保存
```

- `np.save` 只能存**一个**数组，保留 shape 和 dtype；`np.savez` 可存多个，按键名访问；已存在会被覆盖。
- 文件扩展名：`save` 自动加 `.npy`，`load` 需要你自己写全。

### 10.2 文本 .txt / .csv：loadtxt / savetxt / genfromtxt

```python
np.loadtxt(file, dtype=float, comments='#', delimiter=None,
           skiprows=0, usecols=None, unpack=False, ndmin=0, encoding=None)
```

| 参数 | 说明 | 默认 |
|---|---|---|
| `dtype` | 数据类型 | `float`（读整数要写 `dtype=int`） |
| `comments` | 注释行起始符 | `'#'` |
| `delimiter` | 列分隔符；txt 常用空格，csv 用逗号 `','` | 任意空白 |
| `skiprows` | 跳过前多少行（如标题行） | `0` |
| `usecols` | 只读哪些列，如 `(0, 2)` | 全部 |
| `unpack` | `True` 时按列拆开返回（转置结果） | `False` |

```python
np.savetxt('data.csv', arr, fmt='%d', delimiter=',', comments='', header='A,B,C')
# fmt 默认 '%.18e'；delimiter 默认空格；header 写首行；comments 默认 '#' 会加在 header 前，不需要就写 comments=''
data = np.loadtxt('data.csv', dtype=int, delimiter=',', skiprows=1)
```

- `np.savetxt` 也是**只能保存一维或二维数组**、只能存一个数组。
- `np.genfromtxt()` 与 `loadtxt` 用法相似，但能处理**缺失值**（自动填 nan）和结构化数组。
- **NumPy 本身不能直接读 Excel**，需要借助 `xlrd`（`.xls`）或 `openpyxl` / `pandas`。

## 11. PTA 练习9 精讲（5 题全）

::: pta PTA 练习9 7-1 创建一个 2 维数组，边界值为 1、内部值为 0
**题意**：输入行数、列数（如 `4,4`），创建一个二维 float 数组，四周边缘为 1，内部为 0，直接按默认格式打印数组。
**思路**：`np.ones((r, c))` 默认是 float；用切片 `a[1:-1, 1:-1] = 0` 把内部置 0；行或列小于 3 时没有内部，跳过切片赋值（注意 `a[1:-1, 1:-1]` 对尺寸 1 或 2 的数组切片为空，赋值不会报错，但加个 `if` 更清晰）。
```python
import numpy as np
r, c = map(int, input().split(','))
a = np.ones((r, c))
if r > 2 and c > 2:
    a[1:-1, 1:-1] = 0
print(a)
```
**坑点**：一定要用 `np.ones`（float），输出才会是 `1.` 形式；如果用了 `dtype=int` 输出会变成整数格式，和样例不符。
:::

::: pta PTA 练习9 7-2 元素查找
**题意**：给定二维数组 `[[0,1,2,3],[4,5,6,7]]`，找出与 5.3 差的绝对值最小的元素，输出 `num = 5`。
**思路**：`np.abs(a - 5.3).argmin()` 得到拉平后的最小下标，再用 `a.flat[idx]` 取原值。
```python
import numpy as np
a = np.array([[0, 1, 2, 3], [4, 5, 6, 7]])
idx = np.abs(a - 5.3).argmin()
print(f"num = {a.flat[idx]}")
```
:::

::: pta PTA 练习9 7-3 numpy 元素访问
**题意**：输入 `m n` 生成 `np.arange(m, n)`，再输入 `a b` 将它 `reshape(a, b)`；接着输入形如 `[0,2]` 的索引和整数 `val`，依次输出：数组、`索引[0, 2]对应的元素为：`、切片结果、`bool索引对应的元素为： B[B > val]`。
```python
import numpy as np
m, n = map(int, input().split())
A = np.arange(m, n)
a, b = map(int, input().split())
B = A.reshape(a, b)
idx = eval(input())
val = int(input())
print(B)
print(f"索引{idx}对应的元素为：")
print(B[idx])
print("bool索引对应的元素为：", B[B > val])
```
**坑点**：`B[[0, 2]]` 取第 0、2 **行**（二维花式索引）；`B[B > val]` 返回一维数组；`print("bool索引对应的元素为：", ...)` 逗号会自带一个空格，正好匹配样例。
:::

::: pta PTA 练习9 7-4 数组的统计计算
**题意**：输入两个浮点数 `a b`，用 `np.linspace(a, b, 10)` 生成 10 个数的数组 `x`，令 `y = x ** 2 + 1`，输出 `y`（保留 1 位小数）、最大值、最小值、平均值（均保留 1 位）。样例输入 `5.8 7.2`，输出：
```
得到数组：[34.6 36.5 38.3 40.3 42.2 44.3 46.3 48.5 50.6 52.8]
最大值：52.8
最小值：34.6
平均值：43.4
```
```python
import numpy as np
a, b = map(float, input().split())
x = np.linspace(a, b, 10)
y = x ** 2 + 1
print(f"得到数组：{np.round(y, 1)}")
print(f"最大值：{np.round(y.max(), 1):.1f}")
print(f"最小值：{np.round(y.min(), 1):.1f}")
print(f"平均值：{np.round(y.mean(), 1):.1f}")
```
**坑点**：`linspace` 含终值、取 10 个；数组打印内容必须 `np.round(y, 1)` 才能得到一位小数的 ndarray（直接用 `:.1f` 只能格式化标量）；标量输出用 `:.1f` 保证末尾有 `.0` 或固定一位。
:::

::: pta PTA 练习9 7-5 C 位在哪里
**题意**：输入 `n a`，把 `1 ~ n*n` 排成 `n×n` 的方阵，取正中央的 `a×a` 子矩阵输出。若 `n` 或 `a` 为偶数、或 `n < a`，输出 `输入错误`。样例 `5 3` 输出：
```
[[ 7  8  9]
 [12 13 14]
 [17 18 19]]
```
```python
import numpy as np
n, a = map(int, input().split())
if n % 2 == 0 or a % 2 == 0 or n < a:
    print('输入错误')
else:
    arr = np.arange(1, n * n + 1).reshape(n, n)
    start = (n - a) // 2
    print(arr[start:start + a, start:start + a])
```
:::

## 12. 自测

::: details 1. `a = np.arange(12).reshape(3, 4)`，`a.shape`、`a.size`、`a.ndim` 分别是？`a.sum(axis=1)`？
`(3, 4)`、`12`、`2`；`a.sum(axis=1)` 是每行之和 `[6, 22, 38]`。
:::

::: details 2. `np.arange(0, 1, 0.25)` 与 `np.linspace(0, 1, 5)` 结果相同吗？
`arange` 得到 `[0. 0.25 0.5 0.75]`（不含 1，4 个数）；`linspace` 得到 `[0. 0.25 0.5 0.75 1.]`（含 1，5 个数）。不同。
:::

::: details 3. `a = np.array([[1, 2], [3, 4]])`，`a * a`、`np.dot(a, a)` 分别是什么？
`a * a` 逐元素相乘 → `[[1, 4], [9, 16]]`；`np.dot(a, a)` 矩阵乘法 → `[[7, 10], [15, 22]]`。
:::

::: details 4. `arr = np.array([3, 1, 4, 2])`，`np.sort(arr)` 与 `arr.sort()` 的区别？
`np.sort(arr)` 返回新数组 `[1 2 3 4]`，原 `arr` 不变；`arr.sort()` 原地排序，`arr` 变成 `[1 2 3 4]`，返回值为 `None`。
:::
