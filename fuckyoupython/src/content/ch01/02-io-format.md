---
title: 输入输出与格式化
desc: input / print 参数 · % / format / f-string · 保留小数与对齐
order: 2
tags: [核心, 编程必用, 格式化]
---

::: tip 考点
编程题几乎每题都要用这三件事：**读入、计算、按格式输出**。PTA 里因为输出格式不对而“答案错误”的比例极高。
必须背下：`input()` 返回字符串；`print(a, b, sep=' ', end='\n')`；`f"{x:.2f}"` 保留两位小数。
:::

## 1. `input()`：读入永远是字符串

```python
s = input()                 # 读一行，去掉末尾换行，返回 str
n = int(input())            # 读一个整数
x = float(input())          # 读一个浮点数
a, b = map(int, input().split())        # 同一行两个整数
nums = list(map(int, input().split()))  # 同一行多个整数
r, h = map(float, input().split())      # 同一行两个浮点数
pairs = [map(int, input().split()) for _ in range(n)]  # 多行，每行两个整数
```

| 场景 | 写法 |
|---|---|
| 一行一个字符串 | `s = input().strip()` |
| 一行一个整数 / 浮点数 | `n = int(input())` / `x = float(input())` |
| 一行多个整数（空格分隔） | `list(map(int, input().split()))` |
| 一行多个整数（逗号分隔） | `list(map(int, input().split(',')))` |
| 读 `n` 行，每行一个数 | `[int(input()) for _ in range(n)]` |
| 读到文件尾（多组数据） | `for line in sys.stdin:` 或 `sys.stdin.read().split()` |
| 读到空行为止 | 循环 `input()`，`if not line.strip(): break` |

::: warning 常见错误
- `input()` 得到的是 `'12'`，直接和数字相加会报 `TypeError`，要 `int()` / `float()` 转换。
- `input().split()` 默认按**任意空白**切分，多个空格也能处理；`input().split(' ')` 遇到连续空格会产生空字符串。
- 题目说“输入在一行，用逗号分隔”，就用 `input().split(',')`；如果给的是 `75,15`，`map(int, input().split(','))` 得到 `75, 15`。
:::

## 2. `print()`：分隔符与结束符

```python
print(value1, value2, ..., sep=' ', end='\n')
```

| 参数 | 默认值 | 作用 |
|---|---|---|
| `sep` | `' '` | 多个输出值之间的分隔符 |
| `end` | `'\n'` | 输出结束后的字符（默认换行） |

```python
print(1, 3, 5, 7, sep='\t')     # 1    3    5    7（制表符分隔）
print('A', 'B', sep=',')        # A,B
print('line1', end='')
print('line2')                  # line1line2
print()                         # 输出一个空行
```

::: pta PTA 练习1 · 两个 print 输出到同一行
```python
print("line1", end='')
print("line2")
# line1line2
```
`end` 默认是 `'\n'`；改成 `end=''` 即可无缝衔接。**答案 C**。
:::

## 3. 三种格式化方式

### 3.1 `%` 格式化（课件第 7 章）

| 格式符 | 含义 | 示例 |
|---|---|---|
| `%s` | 字符串 | `"我叫%s" % "张三"` → `我叫张三` |
| `%d` | 十进制整数 | `"%d" % 56` → `56` |
| `%f` | 浮点数（默认 6 位小数） | `"%.2f" % 12.0168` → `12.02` |
| `%.nf` | 保留 n 位小数 | `"%.6f" % 35.5555555` → `35.555556` |
| `%c` | 单个字符 | `"%c" % 68` → `D` |
| `%o` / `%x` | 八进制 / 十六进制 | `"%o" % 56` → `70`；`"%x" % 56` → `38` |
| `%%` | 一个百分号 | `"100%%"` → `100%` |

### 3.2 `str.format()`（PTA 最常考）

```python
"The price is {:.2f}".format(12.3456)     # The price is 12.35
"{:.3f}".format(2 / 3)                    # 0.667
"{}年{}月".format(2026, 12)               # 2026年12月
"{0}比{1}大，{0}也{1}".format(3, 2)       # 3比2大，3也2（位置参数复用）
"{name}:{score}".format(name="小明", score=95)   # 小明:95
"{:,}".format(1234567890)                 # 1,234,567,890
"{:.1%}".format(0.356)                    # 35.6%（注意不是 2%）
```

| 格式说明 | 写法 | 结果（以 12.3456 为例） |
|---|---|---|
| 保留两位小数 | `{:.2f}` | `12.35` |
| 保留一位小数 | `{:.1f}` | `12.3` |
| 宽度 8、右对齐 | `{:>8.2f}` | `   12.35` |
| 宽度 8、左对齐 | `{: <8.2f}` | `12.35   ` |
| 千位分隔 | `{:,}` | `1,234,567,890`（整数） |
| 百分比 | `{:.1%}` | `35.6%`（0.356） |

### 3.3 f-string（推荐手写时使用）

```python
name = "小明"
score = 95.5
print(f"{name}的成绩是{score:.1f}分")      # 小明的成绩是95.5分
print(f"{3.14159:.2f}")                  # 3.14
print(f"{42:5d}")                        #    42
print(f"{'hi':>5}")                      #    hi
```

::: warning 保留小数必须用格式化
题目要求“保留 2 位小数”，`print(round(1.8, 2))` 输出的是 `1.8`，**不会补 0**；要用 `print(f"{1.8:.2f}")` 输出 `1.80`。
同理，保留 6 位小数用 `f"{c:.6f}"`。
:::

::: pta PTA 2025秋 B 练习 · 格式化
```python
print("The price is {:.2f}".format(12.3456))
```
`{:.2f}` 表示浮点数保留两位小数并四舍五入，结果是 `The price is 12.35`。**答案 C**。
:::

## 4. 经典输入输出模板

### 4.1 一行逗号分隔的两个数

::: pta PTA 练习2 · 计算到课率
输入 `75,15`，输出到课率保留两位小数：
```python
present, absent = map(int, input().split(','))
rate = present / (present + absent)
print(f"{rate:.2f}")        # 0.83
```
:::

### 4.2 读入一行两个浮点数

::: pta PTA 练习2 · 圆柱体表面积
```python
import math
r, h = map(float, input().split())
area = 2 * math.pi * r * r + 2 * math.pi * r * h
print(f"{area:.2f}")
```
输入 `3.5 5.7` → 输出 `202.32`。
:::

### 4.3 读入 `n` 行，每行用逗号或空格分隔

```python
n = int(input())
for _ in range(n):
    a, b = map(int, input().split())       # 或 split(',')
    print(a + b)
```

### 4.4 多组数据直到文件结束（PTA 快速幂）

```python
import sys
data = sys.stdin.read().split()
for i in range(0, len(data), 2):
    a, b = int(data[i]), int(data[i + 1])
    print(pow(a, b))
```

## 5. 输出格式对照表

| 题目要求 | 写法 | 样例输出 |
|---|---|---|
| 保留 1 位小数 | `f"{x:.1f}"` | `5.0` |
| 保留 2 位小数 | `f"{x:.2f}"` | `1.83` |
| 保留 6 位小数 | `f"{x:.6f}"` | `35.555556` |
| 空格分隔、末尾无空格 | `print(*ans)` 或 `' '.join(map(str, ans))` | `5 10 13` |
| 指定分隔符、末尾无分隔符 | `','.join(map(str, ans))` | `5,10,13` |
| 行末不换行 | `print(x, end=' ')` | `1 2 3 ` |
| 固定文字模板 | `f"停车费用为: {fee:.1f} 元"` | `停车费用为: 5.0 元` |

::: warning 输出末尾的空格与空行
- `print(*ans)` 在 `ans` 为空时只输出一个换行；PTA 练习3“好平方和数”在 `k=0` 时要求第二行是空行，正好用 `print(*ans)`。
- 有些题（倒序乘法表）样例每行末尾带空格，照抄格式最稳；一般 PTA 忽略行末空格，但不要多输出提示语。
:::

## 6. 本节易错清单

| 错误写法 | 问题 | 正确写法 |
|---|---|---|
| `a, b = input().split()` 后直接相加 | `a`、`b` 是字符串，`+` 变成拼接 | 先 `int()` / `float()` |
| `input().split(' ')` | 连续空格会产生空串 | 直接 `input().split()` |
| `print(round(x, 2))` | 末尾 0 被省略 | `print(f"{x:.2f}")` |
| `print(a, b, sep='')` 以为默认无分隔 | 默认 `sep=' '`、`end='\n'` | 显式写 `sep`、`end` |
| `print(a, end=' ')` 后又写 `print()` | 多出空行 | 想清楚换行在哪一步 |
| 忘了 `import math` 就用 `math.pi` | `NameError` | 顶部 `import math` |

下一节：[内置函数](/ch02/01-builtins)，把 `range`、`sorted`、`map` 这些“选择题常客”一次理清。
