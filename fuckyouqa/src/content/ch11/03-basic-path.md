---
title: 基本路径测试、圈复杂度与白盒工具/缺陷分析
order: 3
desc: 控制流图画法与程序结构 4 要求、圈复杂度 V(G) 三种计算法、基本路径测试 4 步法、程序插装与变异测试、工具及软件缺陷 5 类构成。
tags:
  - 重点
---

# 基本路径测试、圈复杂度与白盒工具/缺陷分析

## 一、基本路径测试（11.3）

**基本路径测试**在程序控制流图基础上分析环路复杂性，导出**基本独立路径集合**并设计测试用例，保证每个可执行语句至少执行一次。

### 1. 控制流图画法要点（11.3.1）
- 仅含两种符号：**结点**（圆圈，表示处理框序列、判定或汇聚点）和**控制流线/弧**（箭头）。
- 3 条简化规则：
  1. 分支汇聚处需设**汇聚结点**；
  2. 边和结点围成的封闭范围叫**区域**，计数时**图外部也算 1 个区域**；
  3. 含 `AND`、`OR` 等逻辑运算符的**复合条件**，须拆为一系列单条件的嵌套判断。

### 2. 程序结构的 4 点要求（11.3.2）
代码中不应包含：① 转向不存在的标号；② 无用语句标号；③ 入口不可达语句；④ 无法到达退出点的语句。

### 3. 圈复杂度 $V(G)$ 的三种计算方法（概念必记）
$V(G)$ 度量程序的逻辑复杂性，其值**等于基本独立路径的条数**（测试数量上界）：
1. **区域法**：$V(G) =$ 流图区域数（含图外部区域）；
2. **边结点法**：$V(G) = E - N + 2$（$E$ 为边数，$N$ 为结点数）；
3. **判定结点法**：$V(G) = P + 1$（$P$ 为判定结点数）。

### 4. 基本路径测试 4 步法
1. **画控制流图**（拆开复合条件）；
2. **计算圈复杂度** $V(G)$；
3. **导出独立路径**（每条独立路径至少引入一条此前未用过的新边，共 $V(G)$ 条）；
4. **准备测试用例**（确定输入数据与**预期输出**）。

<div class="bb-diagram-card">
  <div class="bb-diagram-title">控制流图（CFG）与三种圈复杂度 V(G) 计算示范（while + if）</div>
  <svg class="bb-diagram-svg" viewBox="0 0 560 235" role="img" aria-label="控制流图示例与圈复杂度三种计算法">
    <circle cx="165" cy="22" r="13" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="165" y="26" text-anchor="middle" font-size="11.5" font-weight="700">1</text>
    <line x1="165" y1="35" x2="165" y2="51" stroke="var(--ink)" stroke-width="1.3"/>
    <polygon points="165,55 161,47 169,47" fill="var(--ink)"/>
    <circle cx="165" cy="68" r="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
    <text x="165" y="72" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--accent-ink)">2</text>
    <text x="183" y="61" class="muted-text">判定 P1</text>
    <path d="M 178 68 C 280 68, 280 212, 182 212" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    <polygon points="178,212 186,208 186,216" fill="var(--ink)"/>
    <text x="260" y="142" font-size="10.5">F</text>
    <line x1="165" y1="81" x2="165" y2="97" stroke="var(--ink)" stroke-width="1.3"/>
    <polygon points="165,101 161,93 169,93" fill="var(--ink)"/>
    <text x="154" y="93" font-size="10.5">T</text>
    <circle cx="165" cy="114" r="13" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
    <text x="165" y="118" text-anchor="middle" font-size="11.5" font-weight="700" style="fill:var(--accent-ink)">3</text>
    <text x="183" y="107" class="muted-text">判定 P2</text>
    <line x1="153" y1="122" x2="112" y2="140" stroke="var(--ink)" stroke-width="1.3"/>
    <polygon points="108,142 114,135 117,143" fill="var(--ink)"/>
    <line x1="177" y1="122" x2="218" y2="140" stroke="var(--ink)" stroke-width="1.3"/>
    <polygon points="222,142 213,143 216,135" fill="var(--ink)"/>
    <circle cx="96" cy="147" r="13" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="96" y="151" text-anchor="middle" font-size="11.5" font-weight="700">4</text>
    <circle cx="234" cy="147" r="13" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="234" y="151" text-anchor="middle" font-size="11.5" font-weight="700">5</text>
    <line x1="108" y1="153" x2="149" y2="169" stroke="var(--ink)" stroke-width="1.3"/>
    <polygon points="153,171 144,172 147,164" fill="var(--ink)"/>
    <line x1="222" y1="153" x2="181" y2="169" stroke="var(--ink)" stroke-width="1.3"/>
    <polygon points="177,171 183,164 186,172" fill="var(--ink)"/>
    <circle cx="165" cy="175" r="13" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="165" y="179" text-anchor="middle" font-size="11.5" font-weight="700">6</text>
    <path d="M 152 175 C 45 175, 45 68, 148 68" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    <polygon points="152,68 144,64 144,72" fill="var(--ink)"/>
    <circle cx="165" cy="212" r="13" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="165" y="216" text-anchor="middle" font-size="11.5" font-weight="700">7</text>
    <text x="165" y="149" text-anchor="middle" class="muted-text" font-weight="700">R1</text>
    <text x="108" y="102" text-anchor="middle" class="muted-text" font-weight="700">R2</text>
    <text x="278" y="34" text-anchor="middle" class="muted-text">R3(外)</text>
    <line x1="315" y1="18" x2="315" y2="220" stroke="var(--line)" stroke-width="1" stroke-dasharray="4,3"/>
    <text x="336" y="42" font-size="12" font-weight="700">三法交叉验算（结果必相等）</text>
    <text x="336" y="76" font-size="11.5" style="fill:var(--accent)">① 区域法</text>
    <text x="336" y="95" class="muted-text">封闭 R1、R2 + 外部 R3 = 3</text>
    <text x="336" y="128" font-size="11.5" style="fill:var(--accent)">② 边结点法</text>
    <text x="336" y="147" class="muted-text">E=8, N=7 → 8 - 7 + 2 = 3</text>
    <text x="336" y="180" font-size="11.5" style="fill:var(--accent)">③ 判定结点法</text>
    <text x="336" y="199" class="muted-text">P=2（结点 2、3）→ 2 + 1 = 3</text>
  </svg>
</div>

> 完整带代码与独立路径测试用例表的白盒大题示范，见 [白盒测试专题例题 6](/whitebox/02-examples)。

::: note 教材图 11-7 核对提醒
教材 p.279 图 11-7 实际有 **9 个结点、11 条边、3 个判定结点、4 个区域**（`11 - 9 + 2 = 4`、`3 + 1 = 4`），而原书正文漏计了结点 `11` 与边 `1→11` 并错配了另一例题的路径编号（`4-14` 等）。画图与算式务必按**实际图上的边、结点与判定**逐一核对。
:::

## 二、程序插装、变异测试与工具概览（11.4–11.6）

- **程序插装（Program Instrumentation）**：在关键位置插入记录动态信息的“探测器”（断点/日志），获取覆盖率、执行次数与变量变化轨迹。
- **程序变异测试（Mutation Testing）**：基于变异算子微调源码产生变异体，检验测试集是否足够发现细微错误；依据**程序员能力假设**与**组合效应假设**；若变异体未被杀死，可能是：① 等价变异体；② 测试数据不足；③ 原程序本身有错。
- **白盒测试工具**：
  - 静态工具：**Logiscope**、**PRQA**（不运行代码，检查规范与复杂度）；
  - 动态工具：**DevPartner**、**Purify**（插桩测覆盖与内存）；
  - 单元测试框架：**xUnit 家族**（JUnit、CppUnit、CUnit、NUnit、PhpUnit）与 **Parasoft C++ Test**（含 Bug Detective 静态缺陷探测、Rule Wizard 自定义规则）。

## 三、软件缺陷分析要点（11.7）

- **缺陷 5 类常见表现**：① 未实现规格要求功能；② 出现规格指明不应出现的错误；③ 实现了规格未提及的功能；④ 未实现未明说但**应该实现**的目标；⑤ 难理解、难使用、运行慢或用户体验差。
- **4 个严重级别**：**微小（Minor）**、**一般（Major）**、**严重（Critical）**、**致命（Fatal）**。
- **3 种基本状态**：激活（Open）→ 已修正（Fixed）→ 关闭（Close）。
- **缺陷构成 5 类**：功能、系统、加工、数据、代码缺陷。
  - **关键结论**：**规格说明书是缺陷出现最多的地方**，设计排第二，**编程仅排第三**——“测试主要找代码错”是常见误区。

## 四、本章思考题

1. 什么是白盒测试？
2. 针对给定代码设计其逻辑覆盖测试用例。
3. 白盒测试的测试用例设计方法有哪些？
4. 黑盒测试和白盒测试的区别及各自应用领域是什么？
