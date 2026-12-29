---
title: 边界值分析、因果图、功能图与方法选择
order: 2
desc: 边界值/次边界/空输入与 7 条选择原则、因果图 4 关系 5 约束与自动售货机例题、功能图法、8 条综合选型策略及黑盒工具概要。
tags:
  - 重点
---

# 边界值分析、因果图、功能图与方法选择

## 一、边界值分析法（10.2 核心重点）

“错误隐含在角落（errors hide in the corner）”，边界值分析法是对等价类划分法的**最重要补充**。

### 1. 三类边界条件
- **边界条件**：取值范围或循环/数组下标的端点及紧邻值（如 `min-1, min, max, max+1`）；常见于循环次数和数组越界（`a[0..8]` 误访问 `a[9]`）。
- **次边界条件（内部边界）**：用户看不到但内部逻辑依赖的边界，典型如 **ASCII 字符码**：
  - 数字 `0–9`：`48–57`（前后相邻 `/` = `47`、`:` = `58`）；
  - 大写 `A–Z`：`65–90`（前后相邻 `@` = `64`、`[` = `91`）；
  - 小写 `a–z`：`97–122`（前后相邻 `` ` `` = `96`、`{` = `123`）。
- **其他边界条件**：**空输入 / 直接按 Enter 键**——必须单独建立测试项，不能与合法/非法输入混为一谈。

### 2. 边界值选择的 7 条原则（10.2.4）
1. 输入规定**值的范围** → 取**刚好达到边界**和**刚刚超过边界**的值；
2. 输入规定**值的个数** → 取**最小个数、最大个数、最小-1、最大+1**；
3. 对每个**输出条件**应用原则 (1)；
4. 对每个**输出条件**应用原则 (2)；
5. 输入/输出域为**有序集合** → 取**第一个元素和最后一个元素**；
6. 涉及**内部数据结构** → 取其边界值；
7. 分析规格说明找出其他可能边界条件。

## 二、因果图法（10.3）

用于解决**输入条件存在组合与相互制约关系**的问题，通过“规格说明 → 因果图 → 判定表 → 测试用例”导出最少用例。

### 1. 4 种基本因果关系
- **恒等**：原因出现 → 结果出现；原因不出现 → 结果不出现；
- **非（`~`）**：原因出现 → 结果不出现；原因不出现 → 结果出现；
- **或（`∨`）**：多个原因至少一个出现 → 结果出现；
- **与（`∧`）**：多个原因全部出现 → 结果才出现。

### 2. 5 种约束符号

| 符号 | 含义 | 类型 |
| :---: | --- | :---: |
| **`E`**（互斥） | `a, b` 不会同时成立（最多一个成立） | 输入约束 |
| **`I`**（包含） | `a, b, c` 至少有一个必须成立 | 输入约束 |
| **`O`**（唯一） | `a, b` 中有且仅有一个成立 | 输入约束 |
| **`R`**（要求） | `a` 出现时 `b` 必须也出现 | 输入约束 |
| **`M`**（屏蔽/强制） | `a` 为 1 时 `b` 必须是 0；`a` 为 0 时 `b` 不定 | 输出约束 |

### 3. 导出测试用例 5 步骤与示例（自动售货机）
**步骤**：① 找原因与结果 → ② 画因果图 → ③ 标约束 → ④ 转判定表 → ⑤ 为判定表每一列设计用例。

<div class="bb-diagram-card">
  <div class="bb-diagram-title">因果图 4 种基本关系与 5 种约束符号速记图</div>
  <svg class="bb-diagram-svg" viewBox="0 0 600 185" role="img" aria-label="因果图4种基本关系与5种约束符号示意图">
    <text x="150" y="22" text-anchor="middle" font-size="12" font-weight="700">4 种基本因果关系</text>
    <text x="450" y="22" text-anchor="middle" font-size="12" font-weight="700">5 种约束符号</text>
    <line x1="300" y1="14" x2="300" y2="174" stroke="var(--line)" stroke-width="1" stroke-dasharray="4,3"/>
    <circle cx="38" cy="52" r="9" fill="none" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="38" y="56" text-anchor="middle" font-size="10">c</text>
    <line x1="47" y1="52" x2="105" y2="52" stroke="var(--ink)" stroke-width="1.4"/>
    <circle cx="114" cy="52" r="9" fill="none" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="114" y="56" text-anchor="middle" font-size="10">e</text>
    <text x="76" y="74" text-anchor="middle" class="muted-text">恒等</text>
    <circle cx="182" cy="52" r="9" fill="none" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="182" y="56" text-anchor="middle" font-size="10">c</text>
    <line x1="191" y1="52" x2="249" y2="52" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="220" y="46" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--c-warn)">~</text>
    <circle cx="258" cy="52" r="9" fill="none" stroke="var(--ink)" stroke-width="1.4"/>
    <text x="258" y="56" text-anchor="middle" font-size="10">e</text>
    <text x="220" y="74" text-anchor="middle" class="muted-text">非（~）</text>
    <circle cx="38" cy="112" r="8" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    <text x="38" y="115" text-anchor="middle" font-size="9">c1</text>
    <circle cx="38" cy="142" r="8" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    <text x="38" y="145" text-anchor="middle" font-size="9">c2</text>
    <line x1="46" y1="112" x2="78" y2="124" stroke="var(--ink)" stroke-width="1.3"/>
    <line x1="46" y1="142" x2="78" y2="130" stroke="var(--ink)" stroke-width="1.3"/>
    <circle cx="88" cy="127" r="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>
    <text x="88" y="131" text-anchor="middle" font-size="11" style="fill:var(--accent-ink)">∨</text>
    <line x1="98" y1="127" x2="114" y2="127" stroke="var(--ink)" stroke-width="1.3"/>
    <circle cx="122" cy="127" r="8" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    <text x="122" y="130" text-anchor="middle" font-size="9">e</text>
    <text x="80" y="166" text-anchor="middle" class="muted-text">或（∨）</text>
    <circle cx="182" cy="112" r="8" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    <text x="182" y="115" text-anchor="middle" font-size="9">c1</text>
    <circle cx="182" cy="142" r="8" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    <text x="182" y="145" text-anchor="middle" font-size="9">c2</text>
    <line x1="190" y1="112" x2="222" y2="124" stroke="var(--ink)" stroke-width="1.3"/>
    <line x1="190" y1="142" x2="222" y2="130" stroke="var(--ink)" stroke-width="1.3"/>
    <circle cx="232" cy="127" r="10" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>
    <text x="232" y="131" text-anchor="middle" font-size="11" style="fill:var(--accent-ink)">∧</text>
    <line x1="242" y1="127" x2="258" y2="127" stroke="var(--ink)" stroke-width="1.3"/>
    <circle cx="266" cy="127" r="8" fill="none" stroke="var(--ink)" stroke-width="1.3"/>
    <text x="266" y="130" text-anchor="middle" font-size="9">e</text>
    <text x="224" y="166" text-anchor="middle" class="muted-text">与（∧）</text>
    <text x="342" y="54" font-size="12" font-weight="700" style="fill:var(--accent)">E 互斥</text>
    <text x="415" y="54" class="muted-text">至多一个成立（输入）</text>
    <text x="342" y="82" font-size="12" font-weight="700" style="fill:var(--accent)">I 包含</text>
    <text x="415" y="82" class="muted-text">至少一个成立（输入）</text>
    <text x="342" y="110" font-size="12" font-weight="700" style="fill:var(--accent)">O 唯一</text>
    <text x="415" y="110" class="muted-text">有且仅有一个（输入）</text>
    <text x="342" y="138" font-size="12" font-weight="700" style="fill:var(--accent)">R 要求</text>
    <text x="415" y="138" class="muted-text">a 成立则 b 必成立（输入）</text>
    <text x="342" y="166" font-size="12" font-weight="700" style="fill:var(--c-warn)">M 屏蔽</text>
    <text x="415" y="166" class="muted-text">a=1 时 b 必为 0（输出）</text>
  </svg>
</div>

**自动售货机例题要点**（单价 1.5 元；投 1.5 元或 2 元，按可乐/雪碧/红茶）：原因 `c1`（1.5元）、`c2`（2元）互斥（`E`）；`c3`（可乐）、`c4`（雪碧）、`c5`（红茶）互斥（`E`）；组合导出 6 条有效用例（1.5元+3种饮料各送出；2元+3种饮料各找5角并送出）。完整因果图、判定表与用例见 [黑盒测试专题例题 5](/blackbox/02-examples)。

## 三、功能图法（10.4）

- **组成**：**状态迁移图**（动态说明）+ **逻辑功能模型**（静态说明/布尔函数）。
- **本质**：黑盒与白盒混合方法（把逻辑覆盖与路径测试提升到系统功能/状态层面）。
- **4 步生成用例**：生成局部测试用例 → 生成测试路径 → 合成完整用例 → 条件构造树算法。

## 四、黑盒测试方法的综合选择策略（10.5）

1. **首先做等价类划分**（含输入与输出域），将无限测试变为有限测试；
2. **任何情况下都必须使用边界值分析**（发现错误能力最强）；
3. 用**错误推测法**追加经验用例；
4. 对照程序逻辑检查覆盖度，不足时补充；
5. 输入条件有**组合制约** → 选用**因果图法与判定表驱动法**；
6. **参数配置类**软件 → 选用**正交试验法**；
7. 需按不同时期状态/条件有效性设计 → **功能图法**；
8. **业务流清晰**的系统 → **场景法**贯穿全流程。

## 五、黑盒测试工具概要（10.6）

- **开源工具**：**Selenium**（浏览器自动化兼容性与回归测试）、AutoIT、AutoHotKey、MaxQ 等。
- **三大商业工具定位**：
  - **WinRunner**（Mercury）：企业级**功能测试**（GUI Map + TSL 脚本 + 检查点录制回放）；
  - **LoadRunner**（Mercury）：工业标准级**性能与负载测试**（三大组件：**VuGen** 生成脚本、**Controller** 组织场景与集合点、**Analysis** 分析报告）；
  - **QTP**（QuickTest Professional，Mercury/HP）：自动化**功能与回归测试**（Keyword View / Expert View、Data Table、Active Screen、Object Repository、9 类检查点与参数化）。

## 六、本章思考题

1. 写出 `1~1000` 实数文本框、最长 `255` 字符文件名、邮箱、U 盘保存文件的边界值。
2. 第一个字符为 `#` 或 `*`、第二个字符为数字的规格说明：画因果图、判定表并设计用例。
3. 输入 3 个整数 `A, B, C`（`1 < A,B,C < 20`）求三角形面积的测试用例设计。
4. 年薪制/非年薪制员工严重过失/过失扣罚规则：画因果图、判定表并设计用例。
