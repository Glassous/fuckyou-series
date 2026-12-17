---
title: 易错点清单
desc: 按模块整理的高频丢分点 · 错误写法与正确写法对照
order: 2
tags: [易错, 考前]
---

::: tip 怎么用
这些都是往年题、PTA 和课堂练习里真实出现过的错法。考前遮住右边“正确做法”，看自己能不能说出问题。
:::

## 1. 基础语法与输入输出

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| `input()` 返回字符串 | `n = input(); n + 1` 报错 | 数值要转换：`n = int(input())` |
| 一次读多个数 | `a, b = input()` 逐个字符解包 | `a, b = map(int, input().split())` |
| 列表重复 vs 相乘 | 认为 `[1, 2] * 3` 得 `[3, 6]` | 得 `[1, 2, 1, 2, 1, 2]` |
| `/` 与 `//` | `-7 // 2` 以为 `-3` | 向下取整得 `-4`；`//` 结果不一定是 int（有 float 参与时是 float） |
| 保留小数 | `print(round(1.5, 2))` 输出 `1.5` 而不是 `1.50` | 用 `f"{x:.2f}"` |
| `round` 的银行家舍入 | `round(2.5)` 以为是 3 | 得 `2`（四舍六入五成双）；精确小数位用格式化 |
| 链式赋值/复合赋值 | `x *= 3 + 5 ** 2` 算成 `1*3 + 25` | 右边整体先算：`1 * 28 = 28` |
| 整除与取余符号 | `-7 % 2` 以为 `-1` | 得 `1`（余数符号跟除数）；`math.fmod(-7, 3)` 才是 `-1.0` |
| 浮点比较 | `0.1 + 0.2 == 0.3` 为 `False` | 比较差值 `abs(a - b) < 1e-9` |
| 中文标点 | 输出用了英文逗号/冒号 | 逐字符对照样例，`：`、`，`、`。` 都是全角 |

## 2. 内置函数与推导式

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| `range` 方向 | `range(10, 0)` 以为倒序 10~1 | 起点 > 终点且步长为正 → **空序列**；倒序写 `range(10, 0, -1)` |
| `range` 不含终点 | `range(1, 10)` 以为到 10 | 到 9；要 1~10 写 `range(1, 11)` |
| `sort()` 返回值 | `a = a.sort()` 得到 `None` | `a.sort()` 原地排序；要新列表用 `sorted(a)` |
| `reverse()` / `reversed()` | `a = a.reverse()` 得到 `None` | `a.reverse()` 原地；`list(reversed(a))` 得新列表 |
| `append` vs `extend` | `a.append([3, 4])` 以为合并 | 得 `[1, 2, [3, 4]]`；合并用 `extend([3, 4])` 或 `+` |
| `map` / `filter` / `zip` 返回迭代器 | `print(map(int, ['1', '2']))` 以为打印 `[1, 2]` | 输出对象地址；用 `list(...)` 转列表 |
| 生成器只能遍历一次 | 第二次 `list(g)` 得空 | 需要多次用就转 `list`，或重新创建生成器 |
| `zip` 按最短截断 | 以为按最长补齐 | 以最短的可迭代对象为准 |
| 推导式变量作用域 | 以为会修改外面同名变量 | 推导式有独立作用域，外部同名变量不受影响 |
| 列表推导式 vs 生成器表达式 | `[x for x in ...]` 与 `(x for x in ...)` 混用 | 方括号立刻生成整个列表；圆括号惰性求值 |

## 3. 序列结构

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| 切片不含终点 | `s[0:3]` 以为取 4 个 | 取下标 0、1、2；末尾要包含写 `s[0:4]` |
| 负步长切片 | `s[-1:0]` 以为倒序 | 起止方向与步长不一致 → 空串；倒序写 `s[::-1]` |
| 字符串不可变 | `s[0] = 'a'` | 报 `TypeError`；用 `s.replace` / 切片拼接 |
| 元组不可变 | `t[1] = 5` | 报 `TypeError`；单元素元组 `(1,)` 不能漏逗号 |
| 可变对象别名 | `b = a`，改 `b` 影响 `a` | 需要副本用 `a.copy()` / `a[:]` / `list(a)` |
| 浅拷贝嵌套 | `b = a.copy(); b[2].append(x)` 仍影响 `a` | 嵌套结构用 `copy.deepcopy(a)` |
| `set` 去重丢顺序 | 用 `list(set(a))` 期望保序 | 顺序不定；保序去重用 `list(dict.fromkeys(a))` |
| 字典 `d[]` vs `get` | 键不存在时 `d[k]` 报 `KeyError` | 不确定是否存在用 `d.get(k, 默认值)` |
| `in` 判断字典 | `x in d` 以为是判断值 | 是判断**键**；判断值用 `x in d.values()` |
| 列表不能做键/集合元素 | `d[[1, 2]] = 1` 报错 | 键必须可哈希（数字、字符串、元组） |
| 列表作默认参数 | `def f(lst=[])` 多次调用共享同一列表 | 默认值写 `None`，函数内再创建列表 |
| 集合空集 | `s = {}` 以为是空集合 | `{}` 是空**字典**；空集合写 `set()` |
| `+` 与 `+=` | `a += b` 以为总是新建列表 | `+=` 对列表是**原地扩展**，会共享引用时影响其他变量 |
| 字典遍历时增删 | `for k in d: del d[k]` 报错 | 遍历 `list(d.keys())` 的副本再删 |
| `sorted` 字典值 | `sorted(d)` 以为是按值 | 默认按键；按值排序写 `sorted(d, key=lambda k: d[k])` |
| `sort` 多关键字 | 多次 `sort` 以为次关键字被覆盖 | 最后一次 sort 是主关键字，前一次是次关键字（稳定排序）；或 `key=lambda` 返回元组 |
| 中文排序 | 以为按拼音 | `sorted` 按 Unicode 码点排序；题目样例怎么排就怎么排 |

## 4. 控制结构

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| `while` 边界 | `while s < target` 导致 `s == target` 时提前停止 | 按题意用 `<=`；画表跟踪每次循环后的值 |
| `break` vs `continue` | 以为 `continue` 结束整个循环 | `break` 跳出整个循环；`continue` 只跳过本次进入下一次 |
| `for...else` | 不知道 `else` 何时执行 | 循环**正常结束**（没被 `break`）时执行，常配合 `break` 判断“没找到” |
| 条件表达式 | 把 C 语言 `?:` 或 `if...else` 语句当三元表达式 | `a if 条件 else b` |
| `and`/`or` 优先级 | `3>1 and 2>4 or 5>4` 从左到右算 | `and` 高于 `or`；有疑问加括号 |
| 整数除法取位 | `// 10` 的去位次数 | 1250→125→12→1→0 共 4 次（循环 4 次） |
| 累加器初始化 | 求和初值写成 1、求积写成 0 | 求和 `s = 0`，求积 `p = 1`，计数 `c = 0` |
| `print` 输出空格 | 以为 `print(*a)` 有逗号 | `print(*a)` 用**空格**分隔；`print(a)` 输出列表带方括号和逗号 |
| 循环变量泄漏 | Python 中循环变量在循环结束后仍存在 | 无需刻意处理，但别误以为循环内赋值是局部的 |
| 字符串拼接效率 | 循环里 `s += x` 大量拼接 | 先收集到列表再 `''.join(lst)` |

## 5. 函数、作用域与递归

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| 默认参数位置 | `def f(a=1, b)` 报语法错误 | 必选参数在前：`def f(a, b=1)` |
| 修改全局变量 | 函数内直接 `x = 2` 以为改了全局 | 加 `global x`；否则只是新建局部变量并隐藏全局 |
| 未声明先赋值 | 函数内先 `print(x)` 后 `x = 1` | 报 `UnboundLocalError`：有赋值就视为局部变量 |
| 可变实参被修改 | 函数内 `lst.append()` 影响外部 | 不想修改外部就传副本 `f(lst.copy())` |
| `*args` / `**kwargs` | 以为 `args` 是列表 / `kwargs` 是列表 | `args` 是**元组**，`kwargs` 是**字典**；顺序 `*args` 在 `**kwargs` 前 |
| 解包传参 | `product(nums[:2])` 把列表当一个参数 | `product(*nums[:2])` 解包成多个位置参数 |
| `lambda` 写语句 | `lambda x: y = x + 1` 报错 | `lambda` 只能写表达式，不能有赋值/`return`/多行 |
| lambda 与 `key` | `sorted(a, key=f(x))` 提前调用 | 传函数对象 `key=lambda x: ...` 或 `key=f` |
| 递归无基例 / 基例错 | 无限递归 | 先写终止条件，再写递推；确认 `n` 能减小到基例 |
| `return` 与 `print` | 函数只 `print` 不 `return`，外面拿结果为 `None` | 需要返回值就 `return`；`return a, b` 返回元组 |
| 生成器函数被当普通函数 | `squares(3)` 以为得列表 | 得生成器对象；要结果用 `list(squares(3))` 或 `sum(...)` |

## 6. 常用库与字符串

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| `math.ceil` 负数 | `ceil(-4.1)` 以为 `-5` | `-4`（向正无穷方向取整）；`floor(-4.1)` 才是 `-5` |
| `math.ceil` 类型 | 以为返回 float | 返回 `int`；`fabs/sqrt/pow` 返回 float |
| `random` 区间 | `randrange(1, 5)` 以为能取 5 | 半开区间取不到 5；`randint(1, 5)` 可以 |
| `shuffle` 返回值 | `a = random.shuffle(a)` 得 `None` | **原地**打乱，直接 `random.shuffle(a)` |
| `seed` 位置 | 在循环里每次 `seed`，结果全一样 | 循环开始前 `seed` 一次 |
| `os.path.dirname` / `basename` | 记反 | `dirname` 去文件留目录，`basename` 去目录留文件 |
| `os.mkdir` 多级 | `os.mkdir('a/b')` 父目录不存在报错 | 多级目录用 `os.makedirs` |
| 浅拷贝嵌套 | 改嵌套对象影响原数据 | `copy.deepcopy` |
| `str.find` vs `index` | 找不到时都以为报错或都得 -1 | `find` 返回 `-1`；`index` 抛 `ValueError` |
| `join` 元素类型 | `' '.join([1, 2])` 报错 | `' '.join(map(str, [1, 2]))` |
| `split()` 与 `split(' ')` | 以为一样 | 不传参按任意空白切并丢弃空串；`split(' ')` 保留空串 |
| `strip` 参数 | 以为 `strip('ab')` 去掉子串 `'ab'` | 去掉两端**出现在字符集** `'a'` 或 `'b'` 的字符 |
| `capitalize` vs `title` | 以为都只改首字母 | `capitalize` 只大写整串首字母并小写其余；`title` 每个单词首字母大写 |
| 字符串 `%` 格式化 | `'%'.2f` 之类写法 | 格式符是 `%8.2f`、`%-8s`、`%05d`；百分号字面量写 `%%` |
| `format` 百分比 | `'{:.2%}'.format(12.34)` 以为 `'12.34%'` | 自动乘 100：得 `'1234.00%'`，应传 `0.1234` |
| f-string 引号 | `f"{d["key"]}"` 旧版本报错 | 外层单引号内层双引号：`f'{d["key"]}'` |

## 7. 文件操作

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| `w` 模式清空 | 想追加却用 `'w'`，原内容丢失 | 追加用 `'a'`；修改原内容用 `'r+'` |
| `r` 模式新建 | `open('new.txt')` 以为会创建 | `'r'` 文件不存在报 `FileNotFoundError` |
| `a` 模式读 | `open(f, 'a').read()` 报错 | `'a'` 只写；要读用 `'a+'` 并先 `seek(0)` |
| `r+` 写入位置 | 以为写到末尾 | 指针在开头，写会覆盖原内容；追加要 `seek(0, 2)`（二进制） |
| `readline` 换行 | 输出多空行 | 每行末尾有 `\n`，用 `line.strip()` 或 `rstrip('\n')` |
| `writelines` 想当然 | 以为每个元素自动换行 | 不会自动加 `\n`，自己给每个字符串加，或用 `'\n'.join()` |
| `write` 非字符串 | `f.write(123)` 报错 | `f.write(str(123))` |
| 音频/图片用文本模式 | `open('a.png')` 乱码或报错 | 二进制模式 `'rb'` / `'wb'` |
| 二进制指定 encoding | `open('a.bin', 'rb', encoding='utf-8')` 报错 | 二进制模式不能传 `encoding` |
| 文本模式 `seek(-1, 2)` | 报 `UnsupportedOperation` | 文本模式只用 `seek(0)` / `seek(0, 2)`；相对/末尾偏移用二进制模式 |
| pickle 用文本模式 | `open('a.pkl', 'w')` 报错 | `pickle.dump/load` 必须配 `'wb'` / `'rb'` |
| 忘记关闭文件 | 数据未落盘 | 用 `with open(...) as f:` 自动关闭 |

## 8. NumPy

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| `arange` vs `linspace` | 以为都含终点 | `arange` 不含终点、步长定个数；`linspace` 含终点、个数由第三参数定 |
| `axis` 方向 | 以为 `axis=0` 是每行求和 | `axis=0` 每列一个结果（长度=列数）；`axis=1` 每行一个结果 |
| `size`/`shape`/`ndim` | 混淆 | `size` 元素总数；`shape` 元组；`ndim` 维数 |
| `np.random.randint` 上界 | 以为包含 high | 是 `[low, high)` 不含 high |
| `np.random.shuffle` | 写成 `np.shuffle(x)` | 正确是 `np.random.shuffle(x)`，原地打乱返回 `None`；`permutation` 返回新数组 |
| `randint` 与 `randrange` | 弄混 | `randint(a, b)` 闭区间，`randrange(a, b)` 半开区间 |
| 切片是视图 | 修改切片以为原数组不变 | 切片是视图会联动；要副本用 `.copy()` |
| 布尔索引形状 | 以为返回原形状 | 返回满足条件的元素组成的**一维数组** |
| `*` 与 `dot` | 矩阵用 `*` 以为矩阵乘法 | ndarray 的 `*` 是逐元素乘；矩阵乘法用 `np.dot` / `@` / `np.mat(a) * np.mat(b)` |
| `argmax` 含义 | 以为是最大值 | 是最大值所在**下标**；不写 axis 时是拉平后的下标 |
| `nan` 比较 | `np.nan == np.nan` 以为 `True` | 是 `False`，用 `np.isnan` |
| 数组除 0 | 以为报 `ZeroDivisionError` | NumPy 数组除 0 得 `inf`/`-inf`/`nan`，不报错（有警告） |
| `save`/`load` 后缀 | `np.load('a')` 报找不到 | `save('a', arr)` 自动生成 `a.npy`；`load` 要写全 `'a.npy'` |
| `savez` 访问方式 | `d[0]` 取第一个数组 | 未命名键是 `'arr_0'`、`'arr_1'`…；命名键直接 `d['key']` |
| `loadtxt` 读整数 | 默认读出 float | 指定 `dtype=int` 或 `dtype=np.int32` |
| `savetxt` 的 header | 以为 `header='A,B'` 不加 `#` | `comments='#'` 默认会在 header 前加 `#`；不需要就写 `comments=''` |
| `tolist` 与 `list` | `list(arr2)` 以为得嵌套列表 | `list(arr2)` 得到“每行一个 ndarray”；嵌套列表用 `arr2.tolist()` |
| 一维转矩阵 | `np.mat([1,2,3]).tolist()` 以为得原列表 | 得 `[[1, 2, 3]]`（多了一层） |

## 9. Matplotlib

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| 直方图函数名 | 写成 `hint` | 是 `hist` |
| `subplot(r, c, k)` | 忘记编号从 1 开始、最大 `r*c` | `subplot(2, 2, 1)` 是 2×2 的第 1 个子图（从左上角行优先） |
| 中文方框 | 没配字体 | `plt.rcParams['font.sans-serif'] = ['SimHei']` |
| 负号异常 | 没配 unicode_minus | `plt.rcParams['axes.unicode_minus'] = False` |
| `bar` 与 `barh` | 记反方向 | `bar(x, height)` 竖放；`barh(y, width)` 横放 |
| `bar` 的 `tick_label` | 忘了给类别标签或没用 `xticks` | 可在 `bar` 里传 `tick_label=x`，或用 `plt.xticks` |
| `hist` 的 `density` | `density=1` 以为是频数 | `0`/`False` 才是频数，`1`/`True` 是概率密度 |
| `pie` 的 `autopct` | 写 `'%1.1f%'` 报格式错误 | 写 `'%1.1f%%'`，字面百分号要 `%%` |
| `scatter` 点型 | 一次 scatter 传不同 marker 列表 | 分类别多次调用 `scatter` |
| `savefig` 空白 | 在 `show()` 之后再 `savefig` | 先 `savefig` 再 `show` |
| `plot` 的 `fmt` | 把颜色/点型/线型顺序写乱 | 顺序是颜色+点型+线型，如 `'bo-'`、`'r--'`；不确定就用关键字参数 |
| `legend` 标签顺序 | 与画图顺序不对应 | 标签按画图顺序写，或用 `label=` + `legend()` |

## 10. Pandas

| 易错点 | 错误 / 误解 | 正确做法 |
|---|---|---|
| `loc` 与 `iloc` | 记混标签与位置 | `loc` 标签（切片闭区间、可条件）；`iloc` 位置（前闭后开） |
| `df['A']` 与 `df[['A']]` | 混用 | 单层得 Series，双层得 DataFrame |
| `loc` 区间端点 | 以为和 `iloc` 一样不含右端 | `loc[2:6]` **含**标签 6；`iloc[2:6]` 不含位置 6 |
| `iloc` 传条件 | `df.iloc[df['A'] > 1]` 报错 | 条件筛选只能用 `loc` 或 `df[df['A'] > 1]` |
| `to_csv` 多一列 | 忘了默认写索引 | 需要原样导出写 `index=False` |
| `read_csv` 中文乱码 | 默认 utf-8 读 gbk 文件 | 指定 `encoding='gbk'` |
| `read_excel` 函数名 | 写成 `readExcel` | `pd.read_excel`（与 `read_csv`、`read_sql` 命名一致） |
| Excel 参数 | 给 `to_excel` 传 `sep` | 与 `to_csv` 区别：参数名 `excel_writer`、**没有 `sep`**、多了 `sheetname` |
| `sheetname` 索引 | 以为从 1 开始 | 工作表索引从 0 开始，也可传工作表名字符串 |
| DataFrame 创建 | 以为必须指定 `index` | `index`、`columns` 都可省略，默认 `0~n-1` |
| `sort_values` 改原表 | 以为返回结果就是原表被改 | 默认返回新表；要改原表加 `inplace=True` 或重新赋值 |
| `sort_values` 漏 `by` | `df.sort_values('score')` 位置参数在旧版本报错 | 写 `by='score'` 最稳 |
| 文件读取库 | NumPy 直接读 Excel | NumPy 需借助 `xlrd`/`openpyxl`；Pandas 用 `read_excel` |
