---
title: 分支、循环与循环 else
desc: if / elif / else · while · for / range · break / continue · 循环 else 与缩进陷阱
order: 1
tags: [核心, 必考, 编程基础]
---

::: tip 考点
**往年题 2-17（while 数位统计）、2-21（range 方向）**；PTA 练习 5、6、8 的大量单选题；**所有编程题**都建立在这一节。
选择题最爱考两件事：**`elif` 与哪个 `if` 配对**、**循环体执行几次 / 循环 `else` 是否执行**。
:::

## 1. 条件表达式与真值判断

### 1.1 关系与逻辑

- 比较运算符：`==`、`!=`、`>`、`>=`、`<`、`<=`，结果是 `bool`；
- 可连写：`0 <= x <= 100` 等价于 `0 <= x and x <= 100`；
- 逻辑运算符：`and`、`or`、`not`，优先级 `not > and > or`；
- 字符串可比较（按 Unicode 码逐个字符）：`"program" < "python"` → `True`（`'p' == 'p'`，`'r' < 'y'`）。

**真值规则**：以下值在条件里视为 `False`，其余为 `True`：

```python
False, None, 0, 0.0, '', [], (), {}, set()
```

### 1.2 `if / elif / else`

```python
if 条件1:
    语句块1
elif 条件2:
    语句块2
else:
    语句块3
```

- 冒号不能漏，语句块靠**缩进**（通常 4 个空格）划分；
- 从上到下判断，**只执行第一个成立的分支**；
- `elif` 是 `else if` 的缩写，可以有多个，也可以没有；`else` 可选，最多一个。

**条件表达式（三元运算）**：

```python
level = "及格" if score >= 60 else "不及格"
# 等价于：
if score >= 60:
    level = "及格"
else:
    level = "不及格"
```

::: pta PTA 练习5 · elif 与哪个 if 配对
```python
x, y, z = 1, -1, 1
if x > 0:
    if y > 0:
        print("x > 0 and y > 0")
elif z > 0:
    print("x < 0 and z > 0")
```
`elif` 与**第一个 `if`**（`if x > 0`）配对，不是与内层 `if y > 0` 配对。
`x > 0` 成立，进入外层分支；内层 `y > 0` 不成立，没有 `else`，直接结束；因为外层 `if` 已成立，`elif` 被跳过 → **无任何输出**。**答案 D**。
:::

::: warning 悬挂 else / elif
Python 的 `else`、`elif` 总是与**同一缩进层级、最近的** `if` 配对。写代码时保持缩进整齐；看题时先按缩进画出配对关系。
:::

## 2. `while` 循环

```python
while 条件表达式:
    循环体
else:            # 可选
    正常结束后执行的语句
```

- 每次循环开始前判断条件，为 `True` 才执行循环体；
- 循环体里必须有让条件最终变假的语句，否则死循环；
- 适用于**循环次数事先不确定**的场合。

```python
# 数位统计：1250 有几位？（往年题 2-17）
number = 1250
count = 0
while number > 0:
    number = number // 10
    count = count + 1
print(count)          # 4
```

::: pta PTA 练习5 · 条件一开始就不成立
```python
a = 10
while a < 4:
    a = 5
print(a)              # 10
```
`10 < 4` 为 `False`，循环体一次也不执行。**答案 A**。不要把循环体里的 `a = 5` 提前“脑补”执行。
:::

## 3. `for` 循环与 `range`

```python
for 变量 in 可迭代对象:
    循环体
else:            # 可选
    正常结束后执行的语句
```

`for` 适合**循环次数明确**或**遍历序列 / 字符串 / 字典 / 集合 / range** 的场合。

```python
for ch in "abc":            # a b c
for x in [10, 20, 30]:      # 10 20 30
for i in range(1, 6):       # 1 2 3 4 5
for k in {'a': 1, 'b': 2}:  # 遍历字典的键：a b
for i, v in enumerate(['a', 'b']):   # 0 a / 1 b
for x in {1, 2, 3}:         # 遍历集合（顺序不保证）
```

::: warning for 循环变量会“泄漏”
循环结束后，循环变量仍然存在并保留最后一次的值（若循环一次都没执行，则变量未定义）。不要依赖它做复杂逻辑。
:::

### 3.1 嵌套循环

```python
for i in range(1, 4):
    for j in range(1, 4):
        print(i * j, end=' ')
    print()
# 1 2 3
# 2 4 6
# 3 6 9
```

::: pta PTA 练习8 · 嵌套循环执行次数
```python
for i in range(5):          # i: 0,1,2,3,4  → 5 次
    for j in range(2, 5):   # j: 2,3,4      → 3 次
        print(i * j)
```
外层 5 次 × 内层 3 次 = **15 次**。**答案 C**。
:::

## 4. `break`、`continue` 与循环 `else`

| 语句 | 作用 |
|---|---|
| `break` | 立即结束**当前这一层**循环，跳到循环后面的语句 |
| `continue` | 跳过本次循环剩下的语句，直接进入下一次循环判断 |
| 循环 `else` | 循环**正常结束**（条件变假 / 可迭代对象耗尽，且从未执行 `break`）时执行；被 `break` 打断则**不执行** |

::: template 循环 else 的标准语义
```python
for x in seq:
    if 找到了:
        ...
        break
else:
    # 只有循环完整跑完、一次都没 break 才会来这里
    没找到
```
`while ... else` 同理：**没有被 break 打断**，`else` 才执行。
:::

### 4.1 判断素数（循环 else 的经典用法）

```python
n = int(input())
if n < 2:
    print("不是素数")
else:
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            print("不是素数")
            break
    else:
        print("是素数")
```

::: pta PTA 练习5 · 输入 1 时输出什么
```python
num = int(input())
a = num - 1
while a > 1:
    if num % a == 0:
        print("不是素数")
        break
    a = a - 1
else:
    print("是素数")
```
输入 `1`：`a = 0`，`while 0 > 1` 为假，循环体一次没执行、也没有 `break`，因此执行 `else`，输出 **“是素数”**。**答案 B**。
注意：这只是这段程序的输出；**数学上 1 不是素数**。考试问“程序输出”就按程序走，问“素数定义”要答“大于 1 且只有 1 和本身两个因数”。
:::

### 4.2 `break` 与 `continue` 的区别

```python
for i in range(5):
    if i == 2:
        continue       # 跳过 i=2，继续 i=3,4
    print(i, end=' ')  # 0 1 3 4

for i in range(5):
    if i == 2:
        break          # 直接结束整个循环
    print(i, end=' ')  # 0 1
```

::: warning 嵌套循环里的 break
`break` 只跳出**它所在的那一层**循环。想跳出两层循环，可以用函数 `return`、标志变量，或 `for...else` 配合。
:::

## 5. 高频循环模式

### 5.1 累加 / 累乘 / 计数

```python
s = 0
for i in range(1, 101):
    s += i                 # 1 + 2 + ... + 100 = 5050

p = 1
for i in range(1, 6):
    p *= i                 # 5! = 120

cnt = 0
for ch in "abracadabra":
    if ch == 'a':
        cnt += 1           # 5
```

### 5.2 求最大 / 最小值

```python
nums = [3, 9, 2, 7]
mx = nums[0]
for x in nums[1:]:
    if x > mx:
        mx = x                 # 9

mx2 = float('-inf')            # 不依赖列表非空
for x in nums:
    if x > mx2:
        mx2 = x
```

### 5.3 斐波那契数列

```python
# 0 1 1 2 3 5 ...，输出前 n 项
a, b = 0, 1
for _ in range(10):
    print(a, end=' ')
    a, b = b, a + b
# 0 1 1 2 3 5 8 13 21 34
```

### 5.4 整数反转 / 数位和

```python
n = 12345
rev = 0
s = 0
while n > 0:
    d = n % 10        # 取个位
    s += d            # 数位和
    rev = rev * 10 + d
    n //= 10          # 去掉个位
print(rev, s)         # 54321 15
```

### 5.5 读入多行 / 读到结束

```python
# 读 n 行
n = int(input())
for _ in range(n):
    s = input()

# 读到空行
while True:
    line = input().strip()
    if not line:
        break
    # 处理 line

# 读到文件尾（多组数据）
import sys
for line in sys.stdin:
    if not line.strip():
        continue
    # 处理
```

## 6. 真题与 PTA 例题

::: exam 往年题 2-17 · while 数位统计
```python
number = 1250
count = 0
while number > 0:
    number = number // 10
    count = count + 1
print(count)
```
`1250 → 125 → 12 → 1 → 0`，共循环 4 次，输出 `4`。**答案 D**。
:::

::: exam 往年题 2-21 · 哪个 for 不能累计 1 到 10
`range(10, 0)` 默认步长为 `+1`，起点 10 大于终点 0，是空序列，循环体一次不执行。**答案 A**。
:::

::: pta PTA 练习8 · `range(10, 1, -2)`
输出 `10 8 6 4 2`（不含终点 1）。**答案 C**。
:::

::: pta PTA 练习8 · `for i in range(10)` 的最大 i
`range(10)` 是 `0~9`，最大为 `9`。**答案 A**。
:::

## 7. 本节易错清单

| 易错点 | 正确结论 |
|---|---|
| `elif` 可以随便配对 | 与同缩进层级最近的未配对 `if` 配对 |
| `if` 后面可以不写冒号 | 必须写冒号，靠缩进划分语句块 |
| `while` 条件一开始为假也会执行一次 | 先判断后执行，一次都不执行 |
| `for i in range(1, 10)` 包含 10 | 左闭右开，只到 9 |
| `break` 跳出所有循环 | 只跳出当前这一层 |
| `continue` 结束整个循环 | 只跳过本次循环剩余语句 |
| 循环 `else` 无论怎样都执行 | 被 `break` 打断时不执行 |
| `for` 循环变量在循环后不存在 | 仍存在，保留最后一次的值（若执行过） |
| `for i in range(10, 0)` 倒序 10~1 | 需要 `range(10, 0, -1)` |
| 缩进随便几个空格都行 | 同一代码块缩进必须一致，推荐 4 个空格 |

下一节：[循环高频程序题](/ch04/02-classic-programs)，把分段计费、水仙花数、亲和数、倒序乘法表这些编程题一次练完。
