---
title: 内置函数
desc: range · sorted / reversed · enumerate · map / filter / zip · 类型转换
order: 1
tags: [核心, 单选, 内置函数]
---

::: tip 考点
PTA 练习 2、3、6、7、8 反复考内置函数：`range` 的三个参数、`sorted` 与 `list.sort` 的区别、`map/filter/zip` 的返回值、`enumerate` 的下标。
选择题的常见问法是：**“下列代码的输出结果是？”**——不用背实现，但必须知道每个函数返回什么类型、元素是什么。
:::

## 1. 类型转换与数值内置函数

| 函数 | 作用 | 例子 |
|---|---|---|
| `int(x)` | 转整数（浮点向零截断） | `int("12")` → `12`；`int(3.9)` → `3` |
| `float(x)` | 转浮点数 | `float("3.5")` → `3.5` |
| `str(x)` | 转字符串 | `str(123)` → `"123"` |
| `bool(x)` | 转布尔值 | `bool(0)` → `False`；`bool("")` → `False` |
| `eval(s)` | 把字符串当表达式求值 | `eval("[1, 2]")` → `[1, 2]`；`eval("{'a': 1}")` → `{'a': 1}` |
| `type(x)` | 返回类型 | `type(0.0)` → `<class 'float'>` |
| `isinstance(x, T)` | 判断是否为某类型 | `isinstance(3, int)` → `True` |
| `abs(x)` | 绝对值 | `abs(-12)` → `12` |
| `round(x, n)` | 四舍五入到 n 位小数（返回数） | `round(5.2369, 2)` → `5.24` |
| `pow(a, b)` / `pow(a, b, m)` | 幂 / 模幂 | `pow(2, 3)` → `8`；`pow(3, 2, 8)` → `1`（3² % 8） |
| `divmod(a, b)` | 返回 `(商, 余数)` | `divmod(7, 3)` → `(2, 1)` |
| `max(seq)`、`min(seq)` | 最大 / 最小值 | `max([1, 9, 3])` → `9`；`max("中华人民共和国")` → `'民'` |
| `sum(seq)` | 求和，元素必须是数值 | `sum([1, 2, 3])` → `6` |
| `len(seq)` | 元素个数 | `len("abc")` → `3` |
| `ord(c)` / `chr(n)` | 字符 ↔ Unicode 码值 | `ord('中')` → `20013`；`chr(20013)` → `'中'` |
| `bin(n)`、`oct(n)`、`hex(n)` | 转二 / 八 / 十六进制字符串 | `bin(5)` → `'0b101'`；`hex(20013)` → `'0x4e2d'` |

::: warning max/min 也能比较字符串
`max("中华人民共和国")` 按**单个字符的 Unicode 码值**取最大，结果是 `'民'`；`min(['1', '23', 'A'])` 得 `'1'`（按字符首位比较：`'1' < '2' < 'A'`）。
:::

## 2. `range()`：左闭右开

```python
range(stop)              # 0, 1, ..., stop-1
range(start, stop)       # start, ..., stop-1，步长默认 1
range(start, stop, step) # 步长为 step
```

| 写法 | 序列 | 说明 |
|---|---|---|
| `range(5)` | `0 1 2 3 4` | 不含 5，最大是 4 |
| `range(1, 11)` | `1 2 ... 10` | 累计 1 到 10 用它 |
| `range(1, 10, 2)` | `1 3 5 7 9` | 步长 2 |
| `range(10, 1, -2)` | `10 8 6 4 2` | 负步长，不含终点 1 |
| `range(10, 0)` | **空序列** | 默认步长 +1，起点大于终点，一次也不循环 |
| `range(5, 0, -1)` | `5 4 3 2 1` | 倒序 |

::: warning range 的四个高频坑
1. **没有 `range(0:5)` 这种切片写法**，参数用逗号分隔：`range(0, 5)`。PTA 练习8 原题 B 选项就错在这里。
2. `range(10, 0)` 是空序列，不能用来累计 1 到 10（往年题 2-21 答案 A）。
3. `range` 对象不能直接显示内容，`print(range(3))` 输出 `range(0, 3)`；要显示用 `list(range(3))`。
4. 步长为负时，必须 `start > stop`，否则也是空序列。
:::

::: pta PTA 练习8 · `range(10, 1, -2)`
```python
for i in range(10, 1, -2):
    print(i, end=' ')
```
输出 `10 8 6 4 2`。**答案 C**（不含终点 1，也不从 0 开始）。
:::

::: exam 往年题 2-22 · 列表推导式 + range
```python
a = [i * i for i in range(3, 6)]
```
`range(3, 6)` 取 `3, 4, 5`，平方后 `[9, 16, 25]`。**答案 B**。
:::

## 3. `sorted()` / `reversed()` 与列表的 `sort()` / `reverse()`

| 写法 | 是否修改原对象 | 返回值 | 说明 |
|---|---|---|---|
| `a.sort(key=..., reverse=...)` | ✅ 原地修改 | `None` | 列表专用方法 |
| `sorted(iterable, key=..., reverse=...)` | ❌ 不修改 | **新列表** | 可排序任何可迭代对象 |
| `a.reverse()` | ✅ 原地逆序 | `None` | 列表专用 |
| `reversed(seq)` | ❌ 不修改 | **迭代器** | 需 `list()` 查看 |

```python
x = ['d', 'cde', 'acde', 'ab']
sorted(x)                                   # ['ab', 'acde', 'cde', 'd']，按 Unicode 码
sorted(x, reverse=True)                     # ['d', 'cde', 'acde', 'ab']
sorted(x, key=len)                          # ['d', 'ab', 'cde', 'acde']，按长度
sorted(x, key=lambda item: (len(item), item))   # 先按长度，再按字典序
sorted(['10', '2', '1'])                    # ['1', '10', '2']（字符串逐字符比较）
sorted([10, 2, 1], key=str)                 # [1, 10, 2]（转成字符串后比较）
list(reversed(x))                           # ['ab', 'acde', 'cde', 'd']
```

::: warning sort / sorted 三个坑
- `a = a.sort()` 会让 `a` 变成 `None`！要原地排序直接写 `a.sort()`，需要新列表用 `a = sorted(a)`。
- `key` 接收一个函数，如 `key=len`、`key=lambda x: x[1]`、`key=str`；`key=lambda x: (len(x), x)` 表示多关键字排序。
- 字符串排序是按**字符 Unicode 码值**逐位比较，所以 `'10' < '2'`，不要按数值大小想当然。
:::

::: pta PTA 2025秋 B 练习 · 列表按和排序
```python
a = [['Li', 29, 68], ['He', 87, 63], ['Mei', 48, 72]]
a.sort(key=lambda x: sum(x[1:]), reverse=True)
```
排序键分别是 `29+68=97`、`87+63=150`、`48+72=120`；降序后为 `He、Mei、Li`，**不修改元素内容**。**答案 B**。
:::

## 4. `enumerate`、`map`、`filter`、`zip`、`reduce`

### 4.1 `enumerate(iterable, start=0)`：同时拿下标和值

```python
list(enumerate('USA'))            # [(0, 'U'), (1, 'S'), (2, 'A')]
for i, ch in enumerate(['中国', '北京'], 1):
    print(i, ch)                  # 1 中国 / 2 北京
```

### 4.2 `map(function, iterable, ...)`：逐元素映射

返回 `map` **迭代器**，需要 `list()` / `tuple()` 查看；**迭代器只能遍历一次**。

```python
list(map(str, range(3)))              # ['0', '1', '2']
list(map(abs, [2, -9, 8, -12]))       # [2, 9, 8, 12]
max(map(abs, (2, -9, 8, -12, 5, 6)))  # 12
list(map(lambda x: len(x), ['a', '12', 'ab123']))   # [1, 2, 5]
list(map(lambda x, y: x + y, [1, 2], [10, 20]))      # [11, 22]（多个可迭代对象）
```

::: pta PTA 练习7 · map + abs / lambda
- `max(map(abs, (2, -9, 8, -12, 5, 6)))`：先取绝对值，再求最大值 → `12`。**答案 B**。
- `list(map(lambda x: len(x), ['a', '12', 'ab123']))` → `[1, 2, 5]`。**答案 B**。
:::

### 4.3 `filter(function, iterable)`：保留使函数返回真的元素

```python
list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4, 5, 6]))   # [2, 4, 6]
tuple(filter(str.isalpha, ['Python3', 'Abc', 'a', '3']))  # ('Abc', 'a')
list(filter(None, [0, 1, 2, 0, 3]))                      # [1, 2, 3]（None 表示按真值过滤）
```

### 4.4 `zip(*iterables)`：拉链式配对

```python
list(zip('USAm', [6, 7, 8]))          # [('U', 6), ('S', 7), ('A', 8)]，以最短为准
list(zip('USA', range(1, 8, 2)))      # [('U', 1), ('S', 3), ('A', 5)]
```

### 4.5 `reduce()`：累积运算（不是内置函数！）

`reduce` 在 `functools` 模块中，需要先导入：

```python
from functools import reduce
reduce(lambda x, y: x + y, [1, 2, 3, 4])       # 10
reduce(lambda x, y: x * y, [1, 2, 3, 4], 10)   # 240（提供初始值）
```

::: note 迭代器的共同坑
`map`、`filter`、`zip`、`reversed`、生成器表达式都返回**迭代器**：只能从头遍历一次，第二次就为空。例如：
```python
x = zip('USA', [1, 2, 3])
tuple(x)     # (('U', 1), ('S', 2), ('A', 3))
tuple(x)     # ()
```
:::

## 5. 常用内置函数速查

| 函数 | 返回值 / 特点 | 例子 |
|---|---|---|
| `abs(x)` | 绝对值 | `abs(-3)` → `3` |
| `sum(iterable[, start])` | 数值和 | `sum(range(5))` → `10` |
| `max/min(iterable, key=...)` | 最大 / 最小值 | `max('abc')` → `'c'` |
| `len(x)` | 长度 | `len({1: 2, 3: 4})` → `2`（键的个数） |
| `sorted(x, key, reverse)` | 新列表 | 见上 |
| `reversed(x)` | 反向迭代器 | 见上 |
| `enumerate(x, start)` | `(下标, 值)` 迭代器 | 见上 |
| `zip(a, b)` | 配对元组迭代器 | 见上 |
| `map(f, x)` | 映射迭代器 | 见上 |
| `filter(f, x)` | 过滤迭代器 | 见上 |
| `all(x)` / `any(x)` | 全部为真 / 任一为真 | `all([1, 0])` → `False` |

::: exam 往年题 2-21 · 不能累计 1 到 10 的 for
A. `for i in range(10, 0): sum += i` → `range(10, 0)` 为空，循环不执行；
B. `range(1, 11)` → 1~10；
C. `range(10, 0, -1)` → 10~1；
D. 元组 `(10, 9, ..., 1)` 直接遍历。
**答案 A**。
:::

## 6. 本节易错清单

| 易错点 | 正确结论 |
|---|---|
| `range(5)` 包含 5 | 不包含，0~4；最大是 4 |
| `range(10, 0)` 得到 10~1 | 默认步长 +1，起点大于终点 → 空 |
| `range(0:5)` | 语法错误，参数用逗号 |
| `a = [3,1,2].sort()` 后 `a` 是排好序的列表 | `a` 是 `None`，应直接 `[3,1,2].sort()` 或 `sorted(...)` |
| `reversed(x)` 返回列表 | 返回迭代器，需 `list()` 查看 |
| `map` 结果是列表 | 是迭代器，需 `list()` / `tuple()` |
| `zip` 以最长为准 | 以**最短**为准 |
| `filter(None, seq)` 报错 | 合法，按元素真值过滤 |
| `reduce` 可直接用 | 需 `from functools import reduce` |
| `sorted(['10','2'])` 得 `['2','10']` | 字符串按字符比较，得 `['10', '2']` |

下一节：[推导式与生成器](/ch02/02-comprehensions)，把“一行循环”的输出题一次吃透。
