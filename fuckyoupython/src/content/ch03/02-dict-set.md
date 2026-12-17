---
title: 字典与集合
desc: 键值对 · get / items / sorted · 字典推导式 · 集合去重与交并差 · 可哈希
order: 2
tags: [核心, 单选, 编程常用]
---

::: tip 考点
**往年题 2-15（字典按键降序）、2-16（集合对称差）**；PTA 练习 4、5、7 几乎每题都涉及字典计数或集合运算。
编程题里的“词频统计、成绩合并、省份异同、去重保序”全部靠这两节。
:::

## 1. 字典（dict）基础

字典是**键值对 `键: 值`** 的集合，键必须**唯一**且**可哈希（不可变）**：数字、字符串、元组可作键；列表、字典、集合不能作键。

```python
D = {'name': '张三', 'sex': '男', 'score': [80, 89], 'age': 19}
empty = {}                      # 空字典
D2 = dict(a=1, b=2)             # {'a': 1, 'b': 2}
D3 = dict([('a', 1), ('b', 2)]) # {'a': 1, 'b': 2}
```

::: warning `{}` 与 `set()`
`{}` 是**空字典**，不是空集合；空集合只能写 `set()`。
:::

### 1.1 访问元素：`d[k]` 与 `get()`

```python
D['name']              # '张三'，键存在
D['地址']              # ❌ KeyError: '地址'，键不存在会报错
D.get('sex')           # '男'，键存在
D.get('地址')          # None，键不存在不报错
D.get('地址', '没有这个键')   # '没有这个键'，键不存在返回默认值
D.get('age', 100)      # 19，键存在时返回真实值，默认值不生效
```

::: pta PTA 2025秋 B 练习 · get 的默认值
```python
info = {1: '小明', 2: '小黄', 3: '小兰'}
name1 = info.get(4, '小黄')    # 4 不存在 -> '小黄'
name2 = info.get(1)            # 1 存在 -> '小明'
name3 = info.get(3, '小明')    # 3 存在 -> '小兰'
print(name1, name2, name3, sep=',')   # 小黄,小明,小兰
```
**答案 C**。记住：`get` 只在键不存在时才用默认值，且**不会把默认值写入字典**。
:::

### 1.2 查看字典的键、值、键值对

| 方法 | 返回内容 | 例子（以上面的 D 为例） |
|---|---|---|
| `D.keys()` | 所有键的视图 | `list(D.keys())` → `['name', 'sex', 'score', 'age']` |
| `D.values()` | 所有值的视图 | `list(D.values())` → `['张三', '男', [80, 89], 19]` |
| `D.items()` | `(键, 值)` 元组的视图 | `list(D.items())` → `[('name','张三'), ...]` |
| `len(D)` | 键值对个数 | `4` |
| `k in D` | 判断**键**是否存在 | `'age' in D` → `True`；`19 in D` → `False` |

```python
for k in D:              # 直接遍历字典得到的是键
    print(k, D[k])

for k, v in D.items():   # 同时拿键和值
    print(k, v)
```

## 2. 字典的增、改、删

| 操作 | 说明 |
|---|---|
| `D['age'] = 20` | 键存在 → 修改值 |
| `D['address'] = '南昌'` | 键不存在 → 新增键值对 |
| `D.update({'a': 97, 'age': 21})` | 批量更新：同名键覆盖，新键添加 |
| `del D['sex']` | 删除指定键，不存在报 `KeyError` |
| `D.pop('sex')` / `D.pop('sex', '无')` | 删除并返回该键的值；可给默认值避免报错 |
| `D.popitem()` | 删除并返回最后一个键值对（Python 3.7+） |
| `D.clear()` | 清空字典 |

```python
D = {'name': '张三', 'sex': '男', 'score': [80, 89], 'age': 19}
D['age'] = 20
D['address'] = '南昌'
D.update({'a': 97, 'age': 21})   # 'age' 被覆盖为 21，同时新增 'a': 97
```

## 3. 字典的排序、统计与推导式

### 3.1 按键 / 按值排序

```python
week = {1: 'Mon', 3: 'Wen', 4: 'Thu', 2: 'Tue', 5: 'Fri'}
sorted(week)                       # [1, 2, 3, 4, 5]          按“键”升序
sorted(week.keys())                # [1, 2, 3, 4, 5]          同上
sorted(week, reverse=True)         # [5, 4, 3, 2, 1]          按键降序
sorted(week.values())              # ['Fri', 'Mon', 'Thu', 'Tue', 'Wen'] 按值升序
sorted(week.items(), reverse=True) # [(5,'Fri'), (4,'Thu'), ...]  按键值对降序
sorted(week.items(), key=lambda kv: kv[1])   # 按值排序，返回 (键, 值) 列表
```

::: exam 往年题 2-15 · 按键降序输出
```python
week = {1:'Mon', 3:'Wen', 4:'Thu', 2:'Tue', 5:'Fri'}
```
- A. `sorted(week.keys())` → `[1, 2, 3, 4, 5]`（升序）
- B. `sorted(week, reverse=True)` → `[5, 4, 3, 2, 1]` ✅
- C. `sorted(week.values())` → 值的升序
- D. `sorted(week.items(), reverse=True)` → 元组列表，不是纯键

**答案 B**。对字典直接排序遍历的是键。
:::

### 3.2 频率统计模板（词频、行业统计）

```python
words = ['交通', '金融', '计算机', '交通', '计算机', '计算机']
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
# {'交通': 2, '金融': 1, '计算机': 3}

# 按次数从高到低输出（次数相同保持插入顺序）
for k, v in sorted(counts.items(), key=lambda kv: -kv[1]):
    print(f"{k}:{v}")
```

也可以用 `collections.Counter`：

```python
from collections import Counter
cnt = Counter(words)          # Counter({'计算机': 3, '交通': 2, '金融': 1})
cnt.most_common()             # 按次数降序的 (元素, 次数) 列表
```

### 3.3 字典推导式

```python
prices = {'格力电器': 6.8, '贵州茅台': 580, '中石油': 5.8, '深高速': 4.08}
{name: p for name, p in prices.items() if p > 6}       # {'格力电器': 6.8, '贵州茅台': 580}
{k: v for k, v in prices.items() if k in ['中石油', '格力电器']}
{v: k for k, v in {1: 'a', 2: 'b'}.items()}            # {'a': 1, 'b': 2} 交换键值
```

::: pta PTA 练习3 · 交换键和值
输入 `{1:'a',2:'b',3:'c'}`，输出 `{'a': 1, 'b': 2, 'c': 3}`：
```python
d = eval(input())
print({v: k for k, v in d.items()})
```
:::

## 4. 集合（set）基础

集合是**无序、元素唯一、可变**的容器；元素必须**可哈希**（不能是列表、字典、集合）。

```python
s1 = {1, 'c', 1, (1, 2, 3), 'c'}   # {1, 'c', (1, 2, 3)}，自动去重
s2 = set([0, 1, 2, 3, 3, 1])       # {0, 1, 2, 3}
s3 = set('Python')                 # {'P', 'y', 't', 'h', 'o', 'n'}（顺序不保证）
empty = set()                      # 空集合；{} 是空字典！
```

::: pta PTA 练习4 · 哪些能作为集合元素
元组 ✅；列表 ❌、字典 ❌、集合 ❌（都不可哈希，放入集合会报 `TypeError: unhashable type`）。
但注意：**含列表的元组**（如 `([1],)`）也不可哈希。
:::

::: pta PTA 练习4 · set("apple")
```python
s = set("apple")
```
字符串被拆成单个字符并去重，元素为 `'a'`、`'p'`、`'l'`、`'e'`；输出顺序不保证，但集合内容与 `{'a', 'p', 'l', 'e'}` 相同。**答案 C**。
:::

### 4.1 集合常用方法

| 方法 | 作用 | 注意 |
|---|---|---|
| `s.add(x)` | 加入一个元素 | 已存在则忽略，不报错 |
| `s.update(iterable)` | 加入多个元素 | 可传列表、集合等 |
| `s.remove(x)` | 删除元素 x | **不存在则 `KeyError`** |
| `s.discard(x)` | 删除元素 x | **不存在则忽略，不报错** |
| `s.pop()` | 随机删除并返回一个元素 | 空集合报 `KeyError` |
| `s.clear()` | 清空 | —— |

### 4.2 集合运算：`&`、`|`、`-`、`^`

设 `A = {3, 6, 7, 8}`，`B = {2, 3, 6, 8}`：

| 运算 | 运算符 | 方法 | 含义 | 结果 |
|---|---|---|---|---|
| 交集 | `A & B` | `A.intersection(B)` | 两者都有的元素 | `{3, 6, 8}` |
| 并集 | `A \| B` | `A.union(B)` | 全部元素（去重） | `{2, 3, 6, 7, 8}` |
| 差集 | `A - B` | `A.difference(B)` | 在 A 中但不在 B 中 | `{7}` |
| 对称差 | `A ^ B` | `A.symmetric_difference(B)` | 只属于其中一个集合 | `{2, 7}` |

::: exam 往年题 2-16 · 对称差集
`S1 = {3, 6, 7, 8}`，`S2 = {2, 3, 6, 8}`，`S1 ^ S2 = {2, 7}`。**答案 C**。
记忆：`^` 是“并集去掉交集”，即 `(S1 | S2) - (S1 & S2)`。
:::

集合还支持包含关系比较：`A < B` 表示 A 是 B 的真子集，`A <= B` 表示子集；`A.isdisjoint(B)` 判断是否没有交集。集合**不支持 `+`**（会报错），也不支持与整数相乘。

### 4.3 集合的典型应用

```python
# 去重（不保留顺序）
list(set([4, 7, 5, 6, 8, 6, 9, 5]))     # [4, 5, 6, 7, 8, 9]（顺序不保证）

# 两批省份的相同与不同（PTA 练习4 7-4）
a = set(input().split())
b = set(input().split())
print('相同的省份：' + ' '.join(sorted(a & b)))
print('不同的省份：' + ' '.join(sorted(a ^ b)))

# 生日悖论：23 人中至少两人生日相同的比例（PTA 练习4 7-5）
import random
seed, n = map(int, input().split())
random.seed(seed)
dup = 0
for _ in range(n):
    birthdays = [random.randint(1, 365) for _ in range(23)]
    if len(set(birthdays)) < 23:      # 有重复
        dup += 1
print(f"rate={dup / n:.2f}")
```

::: pta PTA 练习5 · 列表推导式 + 集合无序
- `[i for i in range(15) if i % 5 == 0]` → `[0, 5, 10]`（D）；
- `{x**2 for x in [1, 1, 2, -2, 3]}` → `{1, 4, 9}`（去重 + 无序）；
- `list({x**2 for x in a if x % 2 == 0})` 顺序不保证是 `[4,16,36,64,100]`（推导式页详解）。
:::

## 5. 综合例题：成绩合并（PTA 练习4 7-1）

多个字典记录各科成绩，直到输入 `-1` 结束；同一学生成绩相加，按总分降序、总分相同按姓名字典序输出。

```python
totals = {}
while True:
    line = input().strip()
    if line == '-1':
        break
    for name, score in eval(line).items():
        totals[name] = totals.get(name, 0) + score

for name, total in sorted(totals.items(), key=lambda kv: (-kv[1], kv[0])):
    print(f"{name}:{total}")
```

输入：

```text
{'Alice': 85, 'Bob': 90, 'Charlie': 75}
{'Alice': 88, 'Bob': 85, 'David': 80}
-1
```

输出：

```text
Bob:175
Alice:173
David:80
Charlie:75
```

关键点：
- `eval(line)` 把字典字符串转成真正的字典；
- `totals.get(name, 0) + score` 一步完成“不存在则从 0 开始”的累加；
- 排序键 `(-kv[1], kv[0])`：先按总分降序（取负），再按姓名升序；
- **不要**用 `defaultdict` 之外的复杂结构，越短越不容易写错。

## 6. 本节易错清单

| 易错点 | 正确结论 |
|---|---|
| `D['不存在']` 返回 None | 直接下标访问不存在键会 `KeyError`；用 `get` |
| `D.get(k, 默认值)` 会把默认值写进字典 | 不会；只是返回默认值 |
| `19 in D` 判断值是否存在 | 判断的是**键**；判断值用 `19 in D.values()` |
| `{}` 是空集合 | `{}` 是空字典；空集合是 `set()` |
| 列表可以作为字典键 | 键必须可哈希；列表、字典、集合都不能 |
| `sorted(week)` 按值排序 | 按**键**排序；按值用 `sorted(week.values())` 或 `key=lambda kv: kv[1]` |
| `sorted(week.items(), reverse=True)` 输出纯键 | 输出 `(键, 值)` 元组列表 |
| 集合 `remove` 不存在时安静忽略 | `remove` 报错；`discard` 才忽略 |
| 集合有固定输出顺序 | 无序，不要依赖打印顺序；排序用 `sorted(set)` |
| `set("apple")` 输出 `{'apple'}` | 逐字符去重：`{'a', 'p', 'l', 'e'}` |
| 集合可以 `A + B` 合并 | 用 `A \| B` 或 `A.union(B)`；`+` 不支持 |

## 7. 速记

- 字典：`get` 安全取、`items` 遍历键值、`sorted(d)` 排键、`sorted(d.items(), key=lambda kv: ...)` 自定义。
- 集合：`set()` 去重、`& | - ^` 交并差对称差、`remove` 报错而 `discard` 不报。
- 键与元素：必须可哈希；`tuple` 可以，`list / dict / set` 不行。

去[刷题页](/practice) 选择“序列结构”专题，把字典与集合的单选一次做完。
