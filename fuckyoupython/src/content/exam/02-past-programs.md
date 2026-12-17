---
title: 往年 5 道编程题精讲
desc: 级数求和 · 基本算术运算 · 重复输出字符 · 累加求和 · 颜色与植物 · 样例验证通过
order: 2
tags: [往年题, 编程题]
---

::: tip 说明
以下 5 题来自《Python往年题.docx》第二部分（7-1 ~ 7-5）。所有代码都已按题面样例实际运行验证，输出与样例逐字符一致。
这 5 题难度都不高，考的是**循环边界、输入切分、格式化输出和字典映射**；真正拉分的是输出格式（空格、等号、小数位、标点）。
:::

## 7-1 计算分数序列之和

**题意**：输入整数 `n`（`n >= 2`），计算 `1/2 + 1/3 + ... + 1/n`，保留 2 位小数。
样例输入 `9`，样例输出 `1.83`。

**思路**：分子恒为 1，分母从 2 到 `n`（含 `n`）；用生成器表达式 `sum(1 / i for i in range(2, n + 1))`，最后 `f"{s:.2f}"`。

```python
n = int(input())
s = sum(1 / i for i in range(2, n + 1))
print(f"{s:.2f}")
```

**坑点**：
- `range(2, n + 1)` 才有 `1/n`，写成 `range(2, n)` 会漏掉最后一项；
- 结果是浮点数，必须用 `:.2f` 保留两位，`round(s, 2)` 输出 `1.83` 碰巧对但 `1.80` 会丢末尾 0。

## 7-2 基本算术运算

**题意**：输入两个整数和一个运算符（`+` 或 `-`），输出形如 `2 + 4 = 6`、`2 - 4 = -2` 的算式。
样例输入 `2 + 4` → `2 + 4 = 6`；`2 - 4` → `2 - 4 = -2`。

**思路**：`input().split()` 一次拿到三个字符串，前两个转 `int`；根据运算符分支计算；按 `a 运算符 b = 结果` 输出（等号两边各一个空格）。

```python
a, op, b = input().split()
a, b = int(a), int(b)
res = a + b if op == '+' else a - b
print(f"{a} {op} {b} = {res}")
```

**坑点**：
- `input().split()` 按空白切分，不用担心输入里是一个空格还是多个空格；
- 输出格式 `a op b = res`：运算符前后、等号两边都有空格；
- 减法结果可能为负数，直接输出即可。

## 7-3 重复输出字符

**题意**：输入整数 `n` 和一个字符 `x`，把 `x` 重复输出 `n` 次。样例输入 `5 *`，样例输出 `*****`。

**思路**：`input().split()` 得到两个字符串，第一个转 `int`，第二个就是字符本身（不是数字，不要转 `int`）；字符串 `x * n` 即重复拼接 `n` 次。

```python
n, x = input().split()
n = int(n)
print(x * n)
```

**坑点**：
- 不要写反成 `n * x`（整数在前也可以但可读性差）；更不要漏了 `print` 后面的 `x`；
- 样例输入是 `5 *`，如果输入字符是 `+`、`-` 等一样适用，因为按字符串处理。

## 7-4 累加求和

**题意**：`s = 1 + 2 + 3 + ... + n`，当 `s` 大于给定数时停止，求此时的 `n` 和 `s`，按 `s=1+2+...+n` 格式输出。样例输入 `1000`，输出 `1035=1+2+...+45`。

**思路**：用 `while` 循环从 `n = 1` 开始逐个累加，**直到和超过目标值为止**（循环条件 `s <= target`，最后一次累加使 `s > target`）；循环结束时 `n` 就是最后加进去的那个数，`s` 是总和。

```python
target = int(input())
n = 0
s = 0
while s <= target:
    n += 1
    s += n
print(f"{s}=1+2+...+{n}")
```

**验证**：1+2+...+44 = 990 ≤ 1000，再加 45 得 1035 > 1000，停止，输出 `1035=1+2+...+45`。

**坑点**：
- 循环条件容易写反成 `while s < target`：`s == target` 时还应继续加下一个数，所以必须是 `s <= target`；
- 题目要求“大于给定数时停止”，所以最后输出的 `s` 是**超过**目标值的那个和；
- 输出里的等号、点号数量（`...` 是三个点）必须和样例一致。

## 7-5 颜色与植物名称匹配

**题意**：定义包含 6 种颜色的字典 `color`：red→Rose、orange→Poppies、yellow→Sunflower、green→Grass、blue→Bluebells、violet→Violets。第一行输入颜色数量 `n`，接下来 `n` 行每行一个颜色名：
- 若颜色在 `color` 中，输出“植物名 are 颜色.”，如 `Bluebells are blue.`；
- 若不在，输出 `I don't know about the color purple.`。

样例输入：
```
3
blue
yellow
purple
```
样例输出：
```
Bluebells are blue.
Sunflower are yellow.
I don't know about the color purple.
```

**思路**：用字典做映射，循环 `n` 次读入颜色，`if c in color` 判断是否存在，存在则 `f"{color[c]} are {c}."`，否则输出提示串。

```python
color = {
    'red': 'Rose',
    'orange': 'Poppies',
    'yellow': 'Sunflower',
    'green': 'Grass',
    'blue': 'Bluebells',
    'violet': 'Violets',
}
n = int(input())
for _ in range(n):
    c = input().strip()
    if c in color:
        print(f"{color[c]} are {c}.")
    else:
        print(f"I don't know about the color {c}.")
```

**坑点**：
- 输入行可能带首尾空格或空行，`input().strip()` 更稳；
- 大小写敏感：`Red` 不在字典里，会走 `else` 分支；
- 输出句子末尾有英文句号 `.`；`I don't know about the color purple.` 中 `don't` 的撇号、空格位置都要和样例一致；
- 注意样例第二行输出是 `Sunflower are yellow.`（are 不是 is），不要自己“纠正”语法。

## 总结：5 题共性

| 题号 | 核心考点 | 易错点 |
|---|---|---|
| 7-1 | 循环求和 + `:.2f` | `range` 右端 +1、末尾 0 |
| 7-2 | `split` 解析输入 + 分支 | 输出空格格式、减法负数 |
| 7-3 | 字符串重复 | 字符不要转数字 |
| 7-4 | `while` 终止条件 | `<=` 而不是 `<` |
| 7-5 | 字典映射 + `in` | 大小写、拼写、句号 |

::: note 练习建议
把这 5 题不看答案各写一遍，然后到 [刷题页](/practice) 做“真题”类选择题，把 25 道单选也过一遍。
:::
