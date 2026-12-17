---
title: 方法总表速查
desc: 运算符 · 内置函数 · 字符串 / 列表 / 元组 / 字典 / 集合方法 · 文件 · 常用库 · NumPy · Matplotlib · Pandas
order: 1
tags: [速查, 考前]
---

::: tip 用法
按“看到题目想不起方法名”的场景组织。表格里的示例都经过验证，考场上可以直接套用。
:::

## 1. 运算符与优先级（高 → 低）

| 优先级 | 运算符 | 说明 |
|---:|---|---|
| 1 | `**` | 幂（右结合：`2 ** 3 ** 2 = 2 ** 9 = 512`） |
| 2 | `+x`、`-x`、`~x` | 正负号、按位取反 |
| 3 | `*`、`/`、`//`、`%` | 乘、除、整除、取余 |
| 4 | `+`、`-` | 加、减 |
| 5 | `<<`、`>>` | 移位 |
| 6 | `&` | 按位与 |
| 7 | `^` | 按位异或（集合中为对称差） |
| 8 | `\|` | 按位或（集合中为并集） |
| 9 | `in`、`not in`、`is`、`is not`、`<`、`<=`、`>`、`>=`、`!=`、`==` | 比较、成员 |
| 10 | `not` | 逻辑非 |
| 11 | `and` | 逻辑与 |
| 12 | `or` | 逻辑或 |

- `/` 真除法结果总是 float；`//` 向下取整（`-7 // 2 = -4`）；`%` 余数符号跟除数（`-7 % 2 = 1`）。
- 链式比较：`1 < x < 10` 等价于 `1 < x and x < 10`。
- 复合赋值：`x *= 3 + 5 ** 2` → `x = x * (3 + 25)`。

## 2. 数值与类型转换

| 写法 | 结果 / 说明 |
|---|---|
| `int('12')`、`int(3.9)`、`int('1a', 16)` | `12`、`3`、`26`（截断小数） |
| `float('3.5')`、`complex(1, 2)` | `3.5`、`(1+2j)` |
| `bool('')`、`bool('0')`、`bool([])` | `False`、`True`、`False` |
| `bin(10)`、`oct(10)`、`hex(255)` | `'0b1010'`、`'0o12'`、`'0xff'` |
| `chr(65)`、`ord('a')`、`len('你好')` | `'A'`、`97`、`2` |
| `abs(-3)`、`divmod(7, 2)`、`pow(2, 3)`、`round(3.14159, 2)` | `3`、`(3, 1)`、`8`、`3.14` |
| `math.ceil(4.1)` / `math.ceil(-4.1)` | `5` / `-4` |
| `math.floor(4.9)` / `math.floor(-4.1)` | `4` / `-5` |
| `math.fabs(-3)` / `math.fmod(-7, 3)` | `3.0` / `-1.0` |
| `math.factorial(5)`、`math.gcd(12, 18)`、`math.sqrt(16)` | `120`、`6`、`4.0` |
| `math.isqrt(10)`、`math.fsum([0.1]*10)` | `3`、`1.0` |
| 假值 | `0`、`0.0`、`''`、`[]`、`()`、`{}`、`set()`、`None`、`False` |

## 3. 字符串方法

| 类别 | 方法 / 语法 | 示例 → 结果 |
|---|---|---|
| 切片 | `s[start:stop:step]` | `'Python'[::-1]` → `'nohtyP'` |
| 查找 | `find(sub)` / `rfind(sub)` | 返回下标，找不到 **`-1`** |
| 查找 | `index(sub)` / `rindex(sub)` | 找不到抛 `ValueError` |
| 计数 | `count(sub)` | `'abracadabra'.count('a')` → `5` |
| 替换 | `replace(old, new[, count])` | 返回新串 |
| 拆分 | `split([sep[, maxsplit]])` | 不传 sep 按任意空白切并去空串 |
| 拆分 | `rsplit`、`splitlines`、`partition`、`rpartition` | `partition` 返回三元组 |
| 连接 | `sep.join(iterable)` | `' '.join(['a', 'b'])` → `'a b'` |
| 大小写 | `lower`、`upper`、`capitalize`、`title`、`swapcase` | 都返回新串 |
| 去空白 | `strip([chars])`、`lstrip`、`rstrip` | `'  hi '.strip()` → `'hi'` |
| 对齐 | `center(w, ch)`、`ljust`、`rjust`、`zfill(w)` | `'42'.zfill(5)` → `'00042'` |
| 判断 | `startswith`、`endswith`、`isalpha`、`isdigit`、`isalnum`、`isspace`、`isupper`、`islower` | 返回 `bool` |
| 映射 | `str.maketrans(a, b)` + `translate` | 一一字符替换 |

## 4. 列表 / 元组 / 字典 / 集合

### 列表 `list`

| 方法 | 说明 | 返回值 |
|---|---|---|
| `append(x)` | 末尾追加**一个**元素 | `None` |
| `extend(iterable)` | 末尾追加多个元素（合并） | `None` |
| `insert(i, x)` | 在下标 `i` 前插入 | `None` |
| `pop([i])` | 删除并返回下标 `i` 的元素（默认最后一个） | 元素 |
| `remove(x)` | 删除第一个值为 `x` 的元素 | `None` |
| `clear()` | 清空 | `None` |
| `index(x)` | 返回第一个 `x` 的下标 | `int` |
| `count(x)` | 统计 `x` 出现次数 | `int` |
| `sort(key=None, reverse=False)` | **原地**排序 | `None` |
| `reverse()` | **原地**反转 | `None` |
| `copy()` | 浅拷贝 | 新列表 |

- 相关内置函数：`len`、`max`、`min`、`sum`、`sorted`（返回新列表）、`reversed`（返回迭代器）、`enumerate`、`zip`、`any`、`all`。
- 列表推导式：`[表达式 for x in 可迭代 if 条件]`；嵌套：`[x * y for x in a for y in b]`。
- 排序：`sorted(a, key=lambda x: ..., reverse=True)`；多关键字 `key=lambda t: (-t[1], t[0])`。

### 元组 `tuple`

- 不可变，可省略括号 `t = 1, 2, 3`；单元素元组 `t = (1,)`（不能漏逗号）。
- 支持索引、切片、拼接 `+`、重复 `*`、`count`、`index`；**没有** `append`/`sort` 等修改方法。
- 解包：`a, b = (1, 2)`；`*rest` 收集剩余。

### 字典 `dict`

| 方法 | 说明 |
|---|---|
| `d[k]` | 取值，不存在报 `KeyError` |
| `d.get(k[, default])` | 取值，不存在返回 `default`（默认 `None`），不报错 |
| `d[k] = v` / `d.setdefault(k, v)` | 赋值 / 不存在时才设置 |
| `del d[k]`、`d.pop(k[, default])`、`d.popitem()` | 删除键值 |
| `d.keys()` / `d.values()` / `d.items()` | 键视图 / 值视图 / 键值对视图 |
| `k in d` | 判断**键**是否存在（不是值） |
| `d.update(other)` | 用另一个字典更新 |
| `d.clear()` | 清空 |

- 键必须**不可变且可哈希**（数字、字符串、元组）；列表不能做键。
- 遍历：`for k in d:`、`for k, v in d.items():`。
- 计数套路：`d[x] = d.get(x, 0) + 1`；保序去重：`list(dict.fromkeys(a))`；统计排序：`sorted(cnt.items(), key=lambda kv: -kv[1])`。
- 字典推导式：`{k: v for k, v in ...}`、`{v: k for k, v in d.items()}`（键值互换）。

### 集合 `set`

| 运算 | 写法 | 含义 |
|---|---|---|
| 并集 | `a \| b` 或 `a.union(b)` | 属于任一集合 |
| 交集 | `a & b` 或 `a.intersection(b)` | 同时属于两者 |
| 差集 | `a - b` 或 `a.difference(b)` | 属于 a 不属于 b |
| 对称差 | `a ^ b` 或 `a.symmetric_difference(b)` | 只属于其中一个 |
| 增删 | `add(x)`、`remove(x)`（不存在报错）、`discard(x)`（不报错）、`pop()` | — |
| 关系 | `<=` / `<` / `>=` / `>` | 子集 / 真子集 / 超集 |
| 创建空集合 | `set()`（`{}` 是空字典） | — |

- 元素唯一、无序、可哈希；常用于去重与成员判断。

## 5. 函数、推导式与生成器

| 语法 | 作用 |
|---|---|
| `def f(a, b=1, *args, **kwargs):` | 定义函数；`*args` 为元组，`**kwargs` 为字典 |
| `lambda x: 表达式` | 匿名函数，单表达式 |
| `global x` | 函数内声明修改全局变量 |
| `yield 值` | 生成器函数，一次产出一个值 |
| `yield from 可迭代` | 转发另一个生成器 |
| `(表达式 for x in ...)`  | 生成器表达式，只能迭代一次 |
| `{x: y for ...}` | 字典推导式 |
| `{x for ...}` | 集合推导式 |
| `[x for ...]` / 无括号的 `(x for ...)` 传给函数 | 前者是列表，后者是生成器 |

## 6. 文件操作

| 模式 | 读 | 写 | 文件存在时 | 文件不存在时 |
|---|---|---|---|---|
| `r` | ✓ | ✗ | 保留 | 报错 |
| `r+` | ✓ | ✓ | 保留（写覆盖） | 报错 |
| `w` | ✗ | ✓ | **清空** | 创建 |
| `w+` | ✓ | ✓ | **清空** | 创建 |
| `a` | ✗ | ✓ | 末尾追加 | 创建 |
| `a+` | ✓ | ✓ | 末尾追加 | 创建 |
| `x` | ✗ | ✓ | 报错 | 创建 |
| `rb`/`wb`/`ab` | — | — | 二进制 `bytes`，不能指定 encoding | — |

| 方法 | 返回 / 作用 |
|---|---|
`read([n])` | 读全部或 n 个字符，`str`
`readline()` | 读一行（含 `\n`），到末尾返回 `''`
`readlines()` | 所有行组成列表（每行含 `\n`）
`write(s)` | 写入字符串，不自动加换行
`writelines(L)` | 依次写入 L 中所有字符串，不自动加换行
`seek(offset, whence)` | `whence`：0 开头、1 当前、2 末尾（文本模式基本只用 0）
`tell()` | 当前指针位置
`flush()` / `close()` | 刷新缓冲 / 关闭

```python
with open('a.txt', 'r', encoding='utf-8') as f:
    for line in f:
        print(line.strip())
```

## 7. 常用库

| 库 | 高频方法 |
|---|---|
| `random` | `seed(a)`、`random()`、`randint(a, b)` 闭区间、`randrange(start, stop, step)` 半开、`uniform`、`choice(seq)`、`sample(seq, k)`、`shuffle(list)` 原地、`getrandbits(k)` |
| `os` | `getcwd()`、`listdir()`、`mkdir()`、`makedirs()`、`remove()`、`rename()`、`chdir()` |
| `os.path` | `abspath`、`normpath`、`relpath`、`dirname`、`basename`、`join`、`split`、`splitext`、`exists`、`isfile`、`isdir`、`getsize` |
| `copy` | `copy(a)` 浅拷贝、`deepcopy(a)` 深拷贝 |
| `time` | `time()`、`localtime()`、`strftime(fmt, t)`、`strptime`、`sleep(sec)` |
| `jieba` | `lcut(s)` 返回列表、`cut(s)` 生成器、`add_word(w)` |
| `xlrd` | `open_workbook(f)`、`sheet_by_index(0)`、`nrows`、`ncols`、`cell_value(r, c)`、`col_values(c)` |

`strftime` 格式符：`%Y` 年、`%m` 月、`%d` 日、`%H` 时、`%M` 分、`%S` 秒、`%A` 星期全称、`%a` 星期缩写、`%B` 月份全称、`%b` 月份缩写、`%j` 年内第几天。

## 8. 格式化输出

| 写法 | 示例 | 结果 |
|---|---|---|
| `%` 格式化 | `'%s=%d, %.2f' % ('x', 3, 1.5)` | `'x=3, 1.50'` |
| `%` 宽度 | `'%-6s\|%6s\|%05d' % ('a', 'b', 42)` | `'a     \|     b\|00042'` |
| `%` 其他 | `'%o' % 10`、`'%x' % 255`、`'%e' % 1234.5`、`'%c' % 65`、`'%.1f%%' % 12.34` | `'12'`、`'ff'`、`'1.234500e+03'`、`'A'`、`'12.3%'` |
| `format` | `'{0}-{0}-{1}'.format('a', 'b')` | `'a-a-b'` |
| `format` 对齐 | `'{:*>8}'.format('abc')`、`'{:^9}'.format('abc')` | `'*****abc'`、`'   abc   '` |
| `format` 数值 | `'{:08.2f}'.format(3.14159)`、`'{:,}'.format(1234567)`、`'{:.2%}'.format(0.1234)` | `'00003.14'`、`'1,234,567'`、`'12.34%'` |
| `format` 进制 | `'{:b}'.format(10)`、`'{:#x}'.format(255)` | `'1010'`、`'0xff'` |
| f-string | `f'{name}考了{score:.1f}分'`、`f'{x=}'` | 直接嵌入表达式 |

## 9. NumPy 速查

| 类别 | 函数 / 属性 |
|---|---|
| 属性 | `ndim`、`shape`、`size`、`dtype`、`itemsize`、`nbytes`、`T` |
| 创建 | `array`、`arange(start, stop, step)` 不含终值、`linspace(a, b, n)` 含终值 n 个、`logspace`、`zeros`、`ones`、`eye`、`identity`、`full`、`diag`、`empty`、`tile`、`repeat` |
| 特殊值 | `np.nan`、`np.inf`、`np.isnan`、`np.isinf`、`np.isfinite` |
| 随机 | `np.random.seed`、`random(size)`、`rand(d0, d1)`、`randn`、`normal`、`uniform`、`randint(low, high, size)` 不含 high、`choice`、`permutation(x)` 返回新数组、`shuffle(x)` 原地 |
| 索引 | `a[i, j]`、`a[行切片, 列切片]`、`a[a > 5]` 布尔索引返回一维、`a[[0, 2]]`、`argmin/argmax`、`flat` |
| 变形 | `reshape`（可用 `-1`）、`resize`、`ravel`、`flatten`、`transpose`、`T` |
| 运算 | 逐元素 `+ - * / **`、广播、比较返回 bool 数组、`np.any`、`np.all`、`np.where(cond, a, b)`、`np.dot(a, b)`、`@`、`np.multiply` |
| 统计 | `sum`、`prod`、`mean`、`std`、`var`、`min`、`max`、`argmin`、`argmax`、`ptp`、`cumsum`、`cumprod`、`median` |
| axis | `axis=0` 每列一个结果（沿行方向压缩）；`axis=1` 每行一个结果；不写为全体 |
| 排序 | `a.sort()` 原地（二维默认每行）、`np.sort(a)` 返回新数组、`argsort`、`insert(arr, idx, values, axis)`、`unique` |
| 矩阵 / linalg | `np.mat`、`np.matrix`、`np.dot`、`linalg.inv`、`pinv`、`det`、`eigvals`、`eig`、`svd`、`norm(x, ord=)`（默认 2-范数，`ord=1`，`ord=np.inf`） |
| 转换 | `a.tolist()`、`list(a)`、`np.array(list)`、`np.mat(arr)` |
| 读写 | `save`（自动 `.npy`）、`load`（要写后缀）、`savez`/`savez_compressed`（键访问 `d['arr_0']`）、`loadtxt`/`savetxt`（`dtype`、`delimiter`、`skiprows`、`usecols`、`comments`、`unpack`）、`genfromtxt`（可处理缺失值） |

## 10. Matplotlib 速查

| 图 / 功能 | 调用 |
|---|---|
| 折线图 | `plt.plot(x, y, fmt)`，`fmt` = 颜色 + 点型 + 线型，如 `'bo-'`、`'r--'` |
| 常用参数 | `color`/`c`、`marker`、`linestyle`/`ls`、`linewidth`/`lw`、`markersize`、`alpha`、`label`、`fontsize` |
| 颜色 | `b` 蓝 `g` 绿 `r` 红 `y` 黄 `c` 青 `k` 黑 `m` 品红 `w` 白 |
| 点型 | `o` `.` `s` `p` `*` `+` `x` `d`/`D` `^` `v` `<` `>` `h`/`H` |
| 线型 | `-` `--` `-.` `:` `steps` `None` |
| 散点图 | `plt.scatter(x, y, s=, color=, marker=, alpha=)`；`s`、`color` 可传列表 |
| 直方图 | `plt.hist(x, bins, density=0/1, color/facecolor, edgecolor, alpha, label, stacked)` → `(n, bins, patches)` |
| 竖条形图 | `plt.bar(x, height, width=0.8, color, tick_label, edgecolor, alpha, label)` |
| 横条形图 | `plt.barh(y, width, height=0.8, color, tick_label, ...)` |
| 饼图 | `plt.pie(x, explode, labels, colors, autopct, pctdistance=0.6, shadow=False, labeldistance=1.1, startangle, radius)` |
| 画布 / 子图 | `plt.figure(figsize=(w, h), dpi=)`、`plt.subplot(r, c, k)`、`fig.add_subplot(r, c, k)`、`plt.subplots(r, c)` |
| 修饰 | `title`、`xlabel`/`ylabel`、`xlim`/`ylim`、`xticks`/`yticks`、`grid(True)`、`legend(labels, loc=)`、`text(x, y, s)` |
| 显示 / 保存 | `plt.show()`、`plt.savefig('a.png', dpi=)` |
| 中文 | `plt.rcParams['font.sans-serif'] = ['SimHei']`、`plt.rcParams['axes.unicode_minus'] = False` |

## 11. Pandas 速查

| 类别 | 写法 / 说明 |
|---|---|
| 结构 | `Series` 一维、`DataFrame` 二维、`Panel` 三维（早期） |
| 创建 | `pd.Series(data, index=)`、`pd.DataFrame(二维列表/字典/多个Series, columns=, index=)`，`index` 可省略 |
| 属性 | `values`（ndarray）、`index`、`columns`、`dtypes`、`shape`、`size`、`ndim`、`head()`、`tail()`、`info()`、`describe()` |
| 数据库 | `create_engine(connStr)` + `pd.read_sql(sql, con=engine)` |
| 单列 | `df['列']` → Series |
| 多列 | `df[['列1', '列2']]` → DataFrame |
| 单列多行 | `df['列'][m:n]`（前闭后开） |
| `loc` | `df.loc[行标签, 列标签]`，标签切片**两端都包含**，可传条件 `df.loc[df['A'] > 1, ['A']]` |
| `iloc` | `df.iloc[行位置, 列位置]`，位置范围**前闭后开** |
| `read_csv` | `sep=','`、`header`、`names`、`index_col`、`dtype`、`nrows`、`encoding`（中文常用 `gbk`） |
| `to_csv` | `sep`、`na_rep`、`columns`、`header=True`、`index=True`（默认写索引）、`mode='w'` |
| `read_excel` | `pd.read_excel(io, sheetname=0/名称, header=0, index_col=None, names=None, dtype=None)`（新版 `sheet_name`） |
| `to_excel` | `df.to_excel(excel_writer, sheetname='Sheet1', na_rep='', header=True, index=True)`；**无 `sep`** |
| 排序 | `df.sort_values(by='列', ascending=False)` 返回新表（`inplace=True` 改原表） |
| 其他 | `sort_index()`、`iterrows()`、`dropna()`、`fillna()`、`drop_duplicates()`、`groupby()`、`s.rolling(10).mean()` |
