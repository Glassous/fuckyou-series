---
title: 函数、作用域与递归
desc: def 定义 · 默认/关键字/可变参数 · 作用域与 global · lambda · 递归 · yield 生成器
order: 1
tags: [核心, 函数]
---

::: tip 考点
本章在选择题里主要有三种考法：**给代码问输出**（默认参数、作用域、lambda、递归）、**参数写法辨析**（`*args` 与 `**kwargs`）、**生成器与 return 的区别**。
编程题则常考“把一段逻辑封装成函数 + 可变参数/递归/生成器”，如 PTA 多数乘积、嵌套列表求和、快速幂。
:::

## 1. 定义与返回值

```python
def 函数名(参数列表):
    """文档字符串（可选）"""
    函数体
    return 返回值
```

- 函数用 `def` 定义，**冒号 + 缩进**；没有 `return` 时函数返回 `None`。
- `return a, b` 实际返回一个**元组** `(a, b)`，可以用 `x, y = f()` 解包。
- `return` 会立刻结束函数，后面的语句不再执行。
- 函数必须先定义、后调用（模块自上而下执行）。

```python
def stat(nums):
    return sum(nums), max(nums), len(nums)

total, biggest, n = stat([3, 9, 4])
print(total, biggest, n)   # 16 9 3
```

## 2. 参数的五种写法

| 参数形式 | 写法示例 | 调用方式 | 要点 |
|---|---|---|---|
| 位置参数 | `def f(a, b)` | `f(1, 2)` | 按顺序一一对应 |
| 默认参数 | `def f(a, b=2)` | `f(3)` 或 `f(3, 5)` | 默认值必须放在**必选参数之后** |
| 关键字参数 | `f(b=5, a=1)` | 按名字传参 | 调用时位置参数必须在关键字参数之前 |
| 可变位置参数 | `def f(*args)` | `f(1, 2, 3)` | 打包成**元组** `args` |
| 可变关键字参数 | `def f(**kwargs)` | `f(x=1, y=2)` | 打包成**字典** `kwargs` |

### 2.1 默认参数

::: exam 往年题 2-20
```python
def calc(x, y=2):
    return x * y
print(calc(3))
```
A. 3　B. 6　C. 5　D. Error　**答案：B**
`calc(3)` 只传了 `x=3`，`y` 使用默认值 2，返回 `3 * 2 = 6`。
:::

::: warning 易错
1. **非默认参数不能跟在默认参数后面**：`def f(a=1, b)` 直接报语法错误（`non-default argument follows default argument`）。
2. 默认值只在定义时计算一次，**不要用列表/字典做默认值**：
```python
def add(x, lst=[]):      # 错误示范：所有调用共享同一个列表
    lst.append(x)
    return lst
```
需要“空列表默认值”时写 `def add(x, lst=None): if lst is None: lst = []`。
:::

### 2.2 可变参数 `*args` 与 `**kwargs`

- 形参前加 `*`：把多余的**位置实参**收集成一个**元组**。
- 形参前加 `**`：把多余的**关键字实参**收集成一个**字典**。
- 顺序固定：`必选参数 → 默认参数 → *args → 仅关键字参数 → **kwargs`。
- 调用时也可以用 `*列表/元组`、`**字典` 把参数**解包**传入 `f(*nums)`、`f(**d)`。

```python
def show(a, *args, **kwargs):
    print(a, args, kwargs)

show(1, 2, 3, name='Tom')
# 1 (2, 3) {'name': 'Tom'}
```

::: pta PTA 练习7 7-1 多数乘积（可变函数）
**题意**：输入一行逗号分隔的若干个数，用可变参数函数 `product(*args)` 求乘积，依次输出前 2、3、4 个数的乘积，结果保留 1 位小数。样例输入 `12,78,96,54`，输出：
```
前两个数乘积为：936.0
前三个数乘积为：89856.0
前四个数乘积为：4852224.0
```
**思路**：`*args` 接收任意多个参数；调用时用 `*nums[:2]` 把切片解包成位置实参。输出里的冒号是**中文全角冒号**。
```python
def product(*args):
    p = 1
    for x in args:
        p *= x
    return p

nums = [float(x) for x in input().split(',')]
print(f"前两个数乘积为：{product(*nums[:2]):.1f}")
print(f"前三个数乘积为：{product(*nums[:3]):.1f}")
print(f"前四个数乘积为：{product(*nums[:4]):.1f}")
```
**坑点**：输入可能是小数，统一转 `float`；不要写成 `product(nums[:2])`（那样 `args` 是一个元组包列表，乘出来是列表重复而不是数值乘积）。
:::

### 2.3 参数传递：传的是对象引用

- Python 传参是“**传对象引用**”：函数内给形参重新赋值，不影响外部变量；但修改**可变对象**（列表、字典）的内容，外部会跟着变。
- 不可变类型：数字、字符串、元组；可变类型：列表、字典、集合。

```python
def change(n, lst):
    n = 100
    lst.append(9)

x, a = 1, [1, 2]
change(x, a)
print(x, a)      # 1 [1, 2, 9]
```

## 3. 作用域与 global

Python 查找变量按 **LEGB** 顺序：局部作用域 Local → 外层函数闭包 Enclosing → 全局 Global → 内置 Built-in。

- 函数内**赋值**的变量默认是局部变量；同名局部变量会**隐藏**全局变量。
- 函数内**只读**全局变量可以直接读；要**修改**全局变量必须在函数内先用 `global 变量名` 声明。
- 如果函数内只读不赋值，却写了 `global`，也能读；一旦函数内有赋值，没有 `global` 就是新建局部变量。

```python
x = 10

def f():
    x = 20        # 这是新的局部变量，不影响全局
    print(x)      # 20

def g():
    global x
    x = 30        # 修改全局变量

f()
print(x)          # 10
g()
print(x)          # 30
```

::: exam 常见陷阱
```python
x = 5
def foo():
    print(x)      # 报错 UnboundLocalError
    x = 10        # 函数内有赋值 → x 被视为局部变量
foo()
```
函数体中只要有对 `x` 的赋值，`x` 在整个函数内都是局部变量，所以第一行打印会报 `UnboundLocalError`。
:::

## 4. lambda 匿名函数

语法：`lambda 参数列表: 表达式`，**只能写一个表达式**，表达式的值就是返回值，不需要也不能写 `return`。

- 常配合 `sorted(key=...)`、`max/min(key=...)`、`map`、`filter` 使用。
- `lambda` 本身也是函数对象，可以赋给变量：`f = lambda x: x + 1`。

```python
nums = [(2, 90), (1, 95), (3, 88)]
print(sorted(nums, key=lambda t: t[1]))          # 按第二个元素升序
print(sorted(nums, key=lambda t: (-t[1], t[0]))) # 分数降序，分数相同按编号升序
print(list(map(lambda x: x * x, [1, 2, 3])))     # [1, 4, 9]
print(list(filter(lambda x: x % 2 == 0, range(6))))  # [0, 2, 4]
```

::: warning 易错
`lambda x: x * 2` 是函数；`lambda x: x * 2(3)` 会被解析成 `x * 6` 而不是调用函数。调用匿名函数要加括号 `(lambda x: x * 2)(3)`，更推荐先赋值给 `f` 再 `f(3)`。
:::

## 5. 递归

递归 = 函数直接或间接调用自己，必须有：

1. **递推关系**：把大问题化为更小的同类问题；
2. **终止条件（基例）**：不再调用自己，直接返回。

```python
def fact(n):
    if n <= 1:            # 基例
        return 1
    return n * fact(n - 1)   # 递推

def fib(n):
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)

print(fact(5), fib(6))   # 120 8
```

::: exam 看代码写结果
```python
def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)
print(f(4))
```
展开：`4 + f(3) = 4 + 3 + 2 + 1 + 0 = 10`。
:::

::: warning 易错
- 忘记写基例或基例永远到不了 → `RecursionError: maximum recursion depth exceeded`。
- 递归求斐波那契在 `n` 较大时极慢（重复计算）；如果需要大数，改用循环递推。
:::

## 6. yield 生成器

函数体内出现 `yield`，调用该函数**不会立刻执行函数体**，而是返回一个**生成器对象**；每次 `next()` / `for` 迭代到 `yield` 就“产出”一个值并**暂停**，下次从暂停处继续。

| | `return` | `yield` |
|---|---|---|
| 返回 | 单个值（或元组），函数结束 | 产出一个值后暂停，可产出多次 |
| 调用结果 | 直接得到值 | 得到生成器对象 |
| 内存 | 一次生成全部数据 | 用一个产一个，适合大数据/无限序列 |

```python
def squares(n):
    for i in range(1, n + 1):
        yield i * i

g = squares(3)
print(type(g))        # <class 'generator'>
print(next(g))        # 1
print(next(g))        # 4
print(list(g))        # [9]  生成器只能遍历一次
```

- 生成器表达式：`(x * x for x in range(5))`，把列表推导式的 `[]` 换成 `()`；**只能迭代一次**，`sum(...)`/`max(...)`/`list(...)` 之后就被耗尽。
- `yield from 可迭代对象`：把一个生成器的元素逐个“转发”出去，常用于递归展开嵌套结构。

::: pta PTA 练习4 7-2 列表或元组的数字元素求和（yield）
**题意**：输入一个嵌套的列表/元组，如 `[11,2,[3,7],(68,-1),"123",9]`，求其中所有**数字元素**之和（字符串里的数字不算）。样例输出 `99`。
**思路**：用递归生成器 `yield from` 展开所有层级；`isinstance(x, (list, tuple))` 判断是否继续递归，只对 `int/float` 且非 `bool` 产出。
```python
def nums(x):
    if isinstance(x, (list, tuple)):
        for item in x:
            yield from nums(item)
    elif isinstance(x, (int, float)) and not isinstance(x, bool):
        yield x

data = eval(input())
print(sum(nums(data)))
```
**坑点**：`bool` 是 `int` 的子类（`True == 1`），严格题面下要排除；`"123"` 是字符串，不是数字，不能转成数字加进去。
:::

::: pta PTA 练习7 7-5 快速幂
**题意**：多组输入每行两个整数 `a b`，计算 `a` 的 `b` 次方。
**思路**：递归/循环“二分”降幂：`a^b` 在 `b` 为偶数时等于 `(a^2)^(b/2)`，`b` 为奇数时多乘一个 `a`；用 `b & 1` 判奇偶、`b >>= 1` 折半。
```python
def fast_pow(a, b):
    res = 1
    while b > 0:
        if b & 1:
            res *= a
        a *= a
        b >>= 1
    return res

import sys
data = sys.stdin.read().split()
for i in range(0, len(data), 2):
    print(fast_pow(int(data[i]), int(data[i + 1])))
```
:::

## 7. 自测

::: details 1. 以下代码输出什么？
```python
def f(a, b=3, *args):
    return a + b + sum(args)
print(f(1), f(1, 2), f(1, 2, 3, 4))
```
输出 `4 3 10`。`f(1)`：`1+3+0=4`；`f(1,2)`：`b=2`，`1+2=3`；`f(1,2,3,4)`：`args=(3,4)`，`1+2+7=10`。
:::

::: details 2. 全局与局部
```python
n = 1
def f():
    global n
    n = n + 1
f()
f()
print(n)
```
输出 `3`。`global n` 使函数内修改的就是全局变量，调用两次从 1 加到 3。
:::

::: details 3. lambda 与排序
`d = {'b': 2, 'a': 3, 'c': 1}`，按值升序输出键：`sorted(d, key=lambda k: d[k])` → `['c', 'b', 'a']`。直接 `sorted(d)` 是按**键**排序。
:::
