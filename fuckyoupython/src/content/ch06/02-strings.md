---
title: 字符串处理与格式化
desc: 不可变性 · 切片 · find / replace / split / join · strip · 判断方法 · % / format / f-string
order: 2
tags: [核心, 字符串]
---

::: tip 考点
字符串是选择题和编程题的“通用底座”：**切片与负索引**、**常用方法的返回值**（`find` 找不到返回 `-1`，`split` 返回列表，`replace` 返回新串）、**三种格式化写法**几乎每年必考。
编程题里字符串常和列表、字典、循环结合：统计字符频次、按分隔符切分、按格式输出。
:::

## 1. 创建、不可变性与转义

- 用单引号 `'...'`、双引号 `"..."`、三引号 `'''...'''` / `"""..."""`（可跨行、保留换行）定义。
- **字符串是不可变对象**：一旦创建就不能修改某个下标；`s[0] = 'a'` 报 `TypeError`。所有“修改”字符串的方法都是**返回一个新字符串**，原串不变。
- 常用转义：`\n` 换行、`\t` 制表符、`\\` 反斜杠、`\'` / `\"` 引号、`\r` 回车。
- 原始字符串 `r'...'`：转义符不生效，写 Windows 路径、正则时常用。
- 隐式拼接：`'Py' 'thon'` 等价于 `'Python'`；`'ab' * 3` → `'ababab'`；`'ab' + 'cd'` → `'abcd'`。

::: exam 往年题 2-14
关于字符串描述**错误**的是（ ）。
A. 字符串一旦创建就可以被修改　B. 可以用单引号、双引号、三引号定义　C. `\n` 表示换行　D. `%` 格式化的格式符由 `%` 和转换字符组成
**答案：A**。字符串不可变，`s[0] = 'x'` 会报错。
:::

## 2. 下标与切片

`s[start:stop:step]`：**左闭右开** `[start, stop)`，`step` 默认 1；负下标从末尾数（`-1` 是最后一个字符）；省略 start 从头，省略 stop 到尾。

```python
s = 'Python'
s[0]        # 'P'
s[-1]       # 'n'
s[1:4]      # 'yth'
s[-3:-1]    # 'ho'
s[:5]       # 'Pytho'
s[0:-1]     # 'Pytho'
s[-1:0]     # ''      起止方向与步长不一致 → 空串
s[::-1]     # 'nohtyP' 反转
s[::2]      # 'Pto'
```

::: exam 往年题 2-2
`s = "Python"`，能输出 `"Python"` 的是（ ）。
A. `print(s[:])`　B. `print(s[0:-1])`　C. `print(s[-1:0])`　D. `print(s[:5])`
**答案：A**。`s[:]` 复制整个串；B 得 `Pytho`，C 得空串，D 得 `Pytho`。
:::

::: warning 易错
- `s[-1:0]` 不是“从后往前”，而是从索引 6 往索引 0 走且步长为正 → 空串；要倒序必须写 `s[::-1]`。
- 切片越界不报错（自动截断到边界），但**下标访问** `s[100]` 报 `IndexError`。
- 中文、字母都按“字符”计长度：`len('你好')` 是 `2`。
:::

## 3. 查找、替换与统计

| 方法 | 说明 |
|---|---|
| `find(sub[, start[, end]])` | 返回 `sub` 第一次出现的下标，**找不到返回 `-1`** |
| `rfind(sub)` | 从右边找（最后一次出现的位置），找不到返回 `-1` |
| `index(sub)` / `rindex(sub)` | 同 `find`/`rfind`，但**找不到抛 `ValueError`** |
| `count(sub[, start[, end]])` | 统计 `sub` 出现的次数（不重叠） |
| `replace(old, new[, count])` | 返回替换后的**新串**；`count` 指定最多替换几次（从左往右） |
| `in` / `not in` | 判断子串是否存在，返回 `bool` |

```python
s = 'abracadabra'
s.find('a', 2, 5)   # 3
s.rfind('a')        # 10
s.count('a')        # 5
s.replace('a', 'A', 2)   # 'AbrAcadabra'  只替换前两个
'x' in s            # False
```

## 4. 拆分与连接

| 方法 | 说明 | 示例 | 结果 |
|---|---|---|---|
| `split(sep=None, maxsplit=-1)` | 按分隔符切分成**列表**；不传参按**任意空白**切并丢弃空串 | `'  a b  '.split()` | `['a', 'b']` |
| `split(' ')` | 指定空格时保留空串 | `'  a b  '.split(' ')` | `['', '', 'a', 'b', '', '']` |
| `rsplit(sep, maxsplit)` | 从右边开始切 | `'a-b-c'.rsplit('-', 1)` | `['a-b', 'c']` |
| `partition(sep)` | 切成三段：`(sep前, sep, sep后)` | `'a-b-c'.partition('-')` | `('a', '-', 'b-c')` |
| `rpartition(sep)` | 从右边找分隔符切三段 | `'a-b-c'.rpartition('-')` | `('a-b', '-', 'c')` |
| `splitlines()` | 按行切分 | `'a\nb'.splitlines()` | `['a', 'b']` |
| `sep.join(iterable)` | 用 `sep` 把可迭代对象中的**字符串**连接起来 | `' '.join(['a','b'])` | `'a b'` |

::: warning 易错
- `' '.join([1, 2, 3])` 报 `TypeError`：`join` 只接受字符串元素，要写成 `' '.join(map(str, [1, 2, 3]))`。
- `partition` 找不到分隔符时返回 `(原串, '', '')`，而 `split` 找不到时返回只含原串的列表。
- 在循环里用 `s += x` 拼接大量字符串效率低；更推荐先放进列表再 `join`。
:::

## 5. 大小写、去空白与对齐

| 方法 | 说明 | 示例 → 结果 |
|---|---|---|
| `lower()` / `upper()` | 全转小写 / 大写 | `'Ab'.lower()` → `'ab'` |
| `capitalize()` | 首字母大写，其余**全小写** | `'hello WORLD'.capitalize()` → `'Hello world'` |
| `title()` | 每个单词首字母大写，其余小写 | `'hello world'.title()` → `'Hello World'` |
| `swapcase()` | 大小写互换 | `'Hello World'.swapcase()` → `'hELLO wORLD'` |
| `strip([chars])` / `lstrip` / `rstrip` | 去掉两端 / 左端 / 右端空白（或指定字符集） | `'  hi  '.strip()` → `'hi'`；`'xxhixx'.strip('x')` → `'hi'` |
| `center(width, fillchar)` | 居中，两侧填充 | `'abc'.center(9, '*')` → `'***abc***'` |
| `ljust(width, ch)` / `rjust(width, ch)` | 左对齐 / 右对齐 | `'ab'.rjust(5)` → `'   ab'` |
| `zfill(width)` | 左侧补 `0`（会识别正负号） | `'42'.zfill(5)` → `'00042'` |

## 6. 判断类方法（全部返回 `bool`）

| 方法 | 为 `True` 的条件 |
|---|---|
| `isalpha()` | 非空且全是字母（汉字也算字母） |
| `isdigit()` / `isdecimal()` / `isnumeric()` | 非空且全是数字字符 |
| `isalnum()` | 非空且全是字母或数字 |
| `isspace()` | 非空且全是空白字符（空格、`\t`、`\n` 等） |
| `isupper()` / `islower()` | 至少有一个字母且所有字母都为大写 / 小写 |
| `startswith(prefix)` / `endswith(suffix)` | 以指定前缀 / 后缀开头或结尾，参数可为元组 |

```python
'123'.isdigit()      # True
'a1'.isalnum()       # True
'12a'.isalnum()      # True
'ABC'.isupper()      # True
''.isalnum()         # False（空串全为 False）
'a  b'.isspace()     # False（有字母）
'abc'.startswith(('x', 'a'))  # True
```

## 7. 字符与编码转换、translate

- `ord(c)`：单个字符 → Unicode 码点；`chr(n)`：码点 → 字符。`ord('a')` = 97，`chr(65)` = `'A'`。
- `bin(n)` / `oct(n)` / `hex(n)`：转二进制 / 八进制 / 十六进制字符串（带前缀 `0b` / `0o` / `0x`）。
- `str.maketrans(x, y)` 生成映射表，`s.translate(table)` 按表替换（一一映射，适合批量替换/加密）。

```python
'hello'.translate(str.maketrans('el', '34'))   # 'h344o'
```

## 8. 三种格式化写法

### 8.1 `%` 格式化（课件重点）

| 格式符 | 含义 | 示例 → 结果 |
|---|---|---|
| `%s` | 字符串（任何对象都可转） | `'%s' % 12` → `'12'` |
| `%r` | `repr()` 表示 | `'%r' % 'a'` → `"'a'"` |
| `%d` / `%i` | 十进制整数 | `'%d' % 3.9` → `'3'` |
| `%o` / `%x` / `%X` | 八进制 / 十六进制（小写/大写） | `'%x' % 255` → `'ff'` |
| `%f` | 浮点数（默认 6 位小数） | `'%f' % 3.14` → `'3.140000'` |
| `%.nf` | 保留 `n` 位小数 | `'%.3f' % 3.14159` → `'3.142'` |
| `%e` / `%E` | 科学计数法 | `'%e' % 1234.5` → `'1.234500e+03'` |
| `%g` | 自动选 `%f` 或 `%e` | `'%g' % 0.00001234` → `'1.234e-05'` |
| `%c` | 单个字符（或码点） | `'%c' % 65` → `'A'` |
| `%%` | 输出一个百分号 | `'%.2f%%' % 12.345` → `'12.35%'` |

宽度与对齐：`%8s` 右对齐占 8 位，`%-8s` 左对齐，`%05d` 补零，`%+d` 显示正负号，`%8.2f` 总宽 8、2 位小数。

```python
print('%s今年%d岁，成绩%.1f' % ('小明', 18, 92.35))   # 小明今年18岁，成绩92.4
print('%-8s|%8s|' % ('hi', 'hi'))                  # hi      |      hi|
print('%+d %05d' % (5, 42))                        # +5 00042
```

### 8.2 `str.format()`

- 占位符 `{}`：按位置自动编号；`{0}`、`{1}` 显式指定位置（可重复使用）；`{name}` 按关键字。
- 格式说明：`{:[填充][对齐][符号][#][0][宽度][,][.精度][类型]}`。
  - 对齐：`<` 左对齐、`>` 右对齐、`^` 居中；不写填充字符默认空格。
  - 类型：`d` 整数、`f` 浮点、`e` 科学计数、`%` 百分比、`b/o/x/X` 进制、`s` 字符串。

```python
'{0}-{0}-{1}'.format('a', 'b')          # 'a-a-b'
'{name}考了{score:.1f}'.format(name='Tom', score=92.345)   # 'Tom考了92.3'
'{:*>8}'.format('abc')                  # '*****abc'
'{:^9}'.format('abc')                   # '   abc   '
'{:08.2f}'.format(3.14159)              # '00003.14'
'{:+d}'.format(5)                       # '+5'
'{:b}'.format(10)                       # '1010'
'{:#x}'.format(255)                     # '0xff'
'{:,}'.format(1234567)                  # '1,234,567'
'{:.2%}'.format(0.1234)                 # '12.34%'
```

### 8.3 f-string（最常用）

在字符串前加 `f`，花括号里直接写变量或表达式，格式说明与 `format` 完全相同：

```python
name, score = '小明', 92.345
print(f'{name}的成绩是{score:.1f}分')    # 小明的成绩是92.3分
print(f'{name:>6}|{3.14:8.2f}')          #   小明|    3.14
print(f'{score=}')                       # score=92.345（调试用）
```

::: warning 易错
1. `round(2.675, 2)` 得 `2.67` 是浮点精度问题；输出固定位数一律用格式化 `:.2f`。
2. `print(round(x, 2))` 输出 `1.8` 而不是 `1.80`，题目要两位小数必须格式化。
3. f-string 里嵌套引号：Python 3.12 之前外层双引号内层不能用同种双引号，可换单引号。
:::

## 9. PTA 例题

::: pta PTA 练习1 7-2 Python认知-简单人名对话
**题意**：输入一个姓名（如 `郭靖`），依次输出三句话：
```
郭靖同学，学好Python，前途无量！
郭大侠，学好Python，大展拳脚！
靖哥哥，学好Python，人见人爱！
```
**思路**：`name[0]` 取首字，`name[-1]` 取末字，其余用 f-string 原样拼接。中文标点为全角逗号、感叹号，必须与样例完全一致。
```python
name = input().strip()
print(f"{name}同学，学好Python，前途无量！")
print(f"{name[0]}大侠，学好Python，大展拳脚！")
print(f"{name[-1]}哥哥，学好Python，人见人爱！")
```
:::

::: pta PTA 练习7 7-2 统计各行业就业的学生数量
**题意**：输入一行空格分隔的行业名称（可能重复），按人数**从高到低**输出 `行业:人数`；人数相同按首次出现顺序。样例输入 `交通 金融 计算机 交通 计算机 计算机`，输出：
```
计算机:3
交通:2
金融:1
```
**思路**：`split()` 切分后用 `Counter` 计数；`sorted(key=lambda kv: -kv[1])` 按次数降序（`sorted` 稳定，相同次数保持插入顺序）。
```python
from collections import Counter
words = input().split()
cnt = Counter(words)
for k, v in sorted(cnt.items(), key=lambda kv: -kv[1]):
    print(f"{k}:{v}")
```
:::

## 10. 自测

::: details 1. `s = 'Python'`，`s[1:4]`、`s[::-1]`、`s.find('th')`、`s.find('x')` 分别是？
`'yth'`、`'nohtyP'`、`2`、`-1`。
:::

::: details 2. `'a,b,,c'.split(',')` 和 `'  a  b '.split()` 的结果？
分别是 `['a', 'b', '', 'c']`（保留空串）和 `['a', 'b']`（按空白切分并自动去空）。
:::

::: details 3. 输出 `共 12 人，占 12.34%`，用一行 f-string 怎么写？
`print(f'共 {12:3d} 人，占 {0.1234:.2%}')`。注意 `%` 类型会自动乘 100 并加百分号，不需要手写 `*100`。
:::

::: details 4. `'hello'.capitalize()` 与 `'hello world'.title()` 有什么区别？
`capitalize()` 只把整个字符串首字母大写、其余变小写；`title()` 把每个单词的首字母都大写。
:::
