---
title: 常用标准库与第三方库
desc: import 用法 · math · random · os / os.path · copy 浅深拷贝 · time · jieba / xlrd
order: 1
tags: [核心, 常用库]
---

::: tip 考点
课件第 6 章围绕四类库展开：**math（数学）、random（随机数）、os（文件与目录）、copy（浅/深拷贝）**，再加上 **time** 与 **jieba / xlrd** 等第三方库。
选择题最爱考：`math.ceil/floor/fmod`、`random.seed` 后结果可复现、`os.path` 函数含义、浅拷贝与深拷贝的区别。
:::

## 1. 导入模块的几种方式

```python
import math                 # 使用 math.sqrt(9)
import math as m            # 使用 m.sqrt(9)
from math import sqrt, pi   # 直接使用 sqrt(9)、pi
from math import *          # 导入全部公开名字（不推荐，容易重名）
```

- 模块就是一个 `.py` 文件；包是带 `__init__.py` 的目录。
- 自己写模块时，`if __name__ == '__main__':` 里的代码只在**直接运行该文件**时执行，被 `import` 时不执行。
- 第三方库需要先安装（`pip install numpy`），标准库（`math`、`random`、`os`、`copy`、`time`、`sys` 等）可直接导入。

## 2. math 数学库

| 函数 | 含义 | 示例 | 结果 |
|---|---|---|---|
| `ceil(x)` | 向上取整（**向正无穷**） | `math.ceil(4.1)` / `math.ceil(-4.1)` | `5` / `-4` |
| `floor(x)` | 向下取整 | `math.floor(4.9)` / `math.floor(-4.1)` | `4` / `-5` |
| `fabs(x)` | 绝对值（返回 float） | `math.fabs(-3)` | `3.0` |
| `fmod(x, y)` | 浮点取余（符号跟 `x`） | `math.fmod(-7, 3)` | `-1.0` |
| `fsum(iter)` | 高精度求和 | `math.fsum([0.1] * 10)` | `1.0` |
| `factorial(n)` | 阶乘 | `math.factorial(5)` | `120` |
| `gcd(a, b)` | 最大公约数 | `math.gcd(12, 18)` | `6` |
| `isqrt(n)` | 整数平方根（向下取整） | `math.isqrt(10)` | `3` |
| `isfinite(x)` / `isinf(x)` / `isnan(x)` | 是否有限 / 无穷 / NaN | `math.isfinite(1.5)` | `True` |
| `pow(x, y)` | 幂（返回 float） | `math.pow(2, 3)` | `8.0` |
| `sqrt(x)` | 平方根 | `math.sqrt(16)` | `4.0` |
| `exp(x)` / `log(x[, base])` | 指数 / 对数 | `math.log(8, 2)` | `3.0` |
| `degrees(x)` / `radians(x)` | 弧度→角度 / 角度→弧度 | `math.degrees(math.pi)` | `180.0` |
| `hypot(x, y)` | 斜边 `sqrt(x*x+y*y)` | `math.hypot(3, 4)` | `5.0` |
| `sin/cos/tan/asin/acos/atan` | 三角函数（**弧度**） | `math.sin(math.pi / 2)` | `1.0` |
| `math.pi` / `math.e` | 常数 π、e | — | `3.14159...` / `2.71828...` |

::: exam 往年题 2-24
```python
import math
print(math.ceil(4.1))
```
A. 4　B. 5　C. 4.1　D. 4.0　**答案：B**
`ceil` 向上取整，返回大于等于 4.1 的最小整数 5（类型是 `int`）。
:::

::: warning 易错
- `ceil` / `floor` 返回的是 `int`，`fabs` / `sqrt` / `pow` 返回的是 `float`。
- `math.ceil(-4.1)` 是 `-4` 不是 `-5`：向上取整是向数轴**右边**取。
- 负数的 `math.sqrt(-1)` 会抛 `ValueError`；`log(0)` 同样报错。
:::

## 3. random 随机库

| 函数 | 作用 | 取值范围 / 说明 |
|---|---|---|
| `seed(a)` | 设置随机种子 | 种子相同 → 后续随机序列相同（可复现） |
| `random()` | `[0.0, 1.0)` 内的小数 | 不含 1 |
| `randint(a, b)` | `[a, b]` 内的整数 | **两端都包含** |
| `randrange(start, stop[, step])` | `[start, stop)` 内按步长取整数 | 与 `range` 一样**不含 stop** |
| `uniform(a, b)` | `[a, b]` 内的小数 | — |
| `choice(seq)` | 从序列中随机选**一个** | 序列非空 |
| `sample(seq, k)` | 随机选 `k` 个不重复元素（返回新列表） | 不改变原序列 |
| `shuffle(lst)` | 将列表**原地**打乱 | 返回 `None`，原列表改变 |
| `getrandbits(k)` | 随机 `k` 位二进制整数 | `0 ~ 2^k - 1` |

::: key 必背：seed 的作用
`random.seed(x)` 让随机数变成“伪随机”：**只要种子相同、调用顺序相同，每次运行结果就完全一样**。考试里常给出 `seed` 让你手算第一两个结果；编程题里则用它保证评测输出唯一。
:::

```python
import random
random.seed(1)
print(random.random())      # 0.13436424411240122
random.seed(2)
print(random.getrandbits(4))  # 15
random.seed(1)
a = [1, 2, 3, 4, 5]
random.shuffle(a)
print(a)                    # [3, 4, 5, 1, 2]
```

::: pta PTA 练习4 7-5 生日悖论（jmu-python）
**题意**：输入随机种子 `seed` 和实验次数 `n`。每次随机生成 23 个 `1~365` 的生日，如果存在重复（`len(set(birthdays)) < 23`）记为一次“成功”，输出重复概率 `rate=xx.xx`（两位小数）。
样例输入 `3 1000`，输出 `rate=0.54`。
```python
import random
seed, n = map(int, input().split())
random.seed(seed)
dup = 0
for _ in range(n):
    birthdays = [random.randint(1, 365) for _ in range(23)]
    if len(set(birthdays)) < 23:
        dup += 1
print(f"rate={dup / n:.2f}")
```
**坑点**：`random.seed(seed)` 要在循环**开始前**调用一次；判断是否重复用 `len(set(...)) < 23`；输出格式 `rate=` 不能多空格。
:::

## 4. os 与 os.path

### 4.1 目录与文件操作（os）

| 函数 | 作用 |
|---|---|
| `os.getcwd()` | 获取当前工作目录 |
| `os.listdir(path='.')` | 返回指定目录下所有文件/子目录名列表 |
| `os.mkdir(path)` | 创建**单级**目录（父目录不存在会报错） |
| `os.makedirs(path)` | 递归创建**多级**目录 |
| `os.remove(path)` | 删除文件 |
| `os.rename(src, dst)` | 重命名文件/目录 |
| `os.rmdir(path)` | 删除空目录 |
| `os.chdir(path)` | 切换工作目录 |
| `os.environ` | 环境变量字典 |

### 4.2 路径操作（os.path）

| 函数 | 作用 | 示例 |
|---|---|---|
| `os.path.abspath(p)` | 返回绝对路径 | `abspath('a.txt')` → `d:\...\a.txt` |
| `os.path.normpath(p)` | 规范化路径（处理 `..`、`/`） | `normpath('a/../b')` → `'b'` |
| `os.path.relpath(p[, start])` | 相对路径 | — |
| `os.path.dirname(p)` | 返回目录部分（不含文件名） | `dirname('d:/data/a.txt')` → `'d:/data'` |
| `os.path.basename(p)` | 返回文件名部分 | `basename('d:/data/a.txt')` → `'a.txt'` |
| `os.path.join(a, b, ...)` | 拼接路径（自动用系统分隔符） | `join('d:/data', 'a.txt')` |
| `os.path.split(p)` | 拆成 `(目录, 文件名)` 元组 | — |
| `os.path.splitext(p)` | 拆成 `(名, 扩展名)` | `splitext('a.txt')` → `('a', '.txt')` |
| `os.path.exists(p)` | 路径是否存在 | 返回 `True/False` |
| `os.path.isfile(p)` | 是否为**文件** | — |
| `os.path.isdir(p)` | 是否为**目录** | — |
| `os.path.getsize(p)` | 文件大小（字节） | — |

::: warning 易错
- `dirname` 是“**去文件留目录**”，`basename` 是“**去目录留文件**”，别记反。
- `os.mkdir('a/b')` 在 `a` 不存在时报 `FileNotFoundError`，要用 `os.makedirs`。
- `os.path.join('a', '/b')` 因为 `/b` 是绝对路径会直接返回 `'/b'`。
:::

## 5. copy 浅拷贝与深拷贝

| 方式 | 代码 | 效果 |
|---|---|---|
| 直接赋值 | `b = a` | **不拷贝**，`a`、`b` 指向同一个对象 |
| 浅拷贝 | `b = a.copy()` / `b = a[:] ` / `copy.copy(a)` | 只复制外层；内层嵌套对象仍然**共享** |
| 深拷贝 | `b = copy.deepcopy(a)` | 递归复制所有层级，`a`、`b` **完全独立** |

```python
import copy
a = [1, 2, [3, 4]]
b = a.copy()              # 浅拷贝
b[0] = 100                # 外层元素：互不影响
b[2].append(5)            # 内层列表共享：a 会变
print(a)                  # [1, 2, [3, 4, 5]]
print(b)                  # [100, 2, [3, 4, 5]]

c = copy.deepcopy(a)      # 深拷贝
c[2].append(6)
print(a[2])               # [3, 4, 5]  不受影响
```

::: tip 一句话区分
浅拷贝只“复制一层皮”，里面嵌套的列表/字典还是同一个；深拷贝“连皮带瓤全复制”，改哪个都互不影响。
:::

## 6. time 时间库

| 函数 | 作用 |
|---|---|
| `time.time()` | 当前时间戳（秒，float） |
| `time.localtime([secs])` | 时间戳转本地 `struct_time`（默认当前时间） |
| `time.gmtime([secs])` | 转 UTC 的 `struct_time` |
| `time.strftime(format, t)` | 格式化时间，返回字符串 |
| `time.strptime(str, format)` | 解析字符串为 `struct_time` |
| `time.mktime(t)` | `struct_time` 转时间戳 |
| `time.sleep(secs)` | 程序暂停指定秒数 |
| `time.perf_counter()` / `time.process_time()` | 计时用高精度时钟 |

`localtime()` 返回的结构体常用字段：`tm_year`、`tm_mon`（1~12）、`tm_mday`、`tm_hour`、`tm_min`、`tm_sec`、`tm_wday`（0 表示周一）、`tm_yday`、`tm_isdst`。

| 格式符 | 含义 | 格式符 | 含义 |
|---|---|---|---|
| `%Y` | 四位年份 | `%m` | 两位月份 |
| `%d` | 两位日期 | `%H` / `%M` / `%S` | 时 / 分 / 秒（24 小时制） |
| `%A` / `%a` | 星期全称 / 缩写 | `%B` / `%b` | 月份全称 / 缩写 |
| `%j` | 一年中的第几天 | `%%` | 百分号 |

```python
import time
t = time.localtime()
print(time.strftime('%Y-%m-%d %H:%M:%S', t))
print(time.strftime('%Y-%m-%d', time.localtime(0)))  # 1970-01-01
```

## 7. 第三方库：jieba 与 xlrd

### 7.1 jieba 中文分词

```python
import jieba
s = '我爱北京天安门'
print(jieba.lcut(s))            # ['我', '爱', '北京', '天安门'] 返回列表
for w in jieba.cut(s):          # 生成器，适合大文本
    pass
jieba.add_word('天安门')         # 向词典添加新词
```

- `jieba.lcut(s)` 返回**列表**；`jieba.cut(s)` 返回**生成器**。
- `jieba.lcut(s, cut_all=True)` 全模式；`cut_for_search` 搜索引擎模式。

### 7.2 读写 Excel 的库

- **xlrd**（读 `.xls`）：`wb = xlrd.open_workbook('a.xls')`；`sheet = wb.sheet_by_index(0)`；`sheet.nrows` / `sheet.ncols`；`sheet.cell_value(r, c)`。
- **openpyxl**（读写 `.xlsx`）：`wb = load_workbook('a.xlsx')`；`ws = wb.active`；`ws['A1'].value`；`ws.append([...])`；`wb.save(...)`。
- **pandas** 的 `read_excel` 底层依赖这两个库，所以考试/实验里读 Excel 前要先确保已安装。

## 8. 自测

::: details 1. `math.fmod(-7, 3)` 与 `-7 % 3` 分别是？
`math.fmod(-7, 3)` 结果是 `-1.0`（余数符号跟**被除数**）；Python 的 `-7 % 3` 结果是 `2`（余数符号跟**除数**）。别混。
:::

::: details 2. `random.randint(1, 5)` 能取到 5 吗？`random.randrange(1, 5)` 呢？
`randint(1, 5)` **能**取到 5（闭区间）；`randrange(1, 5)` **不能**取到 5（半开区间 `[1, 5)`）。
:::

::: details 3. `os.path.basename('/home/user/test.py')` 与 `os.path.dirname` 的结果？
`basename` → `'test.py'`；`dirname` → `'/home/user'`。
:::

::: details 4. 浅拷贝和深拷贝各适用于什么场景？
只含不可变元素或只需要一层副本时用切片/`copy()`；嵌套列表、字典需要互不影响时必须 `copy.deepcopy()`。
:::
