---
title: 考前 30 分钟一页纸
desc: 进考场前最后过一遍：必背函数、易混对比、输出模板、答题检查清单
order: 3
tags: [速查, 考前]
---

::: tip 进考场前只看这一页
把最值钱、最容易忘的内容压缩在一页里：**格式模板、易混对比、编程题骨架、检查清单**。看到会的直接跳过，只盯不熟的。
:::

## 1. 必背对比（选择题一眼秒）

| 对比 | 结论 |
|---|---|
| `[1, 2] * 3` | `[1, 2, 1, 2, 1, 2]`（重复拼接，不是数值乘） |
| `'Python'[:]` / `[0:-1]` / `[-1:0]` / `[:5]` | 整串 / `Pytho` / `''` / `Pytho` |
| `s[::-1]` | 反转字符串 |
| `x *= 3 + 5 ** 2`（`x=1`） | `1 * (3 + 25) = 28` |
| `3>1 and 2>4 or 5>4` | `True`（`and` 优先于 `or`） |
| `range(10, 0)` | **空序列**；`range(10, 0, -1)` 是 10~1 |
| `[i*i for i in range(3, 6)]` | `[9, 16, 25]` |
| `a = a.sort()` | `a` 变成 `None`；`sorted(a)` 返回新列表 |
| 字符串 / 元组可不可变 | 都**不可变**；`s[0]='x'`、`t[1]=5` 都报错 |
| 字典 `d` 默认 `sorted(d)` | 按**键**升序；降序 `sorted(d, reverse=True)` |
| `S1 ^ S2` | 对称差集（只属于其中一个） |
| 列表推导式 vs 生成器 | `[]` 列表可重复遍历；`()` 生成器只能遍历一次 |
| `*args` / `**kwargs` | 元组 / 字典 |
| `def calc(x, y=2); calc(3)` | `3 * 2 = 6` |
| `global x` | 函数内修改全局变量必须声明；否则新建局部变量 |
| `math.ceil(4.1)` / `ceil(-4.1)` | `5` / `-4`（返回 int，向上取整） |
| `math.floor(4.9)` / `floor(-4.1)` | `4` / `-5` |
| `math.fmod(-7, 3)` / `-7 % 3` | `-1.0` / `2` |
| `random.randint(1, 5)` / `randrange(1, 5)` | 能取 5 / 不能取 5 |
| `random.shuffle(a)` / `np.random.permutation(a)` | 原地打乱无返回 / 返回新数组不改原 |
| `random.seed(x)` | 种子相同 → 随机序列相同 |
| `os.path.dirname` / `basename` | 去文件留目录 / 去目录留文件 |
| 浅拷贝 `a.copy()` / `copy.deepcopy(a)` | 内层共享 / 完全独立 |
| `find` / `index` | 找不到返回 `-1` / 抛 `ValueError` |
| `capitalize` / `title` | 整串首字母大写 / 每个单词首字母大写 |
| `'  a b  '.split()` / `.split(' ')` | `['a', 'b']` / 含多个空串 |
| `'%d' % 3.9` / `'%.2f' % 3.14159` | `'3'`（截断）/ `'3.14'`（四舍五入到格式位） |
| `'{:.2%}'.format(0.1234)` | `'12.34%'` |
| `open` 模式 `rb` / `w` / `a` / `r+` / `w+` | 二进制只读 / 只写清空 / 追加 / 读写不清空 / 读写清空 |
| `read()` / `readline()` / `readlines()` | 全部 str / 一行 str / 全部 list（都能读） |
| `writelines(L)` | 不自动加换行 |
| `f.seek(offset, whence)` | whence 0 开头 / 1 当前 / 2 末尾（文本模式基本只用 0） |
| `np.arange(0,1,0.25)` / `np.linspace(0,1,5)` | `[0, .25, .5, .75]` / `[0, .25, .5, .75, 1]` |
| `a.ndim` / `shape` / `size` / `dtype` | 维数 / 形状元组 / 元素总数 / 类型 |
| `a * 2` / `a * a` / `np.dot(a, a)` | 标量广播 / 逐元素 / 矩阵乘 |
| `arr.sum(axis=0)` / `axis=1` | 每列之和（长度=列数）/ 每行之和（长度=行数） |
| `argmax()` | 最大值**下标** |
| `np.random.randint(low, high, size)` | 整数，`[low, high)` 不含 high |
| `np.save` / `np.load` | `save` 自动补 `.npy`；`load` 要写完整后缀 |
| `np.savez(f, a, k=b)` | 键 `a` 是 `'arr_0'`，`b` 是 `'k'` |
| `np.loadtxt` 默认 dtype | `float`；读整数写 `dtype=int` |
| `np.savetxt(..., header='A,B', delimiter=',')` | header 前默认加 `#`，不想加写 `comments=''` |
| `subplot(2, 2, 1)` | 2 行 2 列布局的第 1 个子图（编号从 1、行优先） |
| `hist` 返回值 | `(n, bins, patches)` |
| `hist(density=0/1)` | 频数 / 概率密度 |
| `bar(x, height, width=0.8)` / `barh(y, width, height=0.8)` | 竖放 / 横放 |
| 中文显示两行 | `plt.rcParams['font.sans-serif'] = ['SimHei']`；`plt.rcParams['axes.unicode_minus'] = False` |
| `autopct='%1.1f%%'` | 饼图百分比，两个 `%` |
| `loc` / `iloc` | 标签（切片闭区间、可条件）/ 位置（前闭后开） |
| `df['A']` / `df[['A']]` | Series / DataFrame（单列多行 `df['A'][m:n]` 前闭后开） |
| `read_excel` / `read_csv` | `sheetname=0/名称` / `sep=','`、`encoding='gbk'` |
| `to_csv` / `to_excel` 默认写索引 | `index` 默认 `True`；`to_excel` 参数 `excel_writer`、无 `sep`、有 `sheetname` |
| DataFrame 创建 | 二维列表、字典、多个 Series 都行；`index` 不是必填 |
| `sort_values(by=, ascending=)` | 返回新表；降序 `ascending=False` |

## 2. 输出模板（编程题直接套）

```python
# 读一行两个整数
a, b = map(int, input().split())
# 读一行多个整数成列表
nums = list(map(int, input().split()))
# 读 n 行
lines = [input().strip() for _ in range(n)]
# 读一行浮点数
x = float(input())
# 读到空行/EOF 结束（多行不定长）
import sys
data = sys.stdin.read().split()

# 固定小数位
print(f"{x:.2f}")
# 千分位 / 百分比
print(f"{x:,}", f"{p:.1%}")
# 空格分隔输出
print(*lst)
# 空格分隔 + 固定小数位
print(' '.join(f"{v:.1f}" for v in lst))
# 按字典次数降序输出 key:count
for k, v in sorted(cnt.items(), key=lambda kv: -kv[1]):
    print(f"{k}:{v}")
# 按 (-分数, 姓名) 排序
for name, score in sorted(d.items(), key=lambda kv: (-kv[1], kv[0])):
    print(f"{name}:{score}")
```

## 3. 编程题书写骨架

```python
# 1. 读输入（注意类型转换、split、多行）
# 2. 初始化（求和 s=0、求积 p=1、计数 c=0、结果列表 res=[]）
# 3. 循环 / 条件（注意边界：range 含不含终点、while 是 < 还是 <=）
# 4. 输出（先复制样例输出，逐字符核对空格/冒号/逗号/小数位）
```

- **分段计费**：`if h <= 1: ... elif h <= 3: ... else: ...`，每段只算“超出部分”。
- **素数 / 亲和数 / 水仙花数**：`while i * i <= x:` 枚举因子；`math.isqrt` 求上界。
- **递推**：三个变量滚动 `a, b, c = b, c, a + b + c`，初值单独处理。
- **排序**：`sorted(items, key=lambda x: (-x[1], x[0]))`。
- **统计**：`cnt[x] = cnt.get(x, 0) + 1` 或 `Counter(...)`。
- **多分支输出**：`print('YES' if cond else 'NO')`。
- **递归生成器**：`if isinstance(x, (list, tuple)): for i in x: yield from nums(i)`。

## 4. 三大模块代码模板

```python
# 文件：统计非空行与字符
with open('a.txt', encoding='utf-8') as f:
    lines = [line.strip() for line in f if line.strip()]

# NumPy：创建、变形、统计、按列求和
import numpy as np
a = np.arange(1, 21).reshape(4, 5)
a.sum(axis=0)          # 每列之和 -> 5 个数
a[a > 10]              # 布尔索引 -> 一维数组
np.insert(a, 1, [0]*5, axis=0)   # 第 1 行前插一行

# Matplotlib：中文 + 画图 + 保存
import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei']
plt.rcParams['axes.unicode_minus'] = False
plt.figure(figsize=(8, 4), dpi=80)
plt.plot(x, y, 'bo-', label='数据')
plt.title('标题'); plt.xlabel('x'); plt.ylabel('y'); plt.legend()
plt.savefig('out.png', dpi=80)
plt.show()

# Pandas：读 CSV → 筛选 → 排序 → 导出
import pandas as pd
df = pd.read_csv('data.csv', encoding='gbk')
sub = df.loc[df['score'] >= 60, ['name', 'score']]
sub = sub.sort_values(by='score', ascending=False)
sub.to_csv('pass.csv', index=False, encoding='utf-8-sig')
```

## 5. 考场检查清单（交卷前 5 分钟）

- [ ] 选择题：看代码写输出的题，在草稿纸写出变量每一轮的值再选；`axis`、`loc/iloc`、`range` 方向重点核对。
- [ ] 输入：`int` / `float` 转换有没有漏；一行多个数是否用了 `split()`；多行不定长是否用循环 / `sys.stdin`。
- [ ] 循环边界：`range` 右端 +1；`while` 条件 `<` 还是 `<=`；倒序步长 `-1`。
- [ ] 输出格式：空格、中文冒号/逗号/句号、末尾有没有多余空行、小数位是否用 `:.2f`。
- [ ] 排序：升序/降序、相同值时的次序、关键字元组顺序。
- [ ] 写完每题先跑样例（心里或草稿），再提交。
- [ ] 文件名/类名/函数名要求（如有）不要写错；不要输出多余提示语。

::: answer 最后一句
遇到不会的题先跳过，把会做的分拿满；编程题没有思路时，先写出**读入 + 输出样例**，再补中间逻辑，能拿部分分。
:::
