---
title: 黑盒测试例题与标准答案（纯享版）
order: 2
desc: 8 道覆盖等价类划分、边界值分析、因果图与判定表的完整大题；题目与标准答案为白底黑字纯享版 HTML（不随主题变化），每题下方附带讲解。
tags:
  - 超重要
  - 重点
---

# 黑盒测试例题与标准答案（纯享版）

下方 **8 道例题的题目与标准答案** 均采用独立的白底黑字打印纸排版（不接入站点暗色/彩色主题），严格遵循卷面得分格式；每道题答案下方附带**主题自适应的讲解**。

---

## 例题 1：两个 `1~100` 整数的乘法器（等价类 + 边界值）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 1</span>等价类划分与边界值分析 —— 整数乘法器</div>
<p><strong>【题目】</strong>某程序要求输入两个 <code>1～100</code> 的整数作为乘数 1 和乘数 2。输入合法时输出“两个数的乘积为 X”；若任意一个输入超出范围或非整数，则输出提示“请输入 1～100 的整数”。请先划分等价类（含编号），再结合边界值分析设计测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 等价类划分表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>输入条件</th><th>有效等价类</th><th>无效等价类</th></tr></thead>
<tbody>
<tr><td class="ep-left">乘数 1（<code>a</code>）</td><td class="ep-left">① <code>1 ≤ a ≤ 100</code> 的整数</td><td class="ep-left">② <code>a &lt; 1</code> 的整数<br>③ <code>a &gt; 100</code> 的整数<br>④ 非整数（小数/字母/特殊字符）<br>⑤ 空输入</td></tr>
<tr><td class="ep-left">乘数 2（<code>b</code>）</td><td class="ep-left">⑥ <code>1 ≤ b ≤ 100</code> 的整数</td><td class="ep-left">⑦ <code>b &lt; 1</code> 的整数<br>⑧ <code>b &gt; 100</code> 的整数<br>⑨ 非整数（小数/字母/特殊字符）<br>⑩ 空输入</td></tr>
</tbody>
</table></div>
<p class="ep-sec">2. 测试用例表（等价类 + 边界值）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>乘数 1（a）</th><th>乘数 2（b）</th><th>覆盖等价类 / 边界说明</th><th>预期输出</th></tr></thead>
<tbody>
<tr><td class="ep-mono">TC1</td><td class="ep-mono">3</td><td class="ep-mono">20</td><td class="ep-left">①、⑥（有效等价类合并）</td><td class="ep-left">两个数的乘积为 60</td></tr>
<tr><td class="ep-mono">TC2</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-left">①、⑥（下边界 <code>min, min</code>）</td><td class="ep-left">两个数的乘积为 1</td></tr>
<tr><td class="ep-mono">TC3</td><td class="ep-mono">100</td><td class="ep-mono">100</td><td class="ep-left">①、⑥（上边界 <code>max, max</code>）</td><td class="ep-left">两个数的乘积为 10000</td></tr>
<tr><td class="ep-mono">TC4</td><td class="ep-mono">0</td><td class="ep-mono">50</td><td class="ep-left">②（<code>a</code> 离点 <code>min-1</code>）</td><td class="ep-left">请输入 1～100 的整数</td></tr>
<tr><td class="ep-mono">TC5</td><td class="ep-mono">101</td><td class="ep-mono">50</td><td class="ep-left">③（<code>a</code> 离点 <code>max+1</code>）</td><td class="ep-left">请输入 1～100 的整数</td></tr>
<tr><td class="ep-mono">TC6</td><td class="ep-mono">3.5</td><td class="ep-mono">50</td><td class="ep-left">④（<code>a</code> 非整数）</td><td class="ep-left">请输入 1～100 的整数</td></tr>
<tr><td class="ep-mono">TC7</td><td class="ep-mono">(空)</td><td class="ep-mono">50</td><td class="ep-left">⑤（<code>a</code> 空输入）</td><td class="ep-left">请输入 1～100 的整数</td></tr>
<tr><td class="ep-mono">TC8</td><td class="ep-mono">50</td><td class="ep-mono">0</td><td class="ep-left">⑦（<code>b</code> 离点 <code>min-1</code>）</td><td class="ep-left">请输入 1～100 的整数</td></tr>
<tr><td class="ep-mono">TC9</td><td class="ep-mono">50</td><td class="ep-mono">101</td><td class="ep-left">⑧（<code>b</code> 离点 <code>max+1</code>）</td><td class="ep-left">请输入 1～100 的整数</td></tr>
<tr><td class="ep-mono">TC10</td><td class="ep-mono">50</td><td class="ep-mono">abc</td><td class="ep-left">⑨（<code>b</code> 非整数）</td><td class="ep-left">请输入 1～100 的整数</td></tr>
<tr><td class="ep-mono">TC11</td><td class="ep-mono">50</td><td class="ep-mono">(空)</td><td class="ep-left">⑩（<code>b</code> 空输入）</td><td class="ep-left">请输入 1～100 的整数</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- **为什么有效用例只用 1 条（TC1）就够，无效却要拆 8 条？** 因为有效等价类 ① 和 ⑥ 可以合并在一条用例里测完，而每个无效等价类必须**单独一条用例**（另一参数取区间内的合法正常值如 `50`），避免两个非法输入相互屏蔽。
- **预期输出**必须逐字照抄题干给出的文案“请输入 1～100 的整数”，绝不能简写成“错误”。
- **边界值**同时覆盖了 `min=1`、`max=100` 和离点 `0`、`101`，一次到位。
:::

---

## 例题 2：三角形判定（教材经典等价类划分）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 2</span>等价类划分 —— 三角形类型判定</div>
<p><strong>【题目】</strong>读入 3 个整数 <code>A、B、C</code> 作为三角形的 3 条边长，要求满足：<code>A&gt;0, B&gt;0, C&gt;0</code> 且 <code>A+B&gt;C, B+C&gt;A, A+C&gt;B</code>。程序输出该三角形是一般三角形、等腰三角形、等边三角形，还是不能构成三角形。请利用等价类划分法列出等价类表并设计测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 等价类划分表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>输入条件</th><th>有效等价类</th><th>无效等价类</th></tr></thead>
<tbody>
<tr><td class="ep-left">是否三角形的 3 条边</td><td class="ep-left"><code>(A&gt;0)</code> (1)<br><code>(B&gt;0)</code> (2)<br><code>(C&gt;0)</code> (3)<br><code>(A+B&gt;C)</code> (4)<br><code>(B+C&gt;A)</code> (5)<br><code>(A+C&gt;B)</code> (6)</td><td class="ep-left"><code>(A≤0)</code> (7)<br><code>(B≤0)</code> (8)<br><code>(C≤0)</code> (9)<br><code>(A+B≤C)</code> (10)<br><code>(B+C≤A)</code> (11)<br><code>(A+C≤B)</code> (12)</td></tr>
<tr><td class="ep-left">是否等腰三角形</td><td class="ep-left"><code>(A=B)</code> (13)<br><code>(B=C)</code> (14)<br><code>(C=A)</code> (15)</td><td class="ep-left"><code>(A≠B) and (B≠C) and (C≠A)</code> (16)</td></tr>
<tr><td class="ep-left">是否等边三角形</td><td class="ep-left"><code>(A=B) and (B=C) and (C=A)</code> (17)</td><td class="ep-left"><code>(A≠B)</code> (18)<br><code>(B≠C)</code> (19)<br><code>(C≠A)</code> (20)</td></tr>
</tbody>
</table></div>
<p class="ep-sec">2. 测试用例表（输入顺序 [A, B, C]）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>输入 [A, B, C]</th><th>覆盖等价类</th><th>预期输出</th></tr></thead>
<tbody>
<tr><td class="ep-mono">1</td><td class="ep-mono">[3, 4, 5]</td><td class="ep-left">(1),(2),(3),(4),(5),(6)</td><td class="ep-left">一般三角形</td></tr>
<tr><td class="ep-mono">2</td><td class="ep-mono">[0, 1, 2]</td><td class="ep-left">(7)</td><td class="ep-left">不能构成三角形</td></tr>
<tr><td class="ep-mono">3</td><td class="ep-mono">[1, 0, 2]</td><td class="ep-left">(8)</td><td class="ep-left">不能构成三角形</td></tr>
<tr><td class="ep-mono">4</td><td class="ep-mono">[1, 2, 0]</td><td class="ep-left">(9)</td><td class="ep-left">不能构成三角形</td></tr>
<tr><td class="ep-mono">5</td><td class="ep-mono">[1, 2, 3]</td><td class="ep-left">(10)</td><td class="ep-left">不能构成三角形</td></tr>
<tr><td class="ep-mono">6</td><td class="ep-mono">[1, 3, 2]</td><td class="ep-left">(11)</td><td class="ep-left">不能构成三角形</td></tr>
<tr><td class="ep-mono">7</td><td class="ep-mono">[3, 1, 2]</td><td class="ep-left">(12)</td><td class="ep-left">不能构成三角形</td></tr>
<tr><td class="ep-mono">8</td><td class="ep-mono">[3, 3, 4]</td><td class="ep-left">(1),(2),(3),(4),(5),(6),(13)</td><td class="ep-left">等腰三角形</td></tr>
<tr><td class="ep-mono">9</td><td class="ep-mono">[3, 4, 4]</td><td class="ep-left">(1),(2),(3),(4),(5),(6),(14)</td><td class="ep-left">等腰三角形</td></tr>
<tr><td class="ep-mono">10</td><td class="ep-mono">[3, 4, 3]</td><td class="ep-left">(1),(2),(3),(4),(5),(6),(15)</td><td class="ep-left">等腰三角形</td></tr>
<tr><td class="ep-mono">11</td><td class="ep-mono">[3, 4, 5]</td><td class="ep-left">(1),(2),(3),(4),(5),(6),(16)</td><td class="ep-left">非等腰三角形（一般三角形）</td></tr>
<tr><td class="ep-mono">12</td><td class="ep-mono">[3, 3, 3]</td><td class="ep-left">(1),(2),(3),(4),(5),(6),(17)</td><td class="ep-left">等边三角形</td></tr>
<tr><td class="ep-mono">13</td><td class="ep-mono">[3, 4, 4]</td><td class="ep-left">(1),(2),(3),(4),(5),(6),(14),(18)</td><td class="ep-left">非等边三角形（等腰三角形）</td></tr>
<tr><td class="ep-mono">14</td><td class="ep-mono">[3, 4, 3]</td><td class="ep-left">(1),(2),(3),(4),(5),(6),(15),(19)</td><td class="ep-left">非等边三角形（等腰三角形）</td></tr>
<tr><td class="ep-mono">15</td><td class="ep-mono">[3, 3, 4]</td><td class="ep-left">(1),(2),(3),(4),(5),(6),(13),(20)</td><td class="ep-left">非等边三角形（等腰三角形）</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- 本题直接对应教材 p.240–241 表 10-4 与表 10-5，核心亮点是**把三个“大于 0”、三个“两边之和大于第三边”以及等腰/等边的全部组合全部拆分编号**。
- 如果卷面还要求考**边界值**，记得专门补 `A+B == C`（如 `[1, 2, 3]`，已覆盖！）以及 `A=0`（如 `[0, 4, 5]`）和负数（如 `[-1, 4, 5]`），防止程序误把 `>` 写成 `>=`。
:::

---

## 例题 3：用户名注册格式校验（规则 + 字符集 + 长度边界）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 3</span>等价类 + 边界值 —— 用户名注册校验</div>
<p><strong>【题目】</strong>某系统注册用户名规定：① 长度为 <code>6～12</code> 个字符；② 只能包含英文字母、数字和下划线；③ 必须以英文字母开头。输入合法提示“注册成功”；长度不符提示“用户名长度应为 6～12 位”；含非法字符提示“仅支持字母、数字和下划线”；首字符非字母提示“用户名须以字母开头”；为空提示“用户名不能为空”。请划分等价类并设计测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 等价类划分表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>输入条件</th><th>有效等价类</th><th>无效等价类</th></tr></thead>
<tbody>
<tr><td class="ep-left">是否为空</td><td class="ep-left">① 非空</td><td class="ep-left">② 空字符串 / 纯空格</td></tr>
<tr><td class="ep-left">长度</td><td class="ep-left">③ <code>6 ≤ length ≤ 12</code></td><td class="ep-left">④ <code>1 ≤ length ≤ 5</code><br>⑤ <code>length ≥ 13</code></td></tr>
<tr><td class="ep-left">字符集</td><td class="ep-left">⑥ 仅含字母、数字、下划线</td><td class="ep-left">⑦ 含非法字符（如 <code>@</code>、<code>#</code>、中文、空格）</td></tr>
<tr><td class="ep-left">首字符</td><td class="ep-left">⑧ 首字符为英文字母（<code>a-z/A-Z</code>）</td><td class="ep-left">⑨ 首字符为数字或下划线</td></tr>
</tbody>
</table></div>
<p class="ep-sec">2. 测试用例表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>输入用户名</th><th>覆盖等价类 / 边界</th><th>预期输出</th></tr></thead>
<tbody>
<tr><td class="ep-mono">TC1</td><td class="ep-mono">Abc_1234</td><td class="ep-left">①、③、⑥、⑧（常规有效，8 位）</td><td class="ep-left">注册成功</td></tr>
<tr><td class="ep-mono">TC2</td><td class="ep-mono">a12345</td><td class="ep-left">①、③、⑥、⑧（下边界，6 位）</td><td class="ep-left">注册成功</td></tr>
<tr><td class="ep-mono">TC3</td><td class="ep-mono">Z_1234567890</td><td class="ep-left">①、③、⑥、⑧（上边界，12 位）</td><td class="ep-left">注册成功</td></tr>
<tr><td class="ep-mono">TC4</td><td class="ep-mono">(空)</td><td class="ep-left">②（空输入）</td><td class="ep-left">用户名不能为空</td></tr>
<tr><td class="ep-mono">TC5</td><td class="ep-mono">a1234</td><td class="ep-left">④（长度离点，5 位）</td><td class="ep-left">用户名长度应为 6～12 位</td></tr>
<tr><td class="ep-mono">TC6</td><td class="ep-mono">a123456789012</td><td class="ep-left">⑤（长度离点，13 位）</td><td class="ep-left">用户名长度应为 6～12 位</td></tr>
<tr><td class="ep-mono">TC7</td><td class="ep-mono">abc@1234</td><td class="ep-left">⑦（含非法字符 <code>@</code>）</td><td class="ep-left">仅支持字母、数字和下划线</td></tr>
<tr><td class="ep-mono">TC8</td><td class="ep-mono">1abcdef</td><td class="ep-left">⑨（首字符为数字）</td><td class="ep-left">用户名须以字母开头</td></tr>
<tr><td class="ep-mono">TC9</td><td class="ep-mono">_abcdef</td><td class="ep-left">⑨（首字符为下划线）</td><td class="ep-left">用户名须以字母开头</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- 这类“多条规则 + 多句提示语”是最典型的黑盒考题。**务必检查每条无效用例只违反 1 条规则**：比如测首字符数字 `1abcdef` 时，长度是 7 位（合法）、字符也都在允许范围内，这样才能确保触发的一定是“用户名须以字母开头”，而不是长度提示！
- `TC7` 里的 `@` 恰好是 ASCII 中 `A(65)` 前一位的**次边界字符（64）**；若想更严谨，还可追加含 `[`（91）、`` ` ``（96）、`{`（123）的用例。
:::

---

## 例题 4：NextDate 下一天问题（边界值 + 闰年/大小月）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 4</span>等价类 + 边界值 —— 下一天（NextDate）</div>
<p><strong>【题目】</strong>某程序输入三个整数 <code>year</code>（<code>1900～2050</code>）、<code>month</code>（<code>1～12</code>）、<code>day</code>（<code>1～31</code>），合法时输出下一天的日期（格式 <code>YYYY-MM-DD</code>）；日期非法或超范围时输出“输入日期不合法”。请划分等价类并设计关键边界测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 等价类划分表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>输入条件</th><th>有效等价类</th><th>无效等价类</th></tr></thead>
<tbody>
<tr><td class="ep-left">年份 <code>year</code></td><td class="ep-left">① <code>1900～2050</code> 普通年<br>② <code>1900～2050</code> 闰年</td><td class="ep-left">③ <code>year &lt; 1900</code><br>④ <code>year &gt; 2050</code></td></tr>
<tr><td class="ep-left">月份 <code>month</code></td><td class="ep-left">⑤ 大月 <code>{1,3,5,7,8,10}</code><br>⑥ 小月 <code>{4,6,9,11}</code><br>⑦ 12 月 <code>{12}</code><br>⑧ 2 月 <code>{2}</code></td><td class="ep-left">⑨ <code>month &lt; 1</code><br>⑩ <code>month &gt; 12</code></td></tr>
<tr><td class="ep-left">日期 <code>day</code></td><td class="ep-left">⑪ <code>1～28</code><br>⑫ <code>29</code>（仅闰年 2 月及非 2 月合法）<br>⑬ <code>30</code>（非 2 月合法）<br>⑭ <code>31</code>（仅大月及 12 月合法）</td><td class="ep-left">⑮ <code>day &lt; 1</code><br>⑯ <code>day &gt; 31</code><br>⑰ 平年 2 月 <code>29</code> 日<br>⑱ 小月 <code>31</code> 日</td></tr>
</tbody>
</table></div>
<p class="ep-sec">2. 测试用例表（关键等价类与边界）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>输入 (year, month, day)</th><th>覆盖等价类 / 边界说明</th><th>预期输出</th></tr></thead>
<tbody>
<tr><td class="ep-mono">TC1</td><td class="ep-mono">(2023, 5, 15)</td><td class="ep-left">①、⑤、⑪（普通年常规日）</td><td class="ep-mono">2023-05-16</td></tr>
<tr><td class="ep-mono">TC2</td><td class="ep-mono">(2023, 5, 31)</td><td class="ep-left">①、⑤、⑭（大月月末跨月）</td><td class="ep-mono">2023-06-01</td></tr>
<tr><td class="ep-mono">TC3</td><td class="ep-mono">(2023, 4, 30)</td><td class="ep-left">①、⑥、⑬（小月月末跨月）</td><td class="ep-mono">2023-05-01</td></tr>
<tr><td class="ep-mono">TC4</td><td class="ep-mono">(2023, 12, 31)</td><td class="ep-left">①、⑦、⑭（年末跨年）</td><td class="ep-mono">2024-01-01</td></tr>
<tr><td class="ep-mono">TC5</td><td class="ep-mono">(2023, 2, 28)</td><td class="ep-left">①、⑧、⑪（平年 2 月月末）</td><td class="ep-mono">2023-03-01</td></tr>
<tr><td class="ep-mono">TC6</td><td class="ep-mono">(2024, 2, 28)</td><td class="ep-left">②、⑧、⑪（闰年 2 月 28 日）</td><td class="ep-mono">2024-02-29</td></tr>
<tr><td class="ep-mono">TC7</td><td class="ep-mono">(2024, 2, 29)</td><td class="ep-left">②、⑧、⑫（闰年 2 月月末）</td><td class="ep-mono">2024-03-01</td></tr>
<tr><td class="ep-mono">TC8</td><td class="ep-mono">(1900, 2, 28)</td><td class="ep-left">世纪年非闰年（下边界 1900）</td><td class="ep-mono">1900-03-01</td></tr>
<tr><td class="ep-mono">TC9</td><td class="ep-mono">(2000, 2, 28)</td><td class="ep-left">世纪年闰年（被 400 整除）</td><td class="ep-mono">2000-02-29</td></tr>
<tr><td class="ep-mono">TC10</td><td class="ep-mono">(1899, 6, 15)</td><td class="ep-left">③（年下界离点）</td><td class="ep-left">输入日期不合法</td></tr>
<tr><td class="ep-mono">TC11</td><td class="ep-mono">(2051, 6, 15)</td><td class="ep-left">④（年上界离点）</td><td class="ep-left">输入日期不合法</td></tr>
<tr><td class="ep-mono">TC12</td><td class="ep-mono">(2023, 0, 15)</td><td class="ep-left">⑨（月下界离点）</td><td class="ep-left">输入日期不合法</td></tr>
<tr><td class="ep-mono">TC13</td><td class="ep-mono">(2023, 13, 15)</td><td class="ep-left">⑩（月上界离点）</td><td class="ep-left">输入日期不合法</td></tr>
<tr><td class="ep-mono">TC14</td><td class="ep-mono">(2023, 5, 0)</td><td class="ep-left">⑮（日下界离点）</td><td class="ep-left">输入日期不合法</td></tr>
<tr><td class="ep-mono">TC15</td><td class="ep-mono">(2023, 5, 32)</td><td class="ep-left">⑯（日上界离点）</td><td class="ep-left">输入日期不合法</td></tr>
<tr><td class="ep-mono">TC16</td><td class="ep-mono">(2023, 2, 29)</td><td class="ep-left">⑰（平年 2 月非法 29 日）</td><td class="ep-left">输入日期不合法</td></tr>
<tr><td class="ep-mono">TC17</td><td class="ep-mono">(2023, 4, 31)</td><td class="ep-left">⑱（小月非法 31 日）</td><td class="ep-left">输入日期不合法</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- **“世纪年”是闰年判断的高频陷阱**：`1900` 能被 100 整除但不能被 400 整除，所以是**平年**；`2000` 能被 400 整除，所以是**闰年**。把 `TC8` 和 `TC9` 写进去非常加分。
- 同时注意**输入组合无效**（如小月 31 日、平年 2 月 29 日）虽然每个单字段都在 `[1, 31]` 内，但组合起来是非法日期。
:::

---

## 例题 5：自动售货机（教材经典因果图 + 判定表）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 5</span>因果图与判定表 —— 自动售货机</div>
<p><strong>【题目】</strong>有一个处理单价为 1 元 5 角的盒装饮料自动售货机软件。若投入 1 元 5 角硬币，按下“可乐”“雪碧”或“红茶”按钮，相应的饮料送出；若投入 2 元硬币，在送出饮料的同时退还 5 角硬币。请用因果图法列出状态表、因果约束、判定表并设计测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 原因、中间状态与结果编号</p>
<ul>
<li><strong>原因：</strong><code>c1</code> 投入 1 元 5 角；<code>c2</code> 投入 2 元；<code>c3</code> 按“可乐”；<code>c4</code> 按“雪碧”；<code>c5</code> 按“红茶”。</li>
<li><strong>中间状态：</strong><code>I1</code> 已投币（<code>c1 ∨ c2</code>）；<code>I2</code> 已按钮（<code>c3 ∨ c4 ∨ c5</code>）。</li>
<li><strong>结果：</strong><code>E1</code> 退还 5 角（<code>c2 ∧ I2</code>）；<code>E2</code> 送出可乐（<code>I1 ∧ c3</code>）；<code>E3</code> 送出雪碧（<code>I1 ∧ c4</code>）；<code>E4</code> 送出红茶（<code>I1 ∧ c5</code>）。</li>
<li><strong>约束：</strong><code>c1</code> 与 <code>c2</code> 互斥（<strong>E</strong>）；<code>c3</code>、<code>c4</code>、<code>c5</code> 两两互斥（<strong>E</strong>）。</li>
</ul>
<p class="ep-sec">2. 因果关系示意图</p>
<div class="ep-svg-box"><svg viewBox="0 0 600 220" width="560" height="205" role="img" aria-label="自动售货机因果图">
<text x="18" y="34" font-size="12">c1: 投1.5元</text>
<text x="18" y="68" font-size="12">c2: 投2元</text>
<text x="18" y="118" font-size="12">c3: 可乐</text>
<text x="18" y="152" font-size="12">c4: 雪碧</text>
<text x="18" y="186" font-size="12">c5: 红茶</text>
<path d="M 102 30 Q 86 47 102 64" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="4,3"/>
<text x="76" y="51" font-size="11" font-weight="700">E</text>
<path d="M 102 114 Q 82 148 102 182" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="4,3"/>
<text x="74" y="152" font-size="11" font-weight="700">E</text>
<line x1="108" y1="30" x2="215" y2="46" stroke="#111111" stroke-width="1.3"/>
<line x1="108" y1="64" x2="215" y2="52" stroke="#111111" stroke-width="1.3"/>
<circle cx="228" cy="49" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="228" y="53" text-anchor="middle" font-size="12">∨</text>
<line x1="241" y1="49" x2="288" y2="49" stroke="#111111" stroke-width="1.3"/>
<text x="302" y="53" text-anchor="middle" font-size="12" font-weight="700">I1</text>
<line x1="108" y1="114" x2="215" y2="143" stroke="#111111" stroke-width="1.3"/>
<line x1="108" y1="148" x2="215" y2="148" stroke="#111111" stroke-width="1.3"/>
<line x1="108" y1="182" x2="215" y2="153" stroke="#111111" stroke-width="1.3"/>
<circle cx="228" cy="148" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="228" y="152" text-anchor="middle" font-size="12">∨</text>
<line x1="241" y1="148" x2="288" y2="148" stroke="#111111" stroke-width="1.3"/>
<text x="302" y="152" text-anchor="middle" font-size="12" font-weight="700">I2</text>
<line x1="108" y1="64" x2="405" y2="32" stroke="#111111" stroke-width="1" stroke-dasharray="3,2"/>
<line x1="316" y1="148" x2="405" y2="40" stroke="#111111" stroke-width="1" stroke-dasharray="3,2"/>
<circle cx="418" cy="36" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="418" y="40" text-anchor="middle" font-size="12">∧</text>
<line x1="431" y1="36" x2="480" y2="36" stroke="#111111" stroke-width="1.3"/>
<text x="488" y="40" font-size="12">E1: 退5角</text>
<line x1="316" y1="49" x2="405" y2="82" stroke="#111111" stroke-width="1"/>
<line x1="108" y1="114" x2="405" y2="88" stroke="#111111" stroke-width="1"/>
<circle cx="418" cy="86" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="418" y="90" text-anchor="middle" font-size="12">∧</text>
<line x1="431" y1="86" x2="480" y2="86" stroke="#111111" stroke-width="1.3"/>
<text x="488" y="90" font-size="12">E2: 送可乐</text>
<line x1="316" y1="49" x2="405" y2="132" stroke="#111111" stroke-width="1"/>
<line x1="108" y1="148" x2="405" y2="138" stroke="#111111" stroke-width="1"/>
<circle cx="418" cy="136" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="418" y="140" text-anchor="middle" font-size="12">∧</text>
<line x1="431" y1="136" x2="480" y2="136" stroke="#111111" stroke-width="1.3"/>
<text x="488" y="140" font-size="12">E3: 送雪碧</text>
<line x1="316" y1="49" x2="405" y2="182" stroke="#111111" stroke-width="1"/>
<line x1="108" y1="182" x2="405" y2="188" stroke="#111111" stroke-width="1"/>
<circle cx="418" cy="186" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="418" y="190" text-anchor="middle" font-size="12">∧</text>
<line x1="431" y1="186" x2="480" y2="186" stroke="#111111" stroke-width="1.3"/>
<text x="488" y="190" font-size="12">E4: 送红茶</text>
</svg></div>
<p class="ep-sec">3. 判定表（已按互斥约束剔除不可能组合，1=出现，0=不出现）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>分类</th><th>项目</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead>
<tbody>
<tr><td rowspan="5">输入</td><td class="ep-left"><code>c1</code> 投1.5元</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>c2</code> 投2元</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>c3</code> 按可乐</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>c4</code> 按雪碧</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>c5</code> 按红茶</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr class="ep-sep"><td rowspan="4">输出</td><td class="ep-left"><code>E1</code> 退5角</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>E2</code> 送可乐</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>E3</code> 送雪碧</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>E4</code> 送红茶</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
</tbody>
</table></div>
<p class="ep-sec">4. 有效测试用例表（列 1、2、3、5、6、7）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>对应列</th><th>输入操作</th><th>预期输出</th></tr></thead>
<tbody>
<tr><td class="ep-mono">TC1</td><td class="ep-mono">1</td><td class="ep-left">投入 1 元 5 角，按“可乐”按钮</td><td class="ep-left">送出“可乐”饮料</td></tr>
<tr><td class="ep-mono">TC2</td><td class="ep-mono">2</td><td class="ep-left">投入 1 元 5 角，按“雪碧”按钮</td><td class="ep-left">送出“雪碧”饮料</td></tr>
<tr><td class="ep-mono">TC3</td><td class="ep-mono">3</td><td class="ep-left">投入 1 元 5 角，按“红茶”按钮</td><td class="ep-left">送出“红茶”饮料</td></tr>
<tr><td class="ep-mono">TC4</td><td class="ep-mono">5</td><td class="ep-left">投入 2 元，按“可乐”按钮</td><td class="ep-left">退还 5 角硬币，送出“可乐”饮料</td></tr>
<tr><td class="ep-mono">TC5</td><td class="ep-mono">6</td><td class="ep-left">投入 2 元，按“雪碧”按钮</td><td class="ep-left">退还 5 角硬币，送出“雪碧”饮料</td></tr>
<tr><td class="ep-mono">TC6</td><td class="ep-mono">7</td><td class="ep-left">投入 2 元，按“红茶”按钮</td><td class="ep-left">退还 5 角硬币，送出“红茶”饮料</td></tr>
</tbody>
</table></div>
<p class="ep-foot">注：列 4、8（投币未按钮）、列 9–11（未投币只按钮）、列 12（既未投币也未按钮）均应“无饮料输出，保持待机状态”。</p>
</div>

::: tip 讲解
- 本题来自教材 p.246–248。注意原书表 10-8 漏了第 12 列（全 0 状态），上表已完整补全；且实际考试若要求测无操作/非法操作，只需补列 4、8、9–11 对应用例并写明预期“不送出饮料/不找零”。
- **画因果图诀窍**：引入中间节点 `I1`（已投币）和 `I2`（已按钮）能把连线减少一半，卷面更整洁！
:::

---

## 例题 6：字符校验与文件修改（教材 p.269 思考题 2）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 6</span>因果图与判定表 —— 首尾字符格式校验</div>
<p><strong>【题目】</strong>程序的规格说明要求：输入的第一个字符必须是“<code>#</code>”或“<code>*</code>”，第二个字符必须是一个数字，在此情况下进行文件的修改；如果第一个字符不是“<code>#</code>”或“<code>*</code>”，则给出信息 <code>N</code>；如果第二个字符不是数字，则给出信息 <code>M</code>。请列出原因与结果、绘制因果图与判定表，并给出相应的测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 原因、中间状态与结果编号</p>
<ul>
<li><strong>原因：</strong><code>c1</code> 第一个字符是 <code>#</code>；<code>c2</code> 第一个字符是 <code>*</code>；<code>c3</code> 第二个字符是数字。</li>
<li><strong>中间状态：</strong><code>I1</code> 第一个字符合法（<code>c1 ∨ c2</code>）。</li>
<li><strong>结果：</strong><code>E1</code> 修改文件（<code>I1 ∧ c3</code>）；<code>E2</code> 给出信息 <code>N</code>（<code>~I1</code>）；<code>E3</code> 给出信息 <code>M</code>（<code>~c3</code>）。</li>
<li><strong>约束：</strong><code>c1</code> 与 <code>c2</code> 互斥（<strong>E</strong>，同一位置不可能同时是 <code>#</code> 和 <code>*</code>）。</li>
</ul>
<p class="ep-sec">2. 因果图</p>
<div class="ep-svg-box"><svg viewBox="0 0 540 165" width="510" height="155" role="img" aria-label="例题6因果图">
<text x="16" y="34" font-size="12">c1: 首字符#</text>
<text x="16" y="74" font-size="12">c2: 首字符*</text>
<text x="16" y="130" font-size="12">c3: 次字符数字</text>
<path d="M 102 30 Q 86 50 102 70" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="4,3"/>
<text x="76" y="54" font-size="11" font-weight="700">E</text>
<line x1="112" y1="30" x2="205" y2="48" stroke="#111111" stroke-width="1.3"/>
<line x1="112" y1="70" x2="205" y2="54" stroke="#111111" stroke-width="1.3"/>
<circle cx="218" cy="51" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="218" y="55" text-anchor="middle" font-size="12">∨</text>
<line x1="231" y1="51" x2="275" y2="51" stroke="#111111" stroke-width="1.3"/>
<text x="288" y="55" text-anchor="middle" font-size="12" font-weight="700">I1</text>
<line x1="300" y1="51" x2="380" y2="34" stroke="#111111" stroke-width="1.2"/>
<line x1="112" y1="126" x2="380" y2="40" stroke="#111111" stroke-width="1.2"/>
<circle cx="393" cy="37" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="393" y="41" text-anchor="middle" font-size="12">∧</text>
<line x1="406" y1="37" x2="444" y2="37" stroke="#111111" stroke-width="1.3"/>
<text x="450" y="41" font-size="12">E1: 修改文件</text>
<line x1="300" y1="51" x2="444" y2="88" stroke="#111111" stroke-width="1.2"/>
<text x="372" y="64" font-size="13" font-weight="700">~</text>
<text x="450" y="92" font-size="12">E2: 信息 N</text>
<line x1="112" y1="126" x2="444" y2="126" stroke="#111111" stroke-width="1.2"/>
<text x="372" y="121" font-size="13" font-weight="700">~</text>
<text x="450" y="130" font-size="12">E3: 信息 M</text>
</svg></div>
<p class="ep-sec">3. 判定表（剔除 c1=1 且 c2=1 的不可能列，共 6 列）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>分类</th><th>项目</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
<tbody>
<tr><td rowspan="3">原因</td><td class="ep-left"><code>c1</code> 首字符为 <code>#</code></td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>c2</code> 首字符为 <code>*</code></td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>c3</code> 次字符为数字</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td></tr>
<tr class="ep-sep"><td rowspan="3">结果</td><td class="ep-left"><code>E1</code> 修改文件</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>E2</code> 给出信息 <code>N</code></td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td class="ep-left"><code>E3</code> 给出信息 <code>M</code></td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td></tr>
</tbody>
</table></div>
<p class="ep-sec">4. 测试用例表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>对应列</th><th>输入字符串</th><th>预期输出</th></tr></thead>
<tbody>
<tr><td class="ep-mono">TC1</td><td class="ep-mono">1</td><td class="ep-mono">#5</td><td class="ep-left">修改文件</td></tr>
<tr><td class="ep-mono">TC2</td><td class="ep-mono">2</td><td class="ep-mono">#a</td><td class="ep-left">给出信息 M</td></tr>
<tr><td class="ep-mono">TC3</td><td class="ep-mono">3</td><td class="ep-mono">*8</td><td class="ep-left">修改文件</td></tr>
<tr><td class="ep-mono">TC4</td><td class="ep-mono">4</td><td class="ep-mono">*b</td><td class="ep-left">给出信息 M</td></tr>
<tr><td class="ep-mono">TC5</td><td class="ep-mono">5</td><td class="ep-mono">a5</td><td class="ep-left">给出信息 N</td></tr>
<tr><td class="ep-mono">TC6</td><td class="ep-mono">6</td><td class="ep-mono">ab</td><td class="ep-left">同时给出信息 N 和信息 M</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- 这道题最容易漏的是**第 6 列（`ab`）**：如果程序用 `if ... else if ...` 串联校验，就只会输出 `N` 而不会输出 `M`；判定表把两项同时为假的情况清晰地暴露了出来，阅卷时写全 6 列最稳妥。
- `c1` 与 `c2` 标明 **`E`（互斥）** 后，原 `2³ = 8` 种组合精确减为 `6` 列。
:::

---

## 例题 7：年薪制 / 非年薪制员工扣罚（教材 p.269 思考题 4）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 7</span>因果图与判定表 —— 员工过失扣罚规则</div>
<p><strong>【题目】</strong>某模块的需求规格说明如下：① 年薪制员工：严重过失，扣年终风险金的 <code>4%</code>；过失，扣年终风险金的 <code>2%</code>。② 非年薪制员工：严重过失，扣当月薪资的 <code>8%</code>；过失，扣当月薪资的 <code>4%</code>。请绘制因果图和判定表，并给出相应的测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 原因与结果编号</p>
<ul>
<li><strong>原因：</strong><code>c1</code> 年薪制员工；<code>c2</code> 非年薪制员工；<code>c3</code> 严重过失；<code>c4</code> 一般过失。</li>
<li><strong>结果：</strong><code>E1</code> 扣年终风险金 4%；<code>E2</code> 扣年终风险金 2%；<code>E3</code> 扣当月薪资 8%；<code>E4</code> 扣当月薪资 4%。</li>
<li><strong>约束：</strong><code>c1</code> 与 <code>c2</code> 唯一（<strong>O</strong>，必为二者之一）；<code>c3</code> 与 <code>c4</code> 互斥（<strong>E</strong>，同一次考核只按一档定性）。</li>
</ul>
<p class="ep-sec">2. 因果图</p>
<div class="ep-svg-box"><svg viewBox="0 0 600 210" width="560" height="196" role="img" aria-label="例题7因果图">
<text x="16" y="34" font-size="12">c1: 年薪制</text>
<text x="16" y="72" font-size="12">c2: 非年薪制</text>
<text x="16" y="136" font-size="12">c3: 严重过失</text>
<text x="16" y="174" font-size="12">c4: 一般过失</text>
<path d="M 102 30 Q 86 49 102 68" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="4,3"/>
<text x="74" y="53" font-size="11" font-weight="700">O</text>
<path d="M 102 132 Q 86 151 102 170" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="4,3"/>
<text x="74" y="155" font-size="11" font-weight="700">E</text>
<line x1="110" y1="30" x2="365" y2="30" stroke="#111111" stroke-width="1.2"/>
<line x1="110" y1="132" x2="365" y2="38" stroke="#111111" stroke-width="1.2"/>
<circle cx="378" cy="34" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="378" y="38" text-anchor="middle" font-size="12">∧</text>
<line x1="391" y1="34" x2="432" y2="34" stroke="#111111" stroke-width="1.3"/>
<text x="438" y="38" font-size="12">E1: 扣年终风险金 4%</text>
<line x1="110" y1="30" x2="365" y2="74" stroke="#111111" stroke-width="1.2"/>
<line x1="110" y1="170" x2="365" y2="82" stroke="#111111" stroke-width="1.2"/>
<circle cx="378" cy="78" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="378" y="82" text-anchor="middle" font-size="12">∧</text>
<line x1="391" y1="78" x2="432" y2="78" stroke="#111111" stroke-width="1.3"/>
<text x="438" y="82" font-size="12">E2: 扣年终风险金 2%</text>
<line x1="110" y1="68" x2="365" y2="122" stroke="#111111" stroke-width="1.2"/>
<line x1="110" y1="132" x2="365" y2="130" stroke="#111111" stroke-width="1.2"/>
<circle cx="378" cy="126" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="378" y="130" text-anchor="middle" font-size="12">∧</text>
<line x1="391" y1="126" x2="432" y2="126" stroke="#111111" stroke-width="1.3"/>
<text x="438" y="130" font-size="12">E3: 扣当月薪资 8%</text>
<line x1="110" y1="68" x2="365" y2="166" stroke="#111111" stroke-width="1.2"/>
<line x1="110" y1="170" x2="365" y2="174" stroke="#111111" stroke-width="1.2"/>
<circle cx="378" cy="170" r="13" fill="#ffffff" stroke="#111111" stroke-width="1.3"/>
<text x="378" y="174" text-anchor="middle" font-size="12">∧</text>
<line x1="391" y1="170" x2="432" y2="170" stroke="#111111" stroke-width="1.3"/>
<text x="438" y="174" font-size="12">E4: 扣当月薪资 4%</text>
<text x="300" y="200" text-anchor="middle" class="ep-sub" style="font-size:10.5px">约束：c1、c2 为唯一（O）；c3、c4 为互斥（E，允许均不发生即无过失）</text>
</svg></div>
<p class="ep-sec">3. 判定表（剔除不可能组合，保留 4 有效列 + 2 无过失列）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>分类</th><th>项目</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
<tbody>
<tr><td rowspan="4">原因</td><td class="ep-left"><code>c1</code> 年薪制</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td class="ep-left"><code>c2</code> 非年薪制</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td class="ep-left"><code>c3</code> 严重过失</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>c4</code> 过失</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr class="ep-sep"><td rowspan="4">结果</td><td class="ep-left"><code>E1</code> 扣年终风险金 4%</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>E2</code> 扣年终风险金 2%</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>E3</code> 扣当月薪资 8%</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td class="ep-left"><code>E4</code> 扣当月薪资 4%</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
</tbody>
</table></div>
<p class="ep-sec">4. 测试用例表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>对应列</th><th>员工类型</th><th>过失等级</th><th>预期输出</th></tr></thead>
<tbody>
<tr><td class="ep-mono">TC1</td><td class="ep-mono">1</td><td>年薪制</td><td>严重过失</td><td class="ep-left">扣年终风险金的 4%</td></tr>
<tr><td class="ep-mono">TC2</td><td class="ep-mono">2</td><td>年薪制</td><td>过失</td><td class="ep-left">扣年终风险金的 2%</td></tr>
<tr><td class="ep-mono">TC3</td><td class="ep-mono">3</td><td>非年薪制</td><td>严重过失</td><td class="ep-left">扣当月薪资的 8%</td></tr>
<tr><td class="ep-mono">TC4</td><td class="ep-mono">4</td><td>非年薪制</td><td>过失</td><td class="ep-left">扣当月薪资的 4%</td></tr>
<tr><td class="ep-mono">TC5</td><td class="ep-mono">5</td><td>年薪制</td><td>无过失</td><td class="ep-left">不扣款</td></tr>
<tr><td class="ep-mono">TC6</td><td class="ep-mono">6</td><td>非年薪制</td><td>无过失</td><td class="ep-left">不扣款</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- 本题展示了**约束 `O`（唯一，有且仅有一个成立）与 `E`（互斥，最多一个成立）的区别**：员工薪酬制度非此即彼用 `O`；过失等级允许“无过失”用 `E`。
- 补充列 5、6（无过失）可避免程序在正常员工身上误扣款，非常体现测试思维。
:::

---

## 例题 8：百分制成绩等级评定（多区间等价类 + 全边界值）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 8</span>等价类 + 边界值 —— 百分制成绩等级评定</div>
<p><strong>【题目】</strong>输入一个 <code>0～100</code> 的整数成绩 <code>score</code>，规则如下：<code>90～100</code> 为“优秀”，<code>80～89</code> 为“良好”，<code>70～79</code> 为“中等”，<code>60～69</code> 为“及格”，<code>0～59</code> 为“不及格”。若输入非整数或不在 <code>0～100</code> 范围内，输出“请输入 0～100 的整数”。请划分等价类并设计覆盖所有边界值的测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 等价类划分表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>输入条件</th><th>有效等价类</th><th>无效等价类</th></tr></thead>
<tbody>
<tr><td class="ep-left">成绩 <code>score</code></td><td class="ep-left">① <code>[90, 100]</code> 整数（优秀）<br>② <code>[80, 89]</code> 整数（良好）<br>③ <code>[70, 79]</code> 整数（中等）<br>④ <code>[60, 69]</code> 整数（及格）<br>⑤ <code>[0, 59]</code> 整数（不及格）</td><td class="ep-left">⑥ <code>score &lt; 0</code><br>⑦ <code>score &gt; 100</code><br>⑧ 非整数（小数/字母/符号）<br>⑨ 空输入</td></tr>
</tbody>
</table></div>
<p class="ep-sec">2. 测试用例表（等价类 + 全部区间边界）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>输入 score</th><th>覆盖等价类 / 边界说明</th><th>预期输出</th></tr></thead>
<tbody>
<tr><td class="ep-mono">TC1</td><td class="ep-mono">100</td><td class="ep-left">①（上边界）</td><td class="ep-left">优秀</td></tr>
<tr><td class="ep-mono">TC2</td><td class="ep-mono">90</td><td class="ep-left">①（下边界）</td><td class="ep-left">优秀</td></tr>
<tr><td class="ep-mono">TC3</td><td class="ep-mono">89</td><td class="ep-left">②（上边界）</td><td class="ep-left">良好</td></tr>
<tr><td class="ep-mono">TC4</td><td class="ep-mono">80</td><td class="ep-left">②（下边界）</td><td class="ep-left">良好</td></tr>
<tr><td class="ep-mono">TC5</td><td class="ep-mono">79</td><td class="ep-left">③（上边界）</td><td class="ep-left">中等</td></tr>
<tr><td class="ep-mono">TC6</td><td class="ep-mono">70</td><td class="ep-left">③（下边界）</td><td class="ep-left">中等</td></tr>
<tr><td class="ep-mono">TC7</td><td class="ep-mono">69</td><td class="ep-left">④（上边界）</td><td class="ep-left">及格</td></tr>
<tr><td class="ep-mono">TC8</td><td class="ep-mono">60</td><td class="ep-left">④（下边界）</td><td class="ep-left">及格</td></tr>
<tr><td class="ep-mono">TC9</td><td class="ep-mono">59</td><td class="ep-left">⑤（上边界）</td><td class="ep-left">不及格</td></tr>
<tr><td class="ep-mono">TC10</td><td class="ep-mono">0</td><td class="ep-left">⑤（下边界）</td><td class="ep-left">不及格</td></tr>
<tr><td class="ep-mono">TC11</td><td class="ep-mono">-1</td><td class="ep-left">⑥（下界离点）</td><td class="ep-left">请输入 0～100 的整数</td></tr>
<tr><td class="ep-mono">TC12</td><td class="ep-mono">101</td><td class="ep-left">⑦（上界离点）</td><td class="ep-left">请输入 0～100 的整数</td></tr>
<tr><td class="ep-mono">TC13</td><td class="ep-mono">85.5</td><td class="ep-left">⑧（小数）</td><td class="ep-left">请输入 0～100 的整数</td></tr>
<tr><td class="ep-mono">TC14</td><td class="ep-mono">abc</td><td class="ep-left">⑧（字母）</td><td class="ep-left">请输入 0～100 的整数</td></tr>
<tr><td class="ep-mono">TC15</td><td class="ep-mono">(空)</td><td class="ep-left">⑨（空输入）</td><td class="ep-left">请输入 0～100 的整数</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- **多区间等价类（分段函数）**最容易漏掉相邻区间的“贴边点”（如 `89/90`、`59/60`），程序只要把 `>= 60` 误写成 `> 60`，`60` 分立刻就能抓出 Bug！
- 所有 5 个有效区间都被上/下端点夹住，外加 `-1`、`101`、小数、字母、空值，是黑盒考题里的满分模板。
:::
