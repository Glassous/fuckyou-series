---
title: 白盒逻辑覆盖（含黑板标准答题格式）
order: 1
desc: 五种逻辑覆盖（语句、判定、条件、判定-条件、路径）定义与比较、教材经典示例的黑板表格还原与补全，以及 A→C 四路径交叉图与循环测试。
tags:
  - 超重要
  - 重点
---

# 白盒逻辑覆盖（含黑板标准答题格式）

> “错误隐藏在角落里、集聚在边界处。”——Boris Beizer

**白盒测试**（又称玻璃盒测试、结构测试、逻辑驱动测试）把程序视为透明盒子，依据内部逻辑结构设计测试用例，对逻辑路径进行覆盖测试。

- **4 个实施步骤**：测试计划 → 测试设计（结构划分、设计用例）→ 测试执行 → 测试总结。
- **两类方法**：**静态分析**（不执行程序，如语法分析器、数据流分析器、软件检视）与**动态分析**（执行程序，核心是**路径测试**和**分支测试**）。

---

## 一、经典程序与编号（教材图 11-3）

```cpp
if ((a > 1) && (b == 0))   // 节点 A
    x = x / a;              // 节点 B
if ((a == 2) || (x > 1))    // 节点 C
    x = x + 1;              // 节点 D
cout << x;                  // 节点 Z（教材标为 E，返回）
```

```mermaid
flowchart TD
    S(["S: 开始"]) --> A{"A: (a > 1) && (b == 0)"}
    A -->|T| B["B: x = x / a"]
    A -->|F| C{"C: (a == 2) || (x > 1)"}
    B --> C
    C -->|T| D["D: x = x + 1"]
    C -->|F| Z(["Z: 输出 x / 返回"])
    D --> Z
```

### 原子条件记号（教材表 11-1 & 11-2）

| 判定 | 原子条件 | 取真记号 | 取假记号 |
| :---: | :---: | :---: | :---: |
| `A` | `a > 1` | `T1` | `t1`（`a <= 1`） |
| `A` | `b == 0` | `T2` | `t2`（`b != 0`） |
| `C` | `a == 2` | `T3` | `t3`（`a != 2`） |
| `C` | `x > 1` | `T4` | `t4`（`x <= 1`） |

---

## 二、五种逻辑覆盖 —— 黑板标准答题表

考试作答推荐采用如下**横向对齐表格**，依次写齐**覆盖方法、执行路径、输入、预期输出、各判定真假、各原子条件真假**（下表已补全标准板书中常省略的 `A/C` 判定与条件栏，并用斜体注明补全处）：

<div class="bb-wrap">
  <table class="bb-table">
    <thead>
      <tr>
        <th>覆盖方法</th>
        <th>路径</th>
        <th><code>a</code></th>
        <th><code>b</code></th>
        <th><code>x</code>（初）</th>
        <th>输出 <code>x</code></th>
        <th>判定 <code>A</code></th>
        <th>判定 <code>C</code></th>
        <th>条件真假</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="bb-method">语句覆盖</td>
        <td class="bb-path">SABCDZ</td>
        <td class="bb-num">2</td>
        <td class="bb-num">0</td>
        <td class="bb-num">24</td>
        <td class="bb-out">13</td>
        <td><span class="bb-t">TA</span><br><span class="bb-fill">补</span></td>
        <td><span class="bb-t">TC</span><br><span class="bb-fill">补</span></td>
        <td><span class="bb-t">T1</span><span class="bb-t">T2</span><span class="bb-t">T3</span><span class="bb-t">T4</span><br><span class="bb-fill">补</span></td>
      </tr>
      <tr class="bb-divider">
        <td class="bb-method" rowspan="2">判定覆盖</td>
        <td class="bb-path">SABCDZ</td>
        <td class="bb-num">2</td>
        <td class="bb-num">0</td>
        <td class="bb-num">24</td>
        <td class="bb-out">13</td>
        <td><span class="bb-t">TA</span></td>
        <td><span class="bb-t">TC</span></td>
        <td><span class="bb-t">T1</span><span class="bb-t">T2</span><span class="bb-t">T3</span><span class="bb-t">T4</span></td>
      </tr>
      <tr>
        <td class="bb-path">SACZ</td>
        <td class="bb-num">1</td>
        <td class="bb-num">0</td>
        <td class="bb-num">0</td>
        <td class="bb-out">0</td>
        <td><span class="bb-f">FA</span></td>
        <td><span class="bb-f">FC</span></td>
        <td><span class="bb-f">t1</span><span class="bb-t">T2</span><span class="bb-f">t3</span><span class="bb-f">t4</span></td>
      </tr>
      <tr class="bb-divider">
        <td class="bb-method" rowspan="2">条件覆盖</td>
        <td class="bb-path">SABCDZ</td>
        <td class="bb-num">2</td>
        <td class="bb-num">0</td>
        <td class="bb-num">24</td>
        <td class="bb-out">13</td>
        <td><span class="bb-t">TA</span></td>
        <td><span class="bb-t">TC</span></td>
        <td><span class="bb-t">T1</span><span class="bb-t">T2</span><span class="bb-t">T3</span><span class="bb-t">T4</span></td>
      </tr>
      <tr>
        <td class="bb-path">SACZ</td>
        <td class="bb-num">0</td>
        <td class="bb-num">1</td>
        <td class="bb-num">0</td>
        <td class="bb-out">0</td>
        <td><span class="bb-f">FA</span><br><span class="bb-fill">补</span></td>
        <td><span class="bb-f">FC</span><br><span class="bb-fill">补</span></td>
        <td><span class="bb-f">t1</span><span class="bb-f">t2</span><span class="bb-f">t3</span><span class="bb-f">t4</span></td>
      </tr>
      <tr class="bb-divider">
        <td class="bb-method" rowspan="3">判定-条件覆盖</td>
        <td class="bb-path">SACDZ</td>
        <td class="bb-num">1</td>
        <td class="bb-num">2</td>
        <td class="bb-num">3</td>
        <td class="bb-out">4</td>
        <td><span class="bb-f">FA</span></td>
        <td><span class="bb-t">TC</span></td>
        <td><span class="bb-f">t1</span><span class="bb-f">t2</span><span class="bb-f">t3</span><span class="bb-t">T4</span></td>
      </tr>
      <tr>
        <td class="bb-path">SABCDZ</td>
        <td class="bb-num">2</td>
        <td class="bb-num">0</td>
        <td class="bb-num">0</td>
        <td class="bb-out">1</td>
        <td><span class="bb-t">TA</span></td>
        <td><span class="bb-t">TC</span></td>
        <td><span class="bb-t">T1</span><span class="bb-t">T2</span><span class="bb-t">T3</span><span class="bb-f">t4</span></td>
      </tr>
      <tr>
        <td class="bb-path">SABCZ</td>
        <td class="bb-num">3</td>
        <td class="bb-num">0</td>
        <td class="bb-num">0</td>
        <td class="bb-out">0</td>
        <td><span class="bb-t">TA</span></td>
        <td><span class="bb-f">FC</span></td>
        <td><span class="bb-t">T1</span><span class="bb-t">T2</span><span class="bb-f">t3</span><span class="bb-f">t4</span></td>
      </tr>
      <tr class="bb-divider">
        <td class="bb-method">路径覆盖补全</td>
        <td class="bb-path">SACZ</td>
        <td class="bb-num">0</td>
        <td class="bb-num">0</td>
        <td class="bb-num">0</td>
        <td class="bb-out">0</td>
        <td><span class="bb-f">FA</span></td>
        <td><span class="bb-f">FC</span></td>
        <td><span class="bb-f">t1</span><span class="bb-t">T2</span><span class="bb-f">t3</span><span class="bb-f">t4</span><br><span class="bb-fill">补</span></td>
      </tr>
    </tbody>
  </table>
</div>

> **细节提醒**：注意第 8 行 `(a=3, b=0, x=0)`——执行 `B` 后 `x = 0/3 = 0`，判定 `C` 为假（跳过 `D`），因此路径是 **`SABCZ`**（不是 `SABCDZ`）。最后一行 `(0, 0, 0)` 补足第 4 条路径 `FA → FC`，与上三行合计构成完整 **4 条路径覆盖**。

<div class="bb-diagram-card">
  <div class="bb-diagram-title">A(T/F) → C(T/F) 四路径交叉组合图</div>
  <svg class="bb-diagram-svg" viewBox="0 0 560 215" role="img" aria-label="判定A到判定C的四路径交叉图">
    <text x="190" y="28" text-anchor="middle" font-size="14" font-weight="700">T（真）</text>
    <text x="380" y="28" text-anchor="middle" font-size="14" font-weight="700">F（假）</text>
    <text x="58" y="64" text-anchor="middle" font-size="15" font-weight="700">A</text>
    <text x="58" y="79" text-anchor="middle" class="muted-text">a&gt;1 &amp;&amp; b==0</text>
    <text x="58" y="164" text-anchor="middle" font-size="15" font-weight="700">C</text>
    <text x="58" y="179" text-anchor="middle" class="muted-text">a==2 || x&gt;1</text>
    <line x1="184" y1="68" x2="184" y2="158" stroke="var(--accent)" stroke-width="2.8" />
    <polygon points="184,166 179,154 189,154" fill="var(--accent)" />
    <path d="M 196 68 C 196 112, 374 112, 374 158" fill="none" stroke="var(--ink-2)" stroke-width="2.2" />
    <polygon points="374,166 369,154 379,154" fill="var(--ink-2)" />
    <path d="M 374 68 C 374 112, 196 112, 196 158" fill="none" stroke="var(--ink-2)" stroke-width="2.2" />
    <polygon points="196,166 191,154 201,154" fill="var(--ink-2)" />
    <line x1="386" y1="68" x2="386" y2="158" stroke="var(--c-warn)" stroke-width="2.8" />
    <polygon points="386,166 381,154 391,154" fill="var(--c-warn)" />
    <circle cx="190" cy="60" r="7" fill="var(--accent)" />
    <circle cx="380" cy="60" r="7" fill="var(--c-warn)" />
    <circle cx="190" cy="172" r="7" fill="var(--accent)" />
    <circle cx="380" cy="172" r="7" fill="var(--c-warn)" />
    <text x="150" y="112" text-anchor="end" font-size="11.5" font-weight="700" style="fill: var(--accent)">TA→TC</text>
    <text x="150" y="127" text-anchor="end" class="muted-text">(2,0,0) → 1</text>
    <text x="285" y="65" text-anchor="middle" font-size="11" style="fill: var(--ink-2)">↘ TA→FC (3,0,0) → 0</text>
    <text x="285" y="170" text-anchor="middle" font-size="11" style="fill: var(--ink-2)">↙ FA→TC (1,2,3) → 4</text>
    <text x="422" y="112" text-anchor="start" font-size="11.5" font-weight="700" style="fill: var(--c-warn)">FA→FC</text>
    <text x="422" y="127" text-anchor="start" class="muted-text">(0,0,0) → 0</text>
    <text x="285" y="202" text-anchor="middle" class="muted-text">画图时用 4 条连线把所有“判定真假组合”数清，即可确保路径覆盖不漏条数。</text>
  </svg>
</div>

---

## 三、五种逻辑覆盖的定义与对比（11.2.1–11.2.6）

| 覆盖准则 | 定义要求 | 优点 | 缺点 / 关键结论 |
| --- | --- | --- | --- |
| **语句覆盖** | 每个可执行语句至少执行一次 | 最直观，无需细分判定 | **最弱**；发现不了逻辑运算符错误（如 `&&` 误写为 `\|\|`） |
| **判定覆盖（分支覆盖）** | 每个判定的取真分支和取假分支至少经历一次 | 比语句覆盖强（路径多近一倍） | 忽视复合判定内部单个条件的取值（如 `x>1` 误写为 `x<1` 可能漏检） |
| **条件覆盖** | 每个判定中每个条件的可能取值（T/t）至少满足一次 | 增加了对单个条件取值的检测 | **不一定保证判定覆盖**！（反例：教材 `CASE8(2,1,1)` 与 `CASE9(1,0,3)` 覆盖全部 8 个条件值，却都走 `SACDE`，漏了 `TA`） |
| **判定-条件覆盖** | 同时满足条件覆盖与判定覆盖 | 弥补判定与条件覆盖各自的不足 | 未考虑全部条件组合，也**不保证覆盖全部路径** |
| **路径覆盖** | 覆盖程序中所有可能的路径 | 逻辑覆盖中较强的方法 | 循环/分支多时路径数呈指数增长；可能存在**不可执行路径**；**即便全部覆盖也不能证明程序绝对正确** |

::: warning 教材勘误备忘（p.274 表 11-3）
教材 `CASE7 (a=1, b=0, x=1)` 中，判定 A 为假（`x` 仍为 1），判定 C 中 `x>1` 即 `1>1` 为**假（`t4`）**，路径 `SACE` 亦证伪；教材原表误印为 `t1T2t3T4`，实际应为 **`t1T2t3t4`**。
:::

## 四、循环测试（11.2.7）

1. **简单循环**（最大次数为 `n`）：测 **0 次**（跳过）、**1 次**（查初值）、**2 次**、**`m` 次**（`m < n`，查多次循环错误），以及越界/非法值。
2. **嵌套循环**：从**最内层**开始，外层固定取最小值，内层做简单循环全测；逐层外推（外层取最小值，已测内层取“典型值”）；最后测全部层同时取最小/最大值。
3. **连锁循环**：互相独立 → 按简单循环测；存在依赖（前循环变量作后循环初值）→ 按嵌套循环测。
4. **非结构循环**：建议用结构化程序设计方法**重新设计程序**。

::: tip 下一篇必看
直接前往 **[白盒设计例题精解（黑板标准格式）](/ch11/02-blackboard-example)**，看完整例题演示。
:::
