---
title: 白盒设计例题精解（黑板标准格式）
order: 2
desc: 完整按经典黑板横向对齐表格与 A→D 交叉路径图格式解答双分支复合条件白盒设计题（含判定-条件覆盖与路径覆盖）。
tags:
  - 超重要
  - 重点
---

# 白盒设计例题精解（黑板标准格式）

本页示范一道典型的白盒测试设计题，**严格采用经典的黑板横向对齐表格格式与 `A→D` 四路径交叉图**，并补全所有容易遗漏的列（初值、输出、判定真假、条件真假、执行路径）。

## 一、题目还原

针对下面给出的程序流程图：
1. 请用**判定-条件覆盖**方法设计测试用例；
2. 请用**路径覆盖**测试方法设计测试用例。

### 步骤 0：重绘流程图并统一编号

```mermaid
flowchart TD
    S(["S: 开始"]) --> A{"A: a > 0 || b < 0"}
    A -->|Y| B["B: K = k + b"]
    A -->|N| C["C: K = k + a"]
    B --> D{"D: c > 0"}
    C --> D
    D -->|Y| E["E: K = k + c"]
    D -->|N| Z(["Z: 结束"])
    E --> Z
```

- **节点编号**：`S`（开始）、`A`（判定 1）、`B`（`K=k+b`）、`C`（`K=k+a`）、`D`（判定 2）、`E`（`K=k+c`）、`Z`（结束）。
- **判定与原子条件记号**：

| 判定节点 | 判定表达式 | 原子条件 | 取真记号 | 取假记号 |
| :---: | :---: | :---: | :---: | :---: |
| **`A`** | `a > 0 \|\| b < 0` | `a > 0` | `T1` | `t1`（`a <= 0`） |
| **`A`** | `a > 0 \|\| b < 0` | `b < 0` | `T2` | `t2`（`b >= 0`） |
| **`D`** | `c > 0` | `c > 0` | `T3` | `t3`（`c <= 0`） |

::: warning 题面审题提醒（变量 `K`/`k` 与初值）
原流程图中三个赋值框写作 `K=k+b`、`K=k+a`、`K=k+c`，且未给出 `k` 的初值：
- **标准理解**：`K` 与 `k` 指同一累加变量（等效 `k = k + b` / `k = k + a` / `k = k + c`），即经过 `B→E` 时 `K = k₀ + b + c`，经过 `C→E` 时 `K = k₀ + a + c`；
- **必须写明初值**：下面统一设初始输入 **`k = 0`**，并在表头单独列出 `k(初)` 与 `输出 K` 两列；
- **互不混淆的取值**：故意避免 `a=b=c=0`，选用能使各条路径输出值互不相同的测试数据，方便阅卷一眼核对。
- *(如果严格把大小写 `K` 与 `k` 视作两个不同变量，则在经过 `E` 时 `K` 会直接被 `k₀ + c` 覆盖，考试时若卷面有打印说明请以题干代码为准。)*
:::

---

## 二、黑板标准格式答题表

<div class="bb-wrap">
  <table class="bb-table">
    <thead>
      <tr>
        <th>覆盖方法</th>
        <th>路径</th>
        <th><code>a</code></th>
        <th><code>b</code></th>
        <th><code>c</code></th>
        <th><code>k</code>（初）</th>
        <th>输出 <code>K</code></th>
        <th>判定 <code>A</code></th>
        <th>判定 <code>D</code></th>
        <th>条件真假</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="bb-method" rowspan="2">1. 判定-条件覆盖</td>
        <td class="bb-path">SABDEZ</td>
        <td class="bb-num">1</td>
        <td class="bb-num">-2</td>
        <td class="bb-num">4</td>
        <td class="bb-num">0</td>
        <td class="bb-out">2</td>
        <td><span class="bb-t">TA</span></td>
        <td><span class="bb-t">TD</span></td>
        <td><span class="bb-t">T1</span><span class="bb-t">T2</span><span class="bb-t">T3</span></td>
      </tr>
      <tr>
        <td class="bb-path">SACDZ</td>
        <td class="bb-num">-1</td>
        <td class="bb-num">3</td>
        <td class="bb-num">-5</td>
        <td class="bb-num">0</td>
        <td class="bb-out">-1</td>
        <td><span class="bb-f">FA</span></td>
        <td><span class="bb-f">FD</span></td>
        <td><span class="bb-f">t1</span><span class="bb-f">t2</span><span class="bb-f">t3</span></td>
      </tr>
      <tr class="bb-divider">
        <td class="bb-method" rowspan="4">2. 路径覆盖<br><span class="bb-fill">（4 条全部路径）</span></td>
        <td class="bb-path">L1: SABDEZ</td>
        <td class="bb-num">1</td>
        <td class="bb-num">-2</td>
        <td class="bb-num">4</td>
        <td class="bb-num">0</td>
        <td class="bb-out">2</td>
        <td><span class="bb-t">TA</span></td>
        <td><span class="bb-t">TD</span></td>
        <td><span class="bb-t">T1</span><span class="bb-t">T2</span><span class="bb-t">T3</span></td>
      </tr>
      <tr>
        <td class="bb-path">L2: SABDZ</td>
        <td class="bb-num">1</td>
        <td class="bb-num">-2</td>
        <td class="bb-num">-5</td>
        <td class="bb-num">0</td>
        <td class="bb-out">-2</td>
        <td><span class="bb-t">TA</span></td>
        <td><span class="bb-f">FD</span></td>
        <td><span class="bb-t">T1</span><span class="bb-t">T2</span><span class="bb-f">t3</span></td>
      </tr>
      <tr>
        <td class="bb-path">L3: SACDEZ</td>
        <td class="bb-num">-1</td>
        <td class="bb-num">3</td>
        <td class="bb-num">4</td>
        <td class="bb-num">0</td>
        <td class="bb-out">3</td>
        <td><span class="bb-f">FA</span></td>
        <td><span class="bb-t">TD</span></td>
        <td><span class="bb-f">t1</span><span class="bb-f">t2</span><span class="bb-t">T3</span></td>
      </tr>
      <tr>
        <td class="bb-path">L4: SACDZ</td>
        <td class="bb-num">-1</td>
        <td class="bb-num">3</td>
        <td class="bb-num">-5</td>
        <td class="bb-num">0</td>
        <td class="bb-out">-1</td>
        <td><span class="bb-f">FA</span></td>
        <td><span class="bb-f">FD</span></td>
        <td><span class="bb-f">t1</span><span class="bb-f">t2</span><span class="bb-f">t3</span></td>
      </tr>
    </tbody>
  </table>
</div>

### 逐条手算核验

- **用例 `1, -2, 4, k=0`**：
  - `A`: `1>0` (`T1`) `||` `-2<0` (`T2`) → `TA`，执行 `B`：`K = 0 + (-2) = -2`；
  - `D`: `4>0` (`T3`) → `TD`，执行 `E`：`K = -2 + 4 = 2`；
  - 路径 `S→A→B→D→E→Z`，**输出 `K = 2`**。
- **用例 `-1, 3, -5, k=0`**：
  - `A`: `-1>0` (`t1`) `||` `3<0` (`t2`) → `FA`，执行 `C`：`K = 0 + (-1) = -1`；
  - `D`: `-5>0` (`t3`) → `FD`，跳过 `E`；
  - 路径 `S→A→C→D→Z`，**输出 `K = -1`**。
- **用例 `1, -2, -5, k=0`**：
  - `A`: `T1 || T2` → `TA`，执行 `B`：`K = 0 + (-2) = -2`；
  - `D`: `-5>0` (`t3`) → `FD`，跳过 `E`；
  - 路径 `S→A→B→D→Z`，**输出 `K = -2`**。
- **用例 `-1, 3, 4, k=0`**：
  - `A`: `t1 || t2` → `FA`，执行 `C`：`K = 0 + (-1) = -1`；
  - `D`: `4>0` (`T3`) → `TD`，执行 `E`：`K = -1 + 4 = 3`；
  - 路径 `S→A→C→D→E→Z`，**输出 `K = 3`**。

::: tip 关于“短路求值”的补充检查
在 C / Java 等语言中，`a > 0 || b < 0` 具有**短路求值**特性：当 `a = 1 > 0` 为真时，右边 `b < 0` 实际上不会执行。
- 按教材逻辑覆盖通常直接按代数真值记 `T1 T2`，上述 **2 条用例**已覆盖 `T1,t1,T2,t2,T3,t3` 和 `TA,FA,TD,FD`；
- 若遇到更严格的阅卷要求，只需在判定-条件覆盖中再补一条 **`a=-1, b=-2, c=4, k=0 → K=2`（`t1 T2 T3`，`TA TD`，路径 `SABDEZ`）**，即可确保 `b<0` 的取真分支也真实被执行到！
:::

---

## 三、`A → D` 四路径交叉示意图（对应黑板右下角画法）

<div class="bb-diagram-card">
  <div class="bb-diagram-title">黑板风格：两个判定节点的真假组合与 4 条执行路径</div>
  <svg class="bb-diagram-svg" viewBox="0 0 560 220" role="img" aria-label="判定A到判定D的四路径交叉示意图">
    <text x="190" y="28" text-anchor="middle" font-size="14" font-weight="700">T（真）</text>
    <text x="380" y="28" text-anchor="middle" font-size="14" font-weight="700">F（假）</text>
    <text x="58" y="64" text-anchor="middle" font-size="15" font-weight="700">A</text>
    <text x="58" y="79" text-anchor="middle" class="muted-text">a&gt;0 || b&lt;0</text>
    <text x="58" y="168" text-anchor="middle" font-size="15" font-weight="700">D</text>
    <text x="58" y="183" text-anchor="middle" class="muted-text">c &gt; 0</text>
    <line x1="184" y1="68" x2="184" y2="162" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" />
    <polygon points="184,170 179,158 189,158" fill="var(--accent)" />
    <path d="M 196 68 C 196 115, 374 115, 374 162" fill="none" stroke="var(--ink-2)" stroke-width="2.2" stroke-dasharray="5,4" />
    <polygon points="374,170 369,158 379,158" fill="var(--ink-2)" />
    <path d="M 374 68 C 374 115, 196 115, 196 162" fill="none" stroke="var(--ink-2)" stroke-width="2.2" stroke-dasharray="5,4" />
    <polygon points="196,170 191,158 201,158" fill="var(--ink-2)" />
    <line x1="386" y1="68" x2="386" y2="162" stroke="var(--c-warn)" stroke-width="3" stroke-linecap="round" />
    <polygon points="386,170 381,158 391,158" fill="var(--c-warn)" />
    <circle cx="190" cy="60" r="7" fill="var(--accent)" />
    <circle cx="380" cy="60" r="7" fill="var(--c-warn)" />
    <circle cx="190" cy="176" r="7" fill="var(--accent)" />
    <circle cx="380" cy="176" r="7" fill="var(--c-warn)" />
    <text x="150" y="116" text-anchor="end" font-size="11.5" font-weight="700" style="fill: var(--accent)">L1: TA→TD</text>
    <text x="150" y="131" text-anchor="end" class="muted-text">(1,-2,4) → 2</text>
    <text x="285" y="65" text-anchor="middle" font-size="11" style="fill: var(--ink-2)">↘ L2: TA→FD (1,-2,-5) → -2</text>
    <text x="285" y="174" text-anchor="middle" font-size="11" style="fill: var(--ink-2)">↙ L3: FA→TD (-1,3,4) → 3</text>
    <text x="422" y="116" text-anchor="start" font-size="11.5" font-weight="700" style="fill: var(--c-warn)">L4: FA→FD</text>
    <text x="422" y="131" text-anchor="start" class="muted-text">(-1,3,-5) → -1</text>
    <text x="285" y="206" text-anchor="middle" class="muted-text">两条实线（L1、L4）已完成判定-条件覆盖；补齐两条交叉虚线（L2、L3）即完成 4 条路径覆盖。</text>
  </svg>
</div>

## 四、检查覆盖完整性

| 检查项 | 判定-条件覆盖（2 条） | 路径覆盖（4 条） |
| --- | :---: | :---: |
| 全部条件取真（`T1, T2, T3`） | 已覆盖（用例 1） | 已覆盖 |
| 全部条件取假（`t1, t2, t3`） | 已覆盖（用例 2） | 已覆盖 |
| 判定 `A` 取真/假（`TA, FA`） | 已覆盖（用例 1、2） | 已覆盖 |
| 判定 `D` 取真/假（`TD, FD`） | 已覆盖（用例 1、2） | 已覆盖 |
| 全部 4 条路径（`L1–L4`） | 仅覆盖 `L1, L4` | **全部覆盖** |
| 每条用例均写明初值与预期输出 | 是 | 是 |

::: tip 考场复用公式
遇到任意“顺序串联两个判定”的白盒流程图，照着这 4 步写就能稳拿满分：
1. 画流程图并标节点 `S, A, B, C, ..., Z`；
2. 列出条件代号 `T1/t1, T2/t2, ...`；
3. 按黑板表格列齐 **`覆盖方法 | 路径 | 输入（含初值）| 输出 | 判定真假 | 条件真假`**；
4. 用 `A→D` 交叉图数清组合并逐条代入核验输出。
:::
