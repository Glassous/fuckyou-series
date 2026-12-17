---
title: 速成与复习导览
desc: 手册结构 · 3 小时 / 1 天 / 考前 30 分钟三条路线 · 高频考点地图
order: 1
tags: [必读, 速成路线]
---

::: tip 先看这里
这本手册依据 **教材课件（第 2–8、10、11、13 章）**、**PTA 练习 1–9** 与 **《Python往年题.docx》** 整理。
往年题是 **25 道单项选择题 + 5 道编程题**，题型稳定、重复率高：把这份往年题吃透，再补齐 NumPy / Matplotlib / Pandas 的课件要点，基本就覆盖了期末的主干。
:::

## 1. 三条使用路线

不同剩余时间，用不同看法。**不要从第一页顺着读到最后一页**，按下面的路线跳读。

| 剩余时间 | 目标 | 路线 |
|---|---|---|
| **约 3 小时（速成）** | 抓确定分，先会做题 | [往年题 25 道单选解析](/exam/01-past-mcq) → [刷题页](/practice) 过一遍 → [高频考点一页纸](/ref/03-one-page) |
| **约 1 天（系统复习）** | 知识成网，编程题会写 | [第1章 基础](/ch01/01-basics) → [第2章 内置函数](/ch02/01-builtins) → [第3章 序列](/ch03/01-list-tuple) → [第4章 控制](/ch04/01-control) → [第5章 函数](/ch05/01-functions) → [第6章 库与字符串](/ch06/01-modules) → [第7章 文件](/ch07/01-file) → [第8章 NumPy](/ch08/01-numpy) → [第9章 Matplotlib](/ch09/01-matplotlib) → [第10章 Pandas](/ch10/01-pandas) → [PTA 编程精讲](/exam/03-pta-programs) |
| **考前 30 分钟** | 只保记忆，不学新知识 | [考前 30 分钟一页纸](/ref/03-one-page) + [易错点清单](/ref/02-pitfalls) |

::: warning 速成不等于只背答案
往年题原题会重复，但选项顺序、变量名、数字可能改。**解析里那句“为什么”才是拿分点**：比如知道 `axis=0` 是“跨行聚合、按列出结果”，题目怎么改都不会错。
:::

## 2. 高频考点地图

| 模块 | 必须会的东西 | 常见考法 | 页面 |
|---|---|---|---|
| 基础语法 | 变量命名、数值类型、`/ // % **`、优先级、`input/print`、格式化 | 单选前几题、编程读入输出 | [基础语法](/ch01/01-basics) · [输入输出](/ch01/02-io-format) |
| 内置函数与推导式 | `range`、`sorted`、`map/filter/zip`、列表/字典/集合推导式、生成器 | 看代码写输出、结果排序 | [内置函数](/ch02/01-builtins) · [推导式](/ch02/02-comprehensions) |
| 序列结构 | 索引切片、列表方法、元组不可变、`dict.get`、集合运算 | 题量最大，几乎每组都有 | [列表与元组](/ch03/01-list-tuple) · [字典与集合](/ch03/02-dict-set) |
| 控制结构 | `if/elif/else`、`while/for`、`break/continue`、循环 `else` | 单选陷阱 + 全部编程题 | [控制结构](/ch04/01-control) · [高频程序](/ch04/02-classic-programs) |
| 函数 | 默认参数、关键字参数、`*args/**kwargs`、`global`、`lambda`、递归、`yield` | 看作用域/返回值、可变参数乘积 | [函数与递归](/ch05/01-functions) |
| 常用库与字符串 | `math`、`random`、`os.path`、`copy`、`time`、字符串方法、`% / format / f-string` | 方法辨析、随机种子、格式化 | [常用库](/ch06/01-modules) · [字符串](/ch06/02-strings) |
| 文件 | `open` 模式、`read/readline/readlines`、`seek/tell`、`with`、`os.listdir` | 判断题 + 单选题，年年有 | [文件操作](/ch07/01-file) |
| NumPy | `ndarray` 属性、创建、`reshape`、广播、`axis` 统计、随机数、文件读写 | 往年单选 5 题，PTA 多题 | [NumPy](/ch08/01-numpy) |
| Matplotlib | `plot/scatter/hist/bar/barh/pie`、`subplot`、中文显示 | 函数名与用途匹配 | [Matplotlib](/ch09/01-matplotlib) |
| Pandas | `Series/DataFrame`、`loc/iloc`、`read_csv/read_excel/to_csv`、`sort_values` | 往年单选 3 题，必考 | [Pandas](/ch10/01-pandas) |

## 3. 往年题与 PTA 怎么用

1. **先做一次往年题**：打开[交互刷题页](/practice)，选“全部”直接做，不要先看答案；错题会被自动记录。
2. **逐题看解析**：25 道单选的完整讲解在[往年题单选逐题解析](/exam/01-past-mcq)；5 道编程题在[往年题编程精讲](/exam/02-past-programs)。
3. **回章节补洞**：哪题错了，就点对应章节（每道题解析里都标了专题），把该节的知识点和变式再过一遍。
4. **刷 PTA 编程**：[PTA 编程精讲](/exam/03-pta-programs) 收录了循环、列表、字典、函数、随机数、NumPy 等高频题的完整代码，全部通过样例验证，可直接对照手写。

::: note 手册里的代码约定
- 所有 Python 代码按 **Python 3** 编写，输入输出格式严格对齐题目样例。
- 编程题答案不是唯一写法，手册给的是“短、稳、容易背”的写法。
- PTA 个别题目描述与样例存在矛盾（如停车费、小写转大写），手册会明确标注“**以样例为准**”。
:::

## 4. 建议的复习闭环

::: template 每道题都走一遍这四步
1. **遮住答案自己做**：选择题先写出选项和理由，编程题先手写核心循环。
2. **对答案找原因**：是知识点不会（回去看章节），还是粗心（记进[易错点](/ref/02-pitfalls)）。
3. **把题归档**：这道题属于哪个专题？在[刷题页](/practice) 里按专题再刷一次。
4. **隔天回看错题**：只回看错题和易错点，不重复看已经会的。
:::

## 5. 全书目录

- **导览**：[速成与复习导览](/guide/01-how-to-use) · [考情与命题规律](/guide/02-exam-analysis)
- **第1章**：[基础语法与数据类型](/ch01/01-basics) · [输入输出与格式化](/ch01/02-io-format)
- **第2章**：[内置函数](/ch02/01-builtins) · [推导式与生成器](/ch02/02-comprehensions)
- **第3章**：[列表、元组与浅深拷贝](/ch03/01-list-tuple) · [字典与集合](/ch03/02-dict-set)
- **第4章**：[分支、循环与循环 else](/ch04/01-control) · [循环高频程序题](/ch04/02-classic-programs)
- **第5章**：[函数、lambda、递归与 yield](/ch05/01-functions)
- **第6章**：[math / random / os / copy / time](/ch06/01-modules) · [字符串方法与格式化](/ch06/02-strings)
- **第7章**：[文件操作](/ch07/01-file)
- **第8章**：[NumPy 数组计算](/ch08/01-numpy)
- **第9章**：[Matplotlib 数据可视化](/ch09/01-matplotlib)
- **第10章**：[Pandas 数据分析](/ch10/01-pandas)
- **真题**：[往年题单选逐题解析](/exam/01-past-mcq) · [往年题编程精讲](/exam/02-past-programs) · [PTA 编程精讲](/exam/03-pta-programs)
- **速查**：[函数与方法总表](/ref/01-cheatsheet) · [易错点清单](/ref/02-pitfalls) · [考前 30 分钟一页纸](/ref/03-one-page)
