---
title: Pandas 数据分析
desc: Series / DataFrame · 属性 · loc 与 iloc · read_csv / to_csv · read_excel / to_excel · sort_values · SQL 读取
order: 1
tags: [核心, Pandas]
---

::: tip 考点
往年题中 Pandas 占 **3 道单选**：`loc` 与 `iloc` 区别、读取 Excel 的函数名、DataFrame 创建（`index` 不是必须指定的）。
高频考点还有：`read_csv` 的 `encoding`/`sep` 参数、`to_csv` 默认写出索引、属性 `values/shape/size/columns`、`sort_values`。
:::

## 1. 数据结构

| 结构 | 维度 | 说明 |
|---|---|---|
| `Series` | 一维 | 带索引的一维数组，可存数字、字符串、布尔等不同类型 |
| `DataFrame` | 二维 | 表格型数据（类似 Excel 工作表），可看作由多个 `Series` 按列拼成，有行索引和列名 |
| `Panel` | 三维 | 早期 Pandas 的三维容器（新版已移除），知道有这个概念即可 |

```python
import pandas as pd
import numpy as np

s = pd.Series([90, 85, 78], index=['语文', '数学', '英语'])
# 语文    90
# 数学    85
# 英语    78
```

### 1.1 创建 DataFrame

```python
# 1）二维列表 + 列名/行索引（index 和 columns 都可省略）
df1 = pd.DataFrame([[1, 2], [3, 4]], columns=['A', 'B'], index=['r1', 'r2'])

# 2）字典：键为列名，值为列数据（列表/数组）
df2 = pd.DataFrame({'name': ['Tom', 'Amy', 'Bob'], 'score': [85, 92, 78]})

# 3）多个 Series 作为列
df3 = pd.DataFrame({'math': s, 'english': pd.Series([80, 88, 70], index=s.index)})

# 4）字典列表
df4 = pd.DataFrame([{'name': 'Tom', 'score': 85}, {'name': 'Amy', 'score': 92}])
```

::: exam 往年题 2-23
关于创建 DataFrame，说法**错误**的是（ ）。
A. 可以由二维列表创建　B. 可以由字典创建　C. 创建时必须指定 `index` 参数　D. 可以由多个 `Series` 对象创建
**答案：C**。`index` 和 `columns` 都是可选参数，不指定时自动使用默认的行号 `0~n-1` 和列号。
:::

### 1.2 DataFrame 常用属性

| 属性 / 方法 | 含义 |
|---|---|
| `df.values` | 所有行的数据，返回**二维 ndarray** |
| `df.index` | 行索引（Index 对象） |
| `df.columns` | 所有列名（Index 对象） |
| `df.dtypes` | 每一列的数据类型 |
| `df.shape` | 形状 `(行数, 列数)` |
| `df.size` | 元素个数 = 行数 × 列数 |
| `df.ndim` | 维数（DataFrame 为 2） |
| `df.head(n=5)` / `df.tail(n=5)` | 前 n 行 / 后 n 行 |
| `df.info()` | 简要信息（索引、列名、非空数量、类型、内存） |
| `df.describe()` | 数值列的统计量（count/mean/std/min/25%/50%/75%/max） |

```python
df = pd.DataFrame({'name': ['Tom', 'Amy', 'Bob'], 'score': [85, 92, 78]})
df.shape      # (3, 2)
df['score'].values   # array([85, 92, 78])
len(df)       # 3  行数
```

## 2. 读取数据库数据

两步：先用 SQLAlchemy 的 `create_engine()` 建立连接引擎，再用 `pd.read_sql()` 查询，返回 DataFrame。

```python
from sqlalchemy import create_engine
import pandas as pd

connStr = 'mysql+pymysql://root:密码@127.0.0.1:3306/stock1?charset=utf8'
engine = create_engine(connStr)
sql = "select cDay, mClose from trDay where cStockNo='sh600006'"
trDay = pd.read_sql(sql, con=engine)
print(trDay.values)        # 二维数组
print(trDay.shape[0])      # 行数
```

## 3. 数据访问：单列、多列与单列多行

- **单列**：`df['列名']` → 返回一个 **Series**（所有行）。
- **多列**：`df[['列1', '列2']]` → 双层方括号，返回 **DataFrame**；只写单层 `df['列1', '列2']` 会出错或含义不同。
- **单列多行**：列可以当一维 ndarray 用切片 `[m:n]`，**前闭后开**（不含 n）。
- 多列多行：`df[['cDay', 'mClose']][:3]` 取前 3 行。

```python
trDay['mClose']                 # 单列 Series
trDay['mClose'][0:2]            # 第 0、1 行（不含 2）
trDay[['cDay', 'mOpen', 'mClose']][:3]   # 多列的前 3 行
for row in trDay.values:        # 遍历每行（二维数组的每一行）
    print(row[0], row[1])
```

::: warning 单层与双层括号
`df['A']` 是 Series（一维，只有一列）；`df[['A']]` 是 DataFrame（二维，只有一列）。`df.loc[:, 'A']` 也是 Series，`df.loc[:, ['A']]` 才是 DataFrame。
:::

## 4. loc 与 iloc（必考）

| | `loc` | `iloc` |
|---|---|---|
| 依据 | **行/列标签（名称）** | **行/列位置（整数下标）** |
| 区间切片 | **两端都包含**（闭区间） | **前闭后开**（同 Python 切片） |
| 条件筛选 | 可以传布尔表达式 | 不可以（只能用位置） |
| 语法 | `df.loc[行, 列]` | `df.iloc[行, 列]` |

```python
trDay.loc[:, 'mClose']              # 所有行的 mClose 列（Series）
trDay.loc[:, ['mOpen', 'mClose']]   # 所有行的开盘价、收盘价（DataFrame）
trDay.loc[3, ['cDay', 'mClose']]    # 行标签为 3 的两列
trDay.loc[2:6, ['cDay', 'mClose']]  # 行标签 2,3,4,5,6（含 6）

trDay.iloc[:, 3]                    # 第 3 列（从 0 开始）所有行
trDay.iloc[3, [1, 3]]               # 第 3 行的第 1、3 列
trDay.iloc[2:7, [1, 3]]             # 位置 2,3,4,5,6（不含 7）的第 1、3 列
```

- `loc` 里的冒号 `:` 表示“所有行/所有列”。
- `loc` 可以写条件：`df.loc[df['score'] >= 90, ['name', 'score']]`，只返回满足条件的行。
- **常见陷阱**：默认索引是 `0, 1, 2...` 时，`df.loc[2:6]` 含第 6 行共 5 行（标签 2~6），而 `df.iloc[2:6]` 不含位置 6 共 4 行；`df.loc[2:6]` 与 `df.iloc[2:7]` 结果相同。

::: exam 往年题 2-3
关于 `loc` 与 `iloc` 的说法，正确的是（ ）。
A. `loc` 只能使用数字索引　B. `iloc` 只能使用标签索引　C. 两者功能完全相同　D. `loc` 使用标签索引，`iloc` 使用数字（位置）索引
**答案：D**。
:::

::: warning loc 与 iloc 别混用
- 用 `df.loc[df['A'] > 1]` 做条件筛选；`df.iloc[df['A'] > 1]` 会报错。
- 写 `df.loc[0]` 取的是**标签为 0** 的行；如果索引被 `set_index` 改成了字符串，`loc[0]` 可能报 `KeyError`，而 `iloc[0]` 恒取第一行。
:::

## 5. 读写 CSV 文件

### 5.1 read_csv

```python
pd.read_csv(filepath_or_buffer, sep=',', header='infer', names=None,
            index_col=None, dtype=None, engine=None, nrows=None, encoding='utf-8')
```

| 参数 | 说明 | 默认 |
|---|---|---|
| `filepath_or_buffer` | 文件路径 | 必填 |
| `sep` | 列分隔符 | `','`（逗号） |
| `header` | 把第几行作为列名（`0` 表示第一行）；`header=None` 表示没有表头 | `'infer'` 自动推断 |
| `names` | 自定义列名列表；配合 `header=None` 或替换原列名 | `None` |
| `index_col` | 把哪一列作为行索引（列号或列名） | `None` |
| `dtype` | 指定列的数据类型，如 `{'id': str}`（常用：防止学号/编号被读成数字丢掉前导 0） | `None` |
| `nrows` | 只读前 n 行 | `None` |
| `encoding` | 编码；Windows 下中文 CSV 常需要 `'gbk'` | `'utf-8'` |

```python
data = pd.read_csv('scores.csv', encoding='gbk')
print(type(data))        # <class 'pandas.core.frame.DataFrame'>
print(data.columns)      # 所有列名
for row in data.values:
    print(row[0], row[1], row[2])
```

### 5.2 to_csv

```python
df.to_csv(path_or_buf=None, sep=',', na_rep='', columns=None,
          header=True, index=True, index_label=None, mode='w', encoding=None)
```

| 参数 | 说明 | 默认 |
|---|---|---|
| `sep` | 分隔符 | `','` |
| `na_rep` | 缺失值写成什么字符串 | `''`（空串） |
| `columns` | 只写出指定列（列名列表） | `None` 全部列 |
| `header` | 是否写出列名 | `True` |
| `index` | **是否写出索引** | `True`（不需要行号时务必写 `index=False`） |
| `index_label` | 索引列的名字 | `None` |
| `mode` | 写入模式 `'w'` 覆盖 / `'a'` 追加 | `'w'` |

```python
df.to_csv('out.csv', sep=';', index=False, encoding='utf-8-sig')
```

::: warning 最常见的坑
`df.to_csv('out.csv')` 默认 `index=True`，导出的文件第一列会多出一列行号（没有列名），再次读取时可能多出一列 `Unnamed: 0`。题目要求“按原样导出”时写 `index=False`。
:::

## 6. 读写 Excel 文件

```python
pd.read_excel(io, sheetname=0, header=0, index_col=None, names=None, dtype=None)
df.to_excel(excel_writer=None, sheetname='Sheet1', na_rep='',
            header=True, index=True, index_label=None, mode='w', encoding=None)
```

| 读 Excel 参数 | 说明 |
|---|---|
| `io` | 文件路径（`.xls` 或 `.xlsx`） |
| `sheetname` | 读取哪个工作表：可以写**工作表名字符串**（如 `'收入与消费'`），也可以写**索引整数**（`0` 表示第一个表），默认 `0` |
| `header` | 表头所在行，默认 `0` |
| `index_col` / `names` / `dtype` | 同 `read_csv` |

```python
data = pd.read_excel('收入.xls', sheetname='收入与消费')
data = pd.read_excel('收入.xls', 0)
```

与 `to_csv` 的**区别**（课件明确列出，常考）：
1. 路径参数名是 **`excel_writer`**（不是 `path_or_buf`）；
2. **没有 `sep` 参数**（Excel 不是纯文本）；
3. 多了 **`sheetname`**（新版叫 `sheet_name`）参数，用来指定保存到哪个工作表，默认是 `Sheet1`；
4. 读 `.xls` 需要 `xlrd`，读写 `.xlsx` 需要 `openpyxl`。

::: exam 往年题 2-12
Pandas 使用哪个函数打开 Excel 文件（ ）？
A. `read()`　B. `read_excel()`　C. `readExcel()`　D. `excel()`
**答案：B**。Pandas 函数名统一小写下划线风格：`read_csv`、`read_excel`、`read_sql`、`read_json` 等。
:::

::: note 版本提示
课件基于较早版本的 pandas，`read_excel` / `to_excel` 使用 `sheetname` 参数；新版 pandas 已改名为 `sheet_name`，写 `sheetname` 会报 `TypeError`。**答题按课件写 `sheetname`**；自己上机用新版时改成 `sheet_name`。`read_excel` 默认读取第一个工作表（索引 0）。
:::

## 7. 排序：sort_values

```python
新df = df.sort_values(by='列名', ascending=True)
```

- `by`：按哪一列（或哪些列，传列表时按先后顺序多级排序）排序，必填。
- `ascending`：`True` 升序（默认），`False` 降序。
- **返回排序后的新 DataFrame**，原 `df` 不变；想直接改原数据写 `df.sort_values(by='列名', inplace=True)` 或重新赋值。
- 按索引排序用 `sort_index()`。

```python
d = pd.read_excel('各国GDP.xls')
s1 = d.sort_values(by='国家', ascending=True)    # 按“国家”列升序
s2 = d.sort_values(by='2001', ascending=False)   # 按“2001”列降序
```

多列排序：`df.sort_values(by=['班级', '成绩'], ascending=[True, False])`。

## 8. 绘图与常用小操作

- **DataFrame 直接绘图**：`series.plot()` 是 Series/DataFrame 的方法，如 `trDay['mClose'].plot(title='sz000561', color='b')`、`trDay['mClose'].rolling(10).mean().plot(color='r')`（10 日移动平均）。
- `df.iterrows()`：逐行遍历，返回 `(行索引, 该行内容)`，课件中用于按条件生成每根柱子的颜色列表。
- 常用清洗：`df.dropna()` 删缺失行、`df.fillna(0)` 填充缺失值、`df.drop_duplicates()` 去重、`df.rename(columns={'旧': '新'})`。
- `df.groupby('列').mean()` / `.sum()` / `.count()`：分组统计。

## 9. 自测

::: details 1. `df.loc[0:2]` 与 `df.iloc[0:2]` 在默认索引下分别取几行？
默认索引为 `0,1,2,...` 时：`loc[0:2]` 取标签 0、1、2 共 **3 行**（闭区间）；`iloc[0:2]` 取位置 0、1 共 **2 行**（前闭后开）。
:::

::: details 2. 读取以 gbk 编码保存的中文 CSV 文件并只取前 5 行，怎么写？
`pd.read_csv('data.csv', encoding='gbk', nrows=5)`。
:::

::: details 3. `df.to_csv('a.csv')` 发现文件多了一列行号，怎么解决？
加 `index=False`：`df.to_csv('a.csv', index=False)`。
:::

::: details 4. DataFrame 的 `.values`、`.shape`、`.size`、`.columns` 分别返回什么？
`.values` 返回二维 ndarray；`.shape` 返回 `(行数, 列数)` 元组；`.size` 返回元素总数；`.columns` 返回列名 Index 对象。
:::

::: details 5. `read_excel(io, sheetname=1)` 表示什么？
读取 Excel 文件中索引为 1 的工作表，即**第二个**工作表（索引从 0 开始）；也可传工作表名字符串。
:::
