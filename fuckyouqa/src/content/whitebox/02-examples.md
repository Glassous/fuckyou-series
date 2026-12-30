---
title: 白盒测试例题与标准答案（纯享版）
order: 2
desc: 6 道覆盖语句/判定/条件/判定-条件/条件组合/路径/基本路径与不可执行路径的完整大题；题目、SVG 图与标准黑板表格全部为白底黑字纯享版 HTML，每题下方附带讲解。
tags:
  - 超重要
  - 重点
---

# 白盒测试例题与标准答案（纯享版）

下方 **6 道例题的题目、流程图、交叉路径图与标准答题表** 均采用独立的白底黑字打印纸排版（不接入站点暗色/彩色主题），全部用例数值已逐行验算核对；每道题答案下方附带**主题自适应的讲解**。

---

## 例题 1：经典复合条件双判定（教材图 11-3 · 全五种覆盖）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 1</span>五种逻辑覆盖 —— 经典复合条件程序（教材图 11-3）</div>
<p><strong>【题目】</strong>针对以下程序段，请：① 画出流程图并统一编号；② 分别用<strong>语句覆盖、判定覆盖、条件覆盖、判定-条件覆盖、路径覆盖</strong>设计测试用例（采用标准横向对齐表格格式）。</p>
<pre><code>if ((a &gt; 1) &amp;&amp; (b == 0))   // 判定 A
    x = x / a;              // 语句 B
if ((a == 2) || (x &gt; 1))    // 判定 C
    x = x + 1;              // 语句 D
cout &lt;&lt; x;                  // 结束 Z（输出 x）</code></pre>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 流程图与条件记号</p>
<div class="ep-svg-box"><svg viewBox="0 0 560 225" width="520" height="209" role="img" aria-label="例题1流程图与A到C交叉路径图">
<rect x="65" y="10" width="90" height="28" rx="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="28" text-anchor="middle" font-size="12">S: 开始</text>
<line x1="110" y1="38" x2="110" y2="54" stroke="#111111" stroke-width="1.3"/>
<polygon points="110,58 106,50 114,50" fill="#111111"/>
<polygon points="110,58 195,82 110,106 25,82" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="86" text-anchor="middle" font-size="11">A: a&gt;1 &amp;&amp; b==0</text>
<line x1="195" y1="82" x2="218" y2="82" stroke="#111111" stroke-width="1.3"/>
<text x="205" y="76" font-size="10.5">T</text>
<rect x="218" y="67" width="84" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="260" y="86" text-anchor="middle" font-size="11">B: x = x/a</text>
<path d="M 260 97 L 260 118 L 110 118" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="106" x2="110" y2="128" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="118" font-size="10.5">F</text>
<polygon points="110,128 195,152 110,176 25,152" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="156" text-anchor="middle" font-size="11">C: a==2 || x&gt;1</text>
<line x1="195" y1="152" x2="218" y2="152" stroke="#111111" stroke-width="1.3"/>
<text x="205" y="146" font-size="10.5">T</text>
<rect x="218" y="137" width="84" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="260" y="156" text-anchor="middle" font-size="11">D: x = x+1</text>
<path d="M 260 167 L 260 198 L 160 198" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="176" x2="110" y2="188" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="186" font-size="10.5">F</text>
<rect x="58" y="188" width="104" height="28" rx="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="206" text-anchor="middle" font-size="11.5">Z: 输出 x / 结束</text>
<line x1="335" y1="18" x2="335" y2="212" stroke="#cccccc" stroke-width="1" stroke-dasharray="4,3"/>
<text x="448" y="28" text-anchor="middle" font-size="12" font-weight="700">A(T/F) → C(T/F) 四路径交叉图</text>
<text x="405" y="54" text-anchor="middle" font-size="12" font-weight="700">T</text>
<text x="495" y="54" text-anchor="middle" font-size="12" font-weight="700">F</text>
<text x="364" y="76" text-anchor="middle" font-size="12" font-weight="700">A</text>
<text x="364" y="176" text-anchor="middle" font-size="12" font-weight="700">C</text>
<circle cx="405" cy="72" r="4.5" fill="#111111"/>
<circle cx="495" cy="72" r="4.5" fill="#111111"/>
<circle cx="405" cy="172" r="4.5" fill="#111111"/>
<circle cx="495" cy="172" r="4.5" fill="#111111"/>
<line x1="402" y1="76" x2="402" y2="163" stroke="#111111" stroke-width="1.8"/>
<polygon points="402,168 398,160 406,160" fill="#111111"/>
<line x1="498" y1="76" x2="498" y2="163" stroke="#111111" stroke-width="1.8"/>
<polygon points="498,168 494,160 502,160" fill="#111111"/>
<path d="M 408 76 C 408 115, 492 115, 492 163" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
<polygon points="492,168 488,160 496,160" fill="#111111"/>
<path d="M 492 76 C 492 115, 408 115, 408 163" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
<polygon points="408,168 404,160 412,160" fill="#111111"/>
<text x="448" y="198" text-anchor="middle" class="ep-sub" style="font-size:10px">4 条路径：TA→TC / TA→FC / FA→TC / FA→FC</text>
</svg></div>
<div class="ep-table-wrap"><table>
<thead><tr><th>编号</th><th>原子条件</th><th>真（T）</th><th>假（t）</th></tr></thead>
<tbody>
<tr><td>1</td><td class="ep-mono">a &gt; 1</td><td class="ep-mono">T1：a &gt; 1</td><td class="ep-mono">t1：a ≤ 1</td></tr>
<tr><td>2</td><td class="ep-mono">b == 0</td><td class="ep-mono">T2：b == 0</td><td class="ep-mono">t2：b ≠ 0</td></tr>
<tr><td>3</td><td class="ep-mono">a == 2</td><td class="ep-mono">T3：a == 2</td><td class="ep-mono">t3：a ≠ 2</td></tr>
<tr><td>4</td><td class="ep-mono">x &gt; 1</td><td class="ep-mono">T4：x &gt; 1</td><td class="ep-mono">t4：x ≤ 1</td></tr>
</tbody>
</table></div>
<p class="ep-sec">2. 黑板标准格式测试用例表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>覆盖方法</th><th>路径</th><th>a</th><th>b</th><th>x(初)</th><th>输出 x</th><th>A</th><th>C</th><th>条件真假</th></tr></thead>
<tbody>
<tr><td class="ep-left ep-nw">语句覆盖</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">2</td><td class="ep-mono">0</td><td class="ep-mono">24</td><td class="ep-mono">13</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="2">判定覆盖</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">2</td><td class="ep-mono">0</td><td class="ep-mono">24</td><td class="ep-mono">13</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr><td class="ep-mono">SACZ</td><td class="ep-mono">1</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-mono">t1 T2 t3 t4</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="2">条件覆盖</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">2</td><td class="ep-mono">0</td><td class="ep-mono">24</td><td class="ep-mono">13</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr><td class="ep-mono">SACZ</td><td class="ep-mono">0</td><td class="ep-mono">1</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-mono">t1 t2 t3 t4</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="3">判定-条件覆盖</td><td class="ep-mono">SACDZ</td><td class="ep-mono">1</td><td class="ep-mono">2</td><td class="ep-mono">3</td><td class="ep-mono">4</td><td class="ep-mono">FA</td><td class="ep-mono">TC</td><td class="ep-mono">t1 t2 t3 T4</td></tr>
<tr><td class="ep-mono">SABCDZ</td><td class="ep-mono">2</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">1</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 t4</td></tr>
<tr><td class="ep-mono">SABCZ</td><td class="ep-mono">3</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">TA</td><td class="ep-mono">FC</td><td class="ep-mono">T1 T2 t3 t4</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="4">路径覆盖</td><td class="ep-mono">L1: SABCDZ</td><td class="ep-mono">2</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">1</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 t4</td></tr>
<tr><td class="ep-mono">L2: SABCZ</td><td class="ep-mono">3</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">TA</td><td class="ep-mono">FC</td><td class="ep-mono">T1 T2 t3 t4</td></tr>
<tr><td class="ep-mono">L3: SACDZ</td><td class="ep-mono">1</td><td class="ep-mono">2</td><td class="ep-mono">3</td><td class="ep-mono">4</td><td class="ep-mono">FA</td><td class="ep-mono">TC</td><td class="ep-mono">t1 t2 t3 T4</td></tr>
<tr><td class="ep-mono">L4: SACZ</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">0</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-mono">t1 T2 t3 t4</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- 注意 `判定-条件覆盖` 的 3 行（`FA TC`、`TA TC`、`TA FC`）与下方补上的 `L4`（`0, 0, 0` → `FA FC`）正好拼齐全部 4 条路径！
- 第 8 行 `(3, 0, 0)`：执行 `B` 后 `x = 0/3 = 0`，`C` 中 `3==2` 与 `0>1` 均为假，跳过 `D`，所以路径一定是 **`SABCZ`**（不是 `SABCDZ`）。
:::

---

## 例题 2：双分支累加流程图（判定-条件覆盖 + 路径覆盖）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 2</span>判定-条件覆盖与路径覆盖 —— 双分支累加流程图</div>
<p><strong>【题目】</strong>针对下面给出的程序流程图（设初始值 <code>k = 0</code>，最终输出 <code>K</code>）：<br>1. 请用<strong>判定-条件覆盖</strong>方法设计测试用例；<br>2. 请用<strong>路径覆盖</strong>测试方法设计测试用例。</p>
<div class="ep-svg-box"><svg viewBox="0 0 560 245" width="520" height="228" role="img" aria-label="例题2流程图与A到D交叉路径图">
<rect x="65" y="10" width="90" height="26" rx="13" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="27" text-anchor="middle" font-size="11.5">S: 开始</text>
<line x1="110" y1="36" x2="110" y2="52" stroke="#111111" stroke-width="1.3"/>
<polygon points="110,56 106,48 114,48" fill="#111111"/>
<polygon points="110,56 192,80 110,104 28,80" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="84" text-anchor="middle" font-size="11">A: a&gt;0 || b&lt;0</text>
<line x1="192" y1="80" x2="216" y2="80" stroke="#111111" stroke-width="1.3"/>
<text x="202" y="74" font-size="10.5">Y</text>
<rect x="216" y="65" width="82" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="257" y="84" text-anchor="middle" font-size="11">B: K = k+b</text>
<line x1="110" y1="104" x2="110" y2="118" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="114" font-size="10.5">N</text>
<rect x="69" y="118" width="82" height="26" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="135" text-anchor="middle" font-size="11">C: K = k+a</text>
<path d="M 257 95 L 257 152 L 110 152" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="144" x2="110" y2="158" stroke="#111111" stroke-width="1.3"/>
<polygon points="110,162 172,182 110,202 48,182" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="186" text-anchor="middle" font-size="11">D: c &gt; 0</text>
<line x1="172" y1="182" x2="216" y2="182" stroke="#111111" stroke-width="1.3"/>
<text x="192" y="176" font-size="10.5">Y</text>
<rect x="216" y="167" width="82" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="257" y="186" text-anchor="middle" font-size="11">E: K = k+c</text>
<path d="M 257 197 L 257 224 L 156 224" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="202" x2="110" y2="212" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="210" font-size="10.5">N</text>
<rect x="64" y="212" width="92" height="24" rx="12" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="228" text-anchor="middle" font-size="11.5">Z: 结束</text>
<line x1="335" y1="18" x2="335" y2="232" stroke="#cccccc" stroke-width="1" stroke-dasharray="4,3"/>
<text x="448" y="28" text-anchor="middle" font-size="12" font-weight="700">A(T/F) → D(T/F) 四路径交叉图</text>
<text x="405" y="54" text-anchor="middle" font-size="12" font-weight="700">T</text>
<text x="495" y="54" text-anchor="middle" font-size="12" font-weight="700">F</text>
<text x="364" y="76" text-anchor="middle" font-size="12" font-weight="700">A</text>
<text x="364" y="186" text-anchor="middle" font-size="12" font-weight="700">D</text>
<circle cx="405" cy="72" r="4.5" fill="#111111"/>
<circle cx="495" cy="72" r="4.5" fill="#111111"/>
<circle cx="405" cy="182" r="4.5" fill="#111111"/>
<circle cx="495" cy="182" r="4.5" fill="#111111"/>
<line x1="402" y1="76" x2="402" y2="173" stroke="#111111" stroke-width="1.8"/>
<polygon points="402,178 398,170 406,170" fill="#111111"/>
<line x1="498" y1="76" x2="498" y2="173" stroke="#111111" stroke-width="1.8"/>
<polygon points="498,178 494,170 502,170" fill="#111111"/>
<path d="M 408 76 C 408 122, 492 122, 492 173" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
<polygon points="492,178 488,170 496,170" fill="#111111"/>
<path d="M 492 76 C 492 122, 408 122, 408 173" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
<polygon points="408,178 404,170 412,170" fill="#111111"/>
<text x="450" y="212" text-anchor="middle" class="ep-sub">实线：判定-条件覆盖（L1、L4）</text>
<text x="450" y="228" text-anchor="middle" class="ep-sub">虚线补全：L2、L3（共 4 条路径）</text>
</svg></div>
<div class="ep-ans-head">【标准答案】</div>
<div class="ep-table-wrap"><table>
<thead><tr><th>编号</th><th>原子条件</th><th>真（T）</th><th>假（t）</th></tr></thead>
<tbody>
<tr><td>1</td><td class="ep-mono">a &gt; 0</td><td class="ep-mono">T1：a &gt; 0</td><td class="ep-mono">t1：a ≤ 0</td></tr>
<tr><td>2</td><td class="ep-mono">b &lt; 0</td><td class="ep-mono">T2：b &lt; 0</td><td class="ep-mono">t2：b ≥ 0</td></tr>
<tr><td>3</td><td class="ep-mono">c &gt; 0</td><td class="ep-mono">T3：c &gt; 0</td><td class="ep-mono">t3：c ≤ 0</td></tr>
</tbody>
</table></div>
<p>设初始 <code>k = 0</code>，<code>K</code> 与 <code>k</code> 为同一累加变量。</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>覆盖方法</th><th>路径</th><th>a</th><th>b</th><th>c</th><th>k(初)</th><th>输出 K</th><th>A</th><th>D</th><th>条件真假</th></tr></thead>
<tbody>
<tr><td class="ep-left ep-nw" rowspan="2">1. 判定-条件覆盖</td><td class="ep-mono">SABDEZ</td><td class="ep-mono">1</td><td class="ep-mono">-2</td><td class="ep-mono">4</td><td class="ep-mono">0</td><td class="ep-mono">2</td><td class="ep-mono">TA</td><td class="ep-mono">TD</td><td class="ep-mono">T1 T2 T3</td></tr>
<tr><td class="ep-mono">SACDZ</td><td class="ep-mono">-1</td><td class="ep-mono">3</td><td class="ep-mono">-5</td><td class="ep-mono">0</td><td class="ep-mono">-1</td><td class="ep-mono">FA</td><td class="ep-mono">FD</td><td class="ep-mono">t1 t2 t3</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="4">2. 路径覆盖</td><td class="ep-mono">L1: SABDEZ</td><td class="ep-mono">1</td><td class="ep-mono">-2</td><td class="ep-mono">4</td><td class="ep-mono">0</td><td class="ep-mono">2</td><td class="ep-mono">TA</td><td class="ep-mono">TD</td><td class="ep-mono">T1 T2 T3</td></tr>
<tr><td class="ep-mono">L2: SABDZ</td><td class="ep-mono">1</td><td class="ep-mono">-2</td><td class="ep-mono">-5</td><td class="ep-mono">0</td><td class="ep-mono">-2</td><td class="ep-mono">TA</td><td class="ep-mono">FD</td><td class="ep-mono">T1 T2 t3</td></tr>
<tr><td class="ep-mono">L3: SACDEZ</td><td class="ep-mono">-1</td><td class="ep-mono">3</td><td class="ep-mono">4</td><td class="ep-mono">0</td><td class="ep-mono">3</td><td class="ep-mono">FA</td><td class="ep-mono">TD</td><td class="ep-mono">t1 t2 T3</td></tr>
<tr><td class="ep-mono">L4: SACDZ</td><td class="ep-mono">-1</td><td class="ep-mono">3</td><td class="ep-mono">-5</td><td class="ep-mono">0</td><td class="ep-mono">-1</td><td class="ep-mono">FA</td><td class="ep-mono">FD</td><td class="ep-mono">t1 t2 t3</td></tr>
</tbody>
</table></div>
<p class="ep-foot">短路求值补充：在判定-条件覆盖中若考虑 <code>||</code> 短路求值，可额外增加 <code>a=-1, b=-2, c=4, k=0 → K=2</code>（<code>TA TD</code>，<code>t1 T2 T3</code>，路径 <code>SABDEZ</code>）。</p>
</div>

::: tip 讲解
- 4 条路径的输出分别为 `2`、`-2`、`3`、`-1`，**互不重复**，手算和阅卷都一眼能分辨出到底走了哪一条路径。
- 如果题干没有给出 `k` 的初值，**一定要在表头单列 `k(初)` 并在文字里交代“设 k = 0”**，否则只写输出数字会让阅卷无从验证。
:::

---

## 例题 3：教材第 11 章思考题 2（含变量覆盖陷阱）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 3</span>逻辑覆盖综合 —— 含除法与变量重写（教材 p.293 思考题 2）</div>
<p><strong>【题目】</strong>针对下面一段 C++ 代码，画出编号流程图，并设计满足<strong>语句覆盖、判定覆盖、条件覆盖、判定-条件覆盖、路径覆盖</strong>的测试用例。</p>
<pre><code>if (a &gt; 18 &amp;&amp; b == 5)    // 判定 A
    c = a / b;           // 语句 B
if (a == 20 &amp;&amp; c &gt; 2)    // 判定 C
    c = c + 6;           // 语句 D
cout &lt;&lt; c;               // 结束 Z（输出 c）</code></pre>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 流程图与路径交叉图</p>
<div class="ep-svg-box"><svg viewBox="0 0 560 232" width="520" height="215" role="img" aria-label="例题3流程图与A到C四路径交叉图">
<rect x="65" y="10" width="90" height="28" rx="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="28" text-anchor="middle" font-size="12">S: 开始</text>
<line x1="110" y1="38" x2="110" y2="54" stroke="#111111" stroke-width="1.3"/>
<polygon points="110,58 106,50 114,50" fill="#111111"/>
<polygon points="110,58 195,82 110,106 25,82" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="86" text-anchor="middle" font-size="10.5">A: a&gt;18 &amp;&amp; b==5</text>
<line x1="195" y1="82" x2="218" y2="82" stroke="#111111" stroke-width="1.3"/>
<text x="205" y="76" font-size="10.5">T</text>
<rect x="218" y="67" width="84" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="260" y="86" text-anchor="middle" font-size="11">B: c = a/b</text>
<path d="M 260 97 L 260 118 L 110 118" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="106" x2="110" y2="128" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="118" font-size="10.5">F</text>
<polygon points="110,128 195,152 110,176 25,152" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="156" text-anchor="middle" font-size="10.5">C: a==20 &amp;&amp; c&gt;2</text>
<line x1="195" y1="152" x2="218" y2="152" stroke="#111111" stroke-width="1.3"/>
<text x="205" y="146" font-size="10.5">T</text>
<rect x="218" y="137" width="84" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="260" y="156" text-anchor="middle" font-size="11">D: c = c+6</text>
<path d="M 260 167 L 260 198 L 160 198" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="176" x2="110" y2="188" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="186" font-size="10.5">F</text>
<rect x="58" y="188" width="104" height="28" rx="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="206" text-anchor="middle" font-size="11.5">Z: 输出 c / 结束</text>
<line x1="335" y1="18" x2="335" y2="220" stroke="#cccccc" stroke-width="1" stroke-dasharray="4,3"/>
<text x="448" y="28" text-anchor="middle" font-size="12" font-weight="700">A(T/F) → C(T/F) 四路径交叉图</text>
<text x="405" y="54" text-anchor="middle" font-size="12" font-weight="700">T</text>
<text x="495" y="54" text-anchor="middle" font-size="12" font-weight="700">F</text>
<text x="364" y="76" text-anchor="middle" font-size="12" font-weight="700">A</text>
<text x="364" y="176" text-anchor="middle" font-size="12" font-weight="700">C</text>
<circle cx="405" cy="72" r="4.5" fill="#111111"/>
<circle cx="495" cy="72" r="4.5" fill="#111111"/>
<circle cx="405" cy="172" r="4.5" fill="#111111"/>
<circle cx="495" cy="172" r="4.5" fill="#111111"/>
<line x1="402" y1="76" x2="402" y2="163" stroke="#111111" stroke-width="1.8"/>
<polygon points="402,168 398,160 406,160" fill="#111111"/>
<line x1="498" y1="76" x2="498" y2="163" stroke="#111111" stroke-width="1.8"/>
<polygon points="498,168 494,160 502,160" fill="#111111"/>
<path d="M 408 76 C 408 118, 492 118, 492 163" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
<polygon points="492,168 488,160 496,160" fill="#111111"/>
<path d="M 492 76 C 492 118, 408 118, 408 163" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
<polygon points="408,168 404,160 412,160" fill="#111111"/>
<text x="394" y="124" text-anchor="end" font-size="10" font-weight="700">L1</text>
<text x="506" y="124" text-anchor="start" font-size="10" font-weight="700">L4</text>
<rect x="411" y="92" width="20" height="14" rx="2" fill="#ffffff"/>
<text x="421" y="102" text-anchor="middle" font-size="9.5">L2</text>
<rect x="469" y="92" width="20" height="14" rx="2" fill="#ffffff"/>
<text x="479" y="102" text-anchor="middle" font-size="9.5">L3</text>
<text x="448" y="200" text-anchor="middle" class="ep-sub" style="font-size:10px">实线：L1、L4（判定/条件/判定-条件）</text>
<text x="448" y="216" text-anchor="middle" class="ep-sub" style="font-size:10px">虚线补全：L2、L3（共 4 条路径）</text>
</svg></div>
<div class="ep-table-wrap"><table>
<thead><tr><th>编号</th><th>原子条件</th><th>真（T）</th><th>假（t）</th></tr></thead>
<tbody>
<tr><td>1</td><td class="ep-mono">a &gt; 18</td><td class="ep-mono">T1：a &gt; 18</td><td class="ep-mono">t1：a ≤ 18</td></tr>
<tr><td>2</td><td class="ep-mono">b == 5</td><td class="ep-mono">T2：b == 5</td><td class="ep-mono">t2：b ≠ 5</td></tr>
<tr><td>3</td><td class="ep-mono">a == 20</td><td class="ep-mono">T3：a == 20</td><td class="ep-mono">t3：a ≠ 20</td></tr>
<tr><td>4</td><td class="ep-mono">c &gt; 2</td><td class="ep-mono">T4：c &gt; 2</td><td class="ep-mono">t4：c ≤ 2</td></tr>
</tbody>
</table></div>
<p>注意：若执行了 <code>B</code>，<code>C</code> 中使用更新后的 <code>c = a / b</code>。</p>
<p class="ep-sec">2. 黑板标准格式测试用例表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>覆盖方法</th><th>路径</th><th>a</th><th>b</th><th>c(初)</th><th>输出 c</th><th>A</th><th>C</th><th>条件真假</th></tr></thead>
<tbody>
<tr><td class="ep-left ep-nw">语句覆盖</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">20</td><td class="ep-mono">5</td><td class="ep-mono">1</td><td class="ep-mono">10</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="2">判定覆盖</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">20</td><td class="ep-mono">5</td><td class="ep-mono">1</td><td class="ep-mono">10</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr><td class="ep-mono">SACZ</td><td class="ep-mono">15</td><td class="ep-mono">3</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-mono">t1 t2 t3 t4</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="2">条件覆盖</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">20</td><td class="ep-mono">5</td><td class="ep-mono">1</td><td class="ep-mono">10</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr><td class="ep-mono">SACZ</td><td class="ep-mono">15</td><td class="ep-mono">3</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-mono">t1 t2 t3 t4</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="2">判定-条件覆盖</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">20</td><td class="ep-mono">5</td><td class="ep-mono">1</td><td class="ep-mono">10</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr><td class="ep-mono">SACZ</td><td class="ep-mono">15</td><td class="ep-mono">3</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-mono">t1 t2 t3 t4</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="4">路径覆盖</td><td class="ep-mono">L1: SABCDZ</td><td class="ep-mono">20</td><td class="ep-mono">5</td><td class="ep-mono">1</td><td class="ep-mono">10</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr><td class="ep-mono">L2: SABCZ</td><td class="ep-mono">25</td><td class="ep-mono">5</td><td class="ep-mono">0</td><td class="ep-mono">5</td><td class="ep-mono">TA</td><td class="ep-mono">FC</td><td class="ep-mono">T1 T2 t3 T4</td></tr>
<tr><td class="ep-mono">L3: SACDZ</td><td class="ep-mono">20</td><td class="ep-mono">4</td><td class="ep-mono">3</td><td class="ep-mono">9</td><td class="ep-mono">FA</td><td class="ep-mono">TC</td><td class="ep-mono">T1 t2 T3 T4</td></tr>
<tr><td class="ep-mono">L4: SACZ</td><td class="ep-mono">15</td><td class="ep-mono">3</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-mono">t1 t2 t3 t4</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- **本题最大陷阱在 `(20, 5, 1)`**：初值 `c = 1` 看似 `<= 2`，但经过语句 `B` 后 `c = 20 / 5 = 4`，所以进入 `C` 判断时 `c > 2` 实际为 **`T4`**，再执行 `D` 得到 `4 + 6 = 10`！
- 另一个好技巧：设计 `L2: SABCZ`（`TA FC`）时，如果选 `a=20, b=5`，算出来 `c=4>2` 会让 `C` 永远为真；必须改选 **`a=25, b=5`**（让 `a==20` 为假 `t3`，同时 `25/5=5` 方便整除），输出 `5`。4 条路径输出为 `10, 5, 9, 1`，全部唯一！
:::

---

## 例题 4：含“不可执行路径”的白盒设计题

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 4</span>路径覆盖 —— 识别不可执行路径</div>
<p><strong>【题目】</strong>针对下面程序，设计满足<strong>判定覆盖</strong>与<strong>路径覆盖</strong>的测试用例，并说明是否存在不可执行路径。</p>
<pre><code>if (a &gt; 0)          // 判定 A
    x = a + 1;      // 语句 B
if (a &gt; 2)          // 判定 C
    x = x + 2;      // 语句 D
cout &lt;&lt; x;          // 结束 Z（输出 x）</code></pre>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 流程图与可执行路径交叉图</p>
<div class="ep-svg-box"><svg viewBox="0 0 560 232" width="520" height="215" role="img" aria-label="例题4流程图与含不可执行路径交叉图">
<rect x="65" y="10" width="90" height="28" rx="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="28" text-anchor="middle" font-size="12">S: 开始</text>
<line x1="110" y1="38" x2="110" y2="54" stroke="#111111" stroke-width="1.3"/>
<polygon points="110,58 106,50 114,50" fill="#111111"/>
<polygon points="110,58 182,82 110,106 38,82" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="86" text-anchor="middle" font-size="11.5">A: a &gt; 0</text>
<line x1="182" y1="82" x2="218" y2="82" stroke="#111111" stroke-width="1.3"/>
<text x="198" y="76" font-size="10.5">T</text>
<rect x="218" y="67" width="84" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="260" y="86" text-anchor="middle" font-size="11">B: x = a+1</text>
<path d="M 260 97 L 260 118 L 110 118" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="106" x2="110" y2="128" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="118" font-size="10.5">F</text>
<polygon points="110,128 182,152 110,176 38,152" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="156" text-anchor="middle" font-size="11.5">C: a &gt; 2</text>
<line x1="182" y1="152" x2="218" y2="152" stroke="#111111" stroke-width="1.3"/>
<text x="198" y="146" font-size="10.5">T</text>
<rect x="218" y="137" width="84" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="260" y="156" text-anchor="middle" font-size="11">D: x = x+2</text>
<path d="M 260 167 L 260 198 L 160 198" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="176" x2="110" y2="188" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="186" font-size="10.5">F</text>
<rect x="58" y="188" width="104" height="28" rx="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="206" text-anchor="middle" font-size="11.5">Z: 输出 x / 结束</text>
<line x1="335" y1="18" x2="335" y2="220" stroke="#cccccc" stroke-width="1" stroke-dasharray="4,3"/>
<text x="448" y="28" text-anchor="middle" font-size="12" font-weight="700">A(T/F) → C(T/F) 可执行路径图</text>
<text x="405" y="54" text-anchor="middle" font-size="12" font-weight="700">T</text>
<text x="495" y="54" text-anchor="middle" font-size="12" font-weight="700">F</text>
<text x="364" y="76" text-anchor="middle" font-size="12" font-weight="700">A</text>
<text x="364" y="176" text-anchor="middle" font-size="12" font-weight="700">C</text>
<circle cx="405" cy="72" r="4.5" fill="#111111"/>
<circle cx="495" cy="72" r="4.5" fill="#111111"/>
<circle cx="405" cy="172" r="4.5" fill="#111111"/>
<circle cx="495" cy="172" r="4.5" fill="#111111"/>
<line x1="402" y1="76" x2="402" y2="163" stroke="#111111" stroke-width="1.8"/>
<polygon points="402,168 398,160 406,160" fill="#111111"/>
<line x1="498" y1="76" x2="498" y2="163" stroke="#111111" stroke-width="1.8"/>
<polygon points="498,168 494,160 502,160" fill="#111111"/>
<path d="M 408 76 C 408 118, 492 118, 492 163" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
<polygon points="492,168 488,160 496,160" fill="#111111"/>
<path d="M 492 76 C 492 118, 408 118, 408 163" fill="none" stroke="#666666" stroke-width="1.2" stroke-dasharray="2,3"/>
<polygon points="408,168 404,160 412,160" fill="#666666"/>
<text x="394" y="124" text-anchor="end" font-size="10" font-weight="700">L1</text>
<text x="506" y="124" text-anchor="start" font-size="10" font-weight="700">L4</text>
<rect x="411" y="92" width="20" height="14" rx="2" fill="#ffffff"/>
<text x="421" y="102" text-anchor="middle" font-size="9.5">L2</text>
<circle cx="479" cy="100" r="7.5" fill="#ffffff" stroke="#111111" stroke-width="1.2"/>
<line x1="475.5" y1="96.5" x2="482.5" y2="103.5" stroke="#111111" stroke-width="1.5"/>
<line x1="482.5" y1="96.5" x2="475.5" y2="103.5" stroke="#111111" stroke-width="1.5"/>
<text x="448" y="200" text-anchor="middle" class="ep-sub" style="font-size:10px">实线：L1、L4（判定覆盖）　虚线：L2</text>
<text x="448" y="216" text-anchor="middle" class="ep-sub" style="font-size:10px">带 × 虚线：L3（FA→TC 不可执行）</text>
</svg></div>
<p class="ep-sec">2. 路径分析与测试用例表</p>
<p>理论组合共 <code>2 × 2 = 4</code> 条，但<strong><code>FA → TC</code>（<code>SACDZ</code>）不可执行</strong>：因为 <code>a &lt;= 0</code> 时不可能同时满足 <code>a &gt; 2</code>。因此实际可执行路径仅有 <strong>3 条</strong>。</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>覆盖方法</th><th>路径</th><th>a</th><th>x(初)</th><th>输出 x</th><th>A</th><th>C</th><th>说明</th></tr></thead>
<tbody>
<tr><td class="ep-left ep-nw" rowspan="2">判定覆盖</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">3</td><td class="ep-mono">0</td><td class="ep-mono">6</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-left"><code>A, C</code> 均取真</td></tr>
<tr><td class="ep-mono">SACZ</td><td class="ep-mono">-2</td><td class="ep-mono">5</td><td class="ep-mono">5</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-left"><code>A, C</code> 均取假</td></tr>
<tr class="ep-sep"><td class="ep-left ep-nw" rowspan="4">路径覆盖</td><td class="ep-mono">L1: SABCDZ</td><td class="ep-mono">3</td><td class="ep-mono">0</td><td class="ep-mono">6</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-left"><code>x=3+1=4; x=4+2=6</code></td></tr>
<tr><td class="ep-mono">L2: SABCZ</td><td class="ep-mono">1</td><td class="ep-mono">0</td><td class="ep-mono">2</td><td class="ep-mono">TA</td><td class="ep-mono">FC</td><td class="ep-left"><code>x=1+1=2</code>，跳过 <code>D</code></td></tr>
<tr><td class="ep-mono">L3: SACDZ</td><td class="ep-mono">—</td><td class="ep-mono">—</td><td class="ep-mono">—</td><td class="ep-mono">FA</td><td class="ep-mono">TC</td><td class="ep-left"><strong>不可执行</strong>（<code>a≤0</code> 与 <code>a&gt;2</code> 矛盾）</td></tr>
<tr><td class="ep-mono">L4: SACZ</td><td class="ep-mono">-2</td><td class="ep-mono">5</td><td class="ep-mono">5</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-left">跳过 <code>B</code> 与 <code>D</code>，输出初值 <code>5</code></td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- 遇到相邻判定共用同一个未修改变量（如 `a`），一定要先查**逻辑互斥/蕴含关系**。
- 在表格中把不可执行路径保留一行、标明 **`—` 与“不可执行（原因）”**，既不会显得漏了一条路径，又体现了扎实的白盒分析功底。
:::

---

## 例题 5：条件组合覆盖专项（教材表 11-5 & 11-6 对照）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 5</span>条件组合覆盖 —— 8 种单判定内部组合全覆盖</div>
<p><strong>【题目】</strong>针对例题 1 程序 <code>if ((a&gt;1)&amp;&amp;(b==0)) x=x/a; if ((a==2)||(x&gt;1)) x=x+1;</code>，列出两个判定各自的全部条件真假组合（共 8 种），并设计满足<strong>条件组合覆盖</strong>的最少测试用例。</p>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 流程图与条件组合覆盖对照图</p>
<div class="ep-svg-box"><svg viewBox="0 0 560 232" width="520" height="215" role="img" aria-label="例题5流程图与条件组合覆盖对照图">
<rect x="65" y="10" width="90" height="28" rx="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="28" text-anchor="middle" font-size="12">S: 开始</text>
<line x1="110" y1="38" x2="110" y2="54" stroke="#111111" stroke-width="1.3"/>
<polygon points="110,58 106,50 114,50" fill="#111111"/>
<polygon points="110,58 195,82 110,106 25,82" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="86" text-anchor="middle" font-size="11">A: a&gt;1 &amp;&amp; b==0</text>
<line x1="195" y1="82" x2="218" y2="82" stroke="#111111" stroke-width="1.3"/>
<text x="205" y="76" font-size="10.5">T</text>
<rect x="218" y="67" width="84" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="260" y="86" text-anchor="middle" font-size="11">B: x = x/a</text>
<path d="M 260 97 L 260 118 L 110 118" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="106" x2="110" y2="128" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="118" font-size="10.5">F</text>
<polygon points="110,128 195,152 110,176 25,152" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="156" text-anchor="middle" font-size="11">C: a==2 || x&gt;1</text>
<line x1="195" y1="152" x2="218" y2="152" stroke="#111111" stroke-width="1.3"/>
<text x="205" y="146" font-size="10.5">T</text>
<rect x="218" y="137" width="84" height="30" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="260" y="156" text-anchor="middle" font-size="11">D: x = x+1</text>
<path d="M 260 167 L 260 198 L 160 198" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="110" y1="176" x2="110" y2="188" stroke="#111111" stroke-width="1.3"/>
<text x="98" y="186" font-size="10.5">F</text>
<rect x="58" y="188" width="104" height="28" rx="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="110" y="206" text-anchor="middle" font-size="11.5">Z: 输出 x / 结束</text>
<line x1="335" y1="18" x2="335" y2="220" stroke="#cccccc" stroke-width="1" stroke-dasharray="4,3"/>
<text x="448" y="28" text-anchor="middle" font-size="12" font-weight="700">条件组合覆盖 → 路径对照图</text>
<text x="405" y="54" text-anchor="middle" font-size="12" font-weight="700">T</text>
<text x="495" y="54" text-anchor="middle" font-size="12" font-weight="700">F</text>
<text x="364" y="76" text-anchor="middle" font-size="12" font-weight="700">A</text>
<text x="364" y="176" text-anchor="middle" font-size="12" font-weight="700">C</text>
<circle cx="405" cy="72" r="4.5" fill="#111111"/>
<circle cx="495" cy="72" r="4.5" fill="#111111"/>
<circle cx="405" cy="172" r="4.5" fill="#111111"/>
<circle cx="495" cy="172" r="4.5" fill="#111111"/>
<line x1="402" y1="76" x2="402" y2="163" stroke="#111111" stroke-width="1.8"/>
<polygon points="402,168 398,160 406,160" fill="#111111"/>
<line x1="498" y1="76" x2="498" y2="163" stroke="#111111" stroke-width="1.8"/>
<polygon points="498,168 494,160 502,160" fill="#111111"/>
<path d="M 408 76 C 408 118, 492 118, 492 163" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="4,3"/>
<polygon points="492,168 488,160 496,160" fill="#111111"/>
<path d="M 492 76 C 492 118, 408 118, 408 163" fill="none" stroke="#111111" stroke-width="1.8"/>
<polygon points="408,168 404,160 412,160" fill="#111111"/>
<text x="394" y="124" text-anchor="end" font-size="10" font-weight="700">C1</text>
<text x="506" y="124" text-anchor="start" font-size="10" font-weight="700">C4</text>
<rect x="411" y="92" width="20" height="14" rx="2" fill="#ffffff" stroke="#111111" stroke-width="0.9" stroke-dasharray="2,2"/>
<text x="421" y="102" text-anchor="middle" font-size="9">缺</text>
<rect x="464" y="92" width="26" height="14" rx="2" fill="#ffffff"/>
<text x="477" y="102" text-anchor="middle" font-size="9" font-weight="700">C2,3</text>
<text x="448" y="200" text-anchor="middle" class="ep-sub" style="font-size:10px">实线：CASE1–4 已覆盖（3 条路径）</text>
<text x="448" y="216" text-anchor="middle" class="ep-sub" style="font-size:10px">虚线：TA→FC（SABCZ）未覆盖，需补用例</text>
</svg></div>
<p class="ep-sec">2. 两个判定内部的 8 种条件组合</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>编号</th><th>判定 A 内部组合</th><th>记号</th><th>编号</th><th>判定 C 内部组合</th><th>记号</th></tr></thead>
<tbody>
<tr><td class="ep-mono">①</td><td class="ep-mono">a &gt; 1, b == 0</td><td class="ep-mono">T1, T2</td><td class="ep-mono">⑤</td><td class="ep-mono">a == 2, x &gt; 1</td><td class="ep-mono">T3, T4</td></tr>
<tr><td class="ep-mono">②</td><td class="ep-mono">a &gt; 1, b != 0</td><td class="ep-mono">T1, t2</td><td class="ep-mono">⑥</td><td class="ep-mono">a == 2, x &lt;= 1</td><td class="ep-mono">T3, t4</td></tr>
<tr><td class="ep-mono">③</td><td class="ep-mono">a &lt;= 1, b == 0</td><td class="ep-mono">t1, T2</td><td class="ep-mono">⑦</td><td class="ep-mono">a != 2, x &gt; 1</td><td class="ep-mono">t3, T4</td></tr>
<tr><td class="ep-mono">④</td><td class="ep-mono">a &lt;= 1, b != 0</td><td class="ep-mono">t1, t2</td><td class="ep-mono">⑧</td><td class="ep-mono">a != 2, x &lt;= 1</td><td class="ep-mono">t3, t4</td></tr>
</tbody>
</table></div>
<p class="ep-sec">3. 条件组合覆盖测试用例表（仅需 4 条）</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>用例编号</th><th>路径</th><th>a</th><th>b</th><th>x(初)</th><th>输出 x</th><th>A</th><th>C</th><th>覆盖组合</th><th>条件真假</th></tr></thead>
<tbody>
<tr><td class="ep-mono">CASE1</td><td class="ep-mono">SABCDZ</td><td class="ep-mono">2</td><td class="ep-mono">0</td><td class="ep-mono">6</td><td class="ep-mono">4</td><td class="ep-mono">TA</td><td class="ep-mono">TC</td><td class="ep-mono">①、⑤</td><td class="ep-mono">T1 T2 T3 T4</td></tr>
<tr><td class="ep-mono">CASE2</td><td class="ep-mono">SACDZ</td><td class="ep-mono">2</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-mono">2</td><td class="ep-mono">FA</td><td class="ep-mono">TC</td><td class="ep-mono">②、⑥</td><td class="ep-mono">T1 t2 T3 t4</td></tr>
<tr><td class="ep-mono">CASE3</td><td class="ep-mono">SACDZ</td><td class="ep-mono">1</td><td class="ep-mono">0</td><td class="ep-mono">3</td><td class="ep-mono">4</td><td class="ep-mono">FA</td><td class="ep-mono">TC</td><td class="ep-mono">③、⑦</td><td class="ep-mono">t1 T2 t3 T4</td></tr>
<tr><td class="ep-mono">CASE4</td><td class="ep-mono">SACZ</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-mono">1</td><td class="ep-mono">FA</td><td class="ep-mono">FC</td><td class="ep-mono">④、⑧</td><td class="ep-mono">t1 t2 t3 t4</td></tr>
</tbody>
</table></div>
<p class="ep-foot">补充说明：以上 4 条虽覆盖全部 8 种单判定内部组合，但漏了路径 <code>SABCZ</code>（<code>TA→FC</code>）；若需同时满足路径覆盖，可再追加 <code>(a=3, b=0, x=3) → 输出 1</code>（路径 <code>SABCZ</code>，<code>TA FC</code>，<code>T1 T2 t3 t4</code>）。</p>
</div>

::: tip 讲解
- 这道题完美说明了**“条件组合覆盖 ≠ 路径覆盖”**：每个判定有 2 个条件，最多 `2² = 4` 种组合，配对后只要 4 条用例就拿满 ①–⑧；但仔细看判定栏，没有任何一条用例走到 `TA → FC`（`SABCZ`），所以一定要补充说明！
- `CASE1` 特意把初值选为 `x=6`（`6/2=3>1`，`3+1=4`），比 `x=3`（`3/2=1.5` 小数）手算更直观、无精度歧义。
:::

---

## 例题 6：基本路径测试与圈复杂度 `V(G)`（含 `while` 循环）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 6</span>基本路径测试 —— 控制流图、圈复杂度与独立路径</div>
<p><strong>【题目】</strong>给定如下函数 <code>calc(int x, int y)</code>，请：① 画出控制流图（CFG）；② 用 3 种方法计算圈复杂度 <code>V(G)</code>；③ 导出基本独立路径集合并设计测试用例。</p>
<pre><code>int calc(int x, int y) {
    int z = 0;            // 节点 1
    while (x &gt; 0) {       // 节点 2（判定）
        if (y &gt; 0)        // 节点 3（判定）
            z = z + x;    // 节点 4
        else
            z = z - x;    // 节点 5
        x = x - 1;        // 节点 6
    }
    return z;             // 节点 7
}</code></pre>
<div class="ep-ans-head">【标准答案】</div>
<p class="ep-sec">1. 控制流图（CFG）</p>
<div class="ep-svg-box"><svg viewBox="0 0 380 250" width="350" height="230" role="img" aria-label="例题6控制流图">
<circle cx="190" cy="24" r="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="190" y="28" text-anchor="middle" font-size="12" font-weight="700">1</text>
<line x1="190" y1="38" x2="190" y2="56" stroke="#111111" stroke-width="1.3"/>
<polygon points="190,60 186,52 194,52" fill="#111111"/>
<circle cx="190" cy="74" r="14" fill="#ffffff" stroke="#111111" stroke-width="1.6"/>
<text x="190" y="78" text-anchor="middle" font-size="12" font-weight="700">2</text>
<text x="206" y="68" class="ep-sub">x&gt;0?</text>
<path d="M 204 74 C 315 74, 315 224, 209 224" fill="none" stroke="#111111" stroke-width="1.3"/>
<polygon points="204,224 212,220 212,228" fill="#111111"/>
<text x="292" y="148" font-size="11">F</text>
<line x1="190" y1="88" x2="190" y2="106" stroke="#111111" stroke-width="1.3"/>
<polygon points="190,110 186,102 194,102" fill="#111111"/>
<text x="178" y="102" font-size="11">T</text>
<circle cx="190" cy="124" r="14" fill="#ffffff" stroke="#111111" stroke-width="1.6"/>
<text x="190" y="128" text-anchor="middle" font-size="12" font-weight="700">3</text>
<text x="206" y="117" class="ep-sub">y&gt;0?</text>
<line x1="178" y1="133" x2="132" y2="152" stroke="#111111" stroke-width="1.3"/>
<polygon points="128,154 134,147 137,155" fill="#111111"/>
<text x="145" y="141" font-size="11">T</text>
<line x1="202" y1="133" x2="248" y2="152" stroke="#111111" stroke-width="1.3"/>
<polygon points="252,154 243,155 246,147" fill="#111111"/>
<text x="231" y="141" font-size="11">F</text>
<circle cx="116" cy="158" r="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="116" y="162" text-anchor="middle" font-size="12" font-weight="700">4</text>
<circle cx="264" cy="158" r="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="264" y="162" text-anchor="middle" font-size="12" font-weight="700">5</text>
<line x1="129" y1="164" x2="173" y2="180" stroke="#111111" stroke-width="1.3"/>
<polygon points="177,182 168,183 171,175" fill="#111111"/>
<line x1="251" y1="164" x2="207" y2="180" stroke="#111111" stroke-width="1.3"/>
<polygon points="203,182 209,175 212,183" fill="#111111"/>
<circle cx="190" cy="186" r="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="190" y="190" text-anchor="middle" font-size="12" font-weight="700">6</text>
<path d="M 176 186 C 60 186, 60 74, 171 74" fill="none" stroke="#111111" stroke-width="1.3"/>
<polygon points="176,74 168,70 168,78" fill="#111111"/>
<circle cx="190" cy="224" r="14" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="190" y="228" text-anchor="middle" font-size="12" font-weight="700">7</text>
<text x="190" y="158" text-anchor="middle" class="ep-sub">R1</text>
<text x="128" y="114" text-anchor="middle" class="ep-sub">R2</text>
<text x="336" y="42" text-anchor="middle" class="ep-sub">R3(外部)</text>
</svg></div>
<p class="ep-sec">2. 三种方法计算圈复杂度 V(G)</p>
<ul>
<li><strong>区域法：</strong>封闭区域 <code>R1</code>（3-4-6-5）、<code>R2</code>（2-3-4-6-2）加外部区域 <code>R3</code>，故 <code>V(G) = 3</code>。</li>
<li><strong>边结点法：</strong>结点 <code>N = 7</code>（1～7），边 <code>E = 8</code>（1→2, 2→3, 2→7, 3→4, 3→5, 4→6, 5→6, 6→2），故 <code>V(G) = E - N + 2 = 8 - 7 + 2 = 3</code>。</li>
<li><strong>判定结点法：</strong>判定结点 <code>P = 2</code>（结点 2、结点 3），故 <code>V(G) = P + 1 = 2 + 1 = 3</code>。</li>
</ul>
<p class="ep-sec">3. 基本独立路径与测试用例表</p>
<div class="ep-table-wrap"><table>
<thead><tr><th>路径编号</th><th>独立路径</th><th>输入 (x, y)</th><th>预期输出 z</th><th>新覆盖的边</th></tr></thead>
<tbody>
<tr><td class="ep-mono">L1</td><td class="ep-mono">1 → 2 → 7</td><td class="ep-mono">(0, 1)</td><td class="ep-mono">0</td><td class="ep-left">零次循环：1→2, 2→7</td></tr>
<tr><td class="ep-mono">L2</td><td class="ep-mono">1 → 2 → 3 → 4 → 6 → 2 → 7</td><td class="ep-mono">(1, 1)</td><td class="ep-mono">1</td><td class="ep-left">一次循环真分支：2→3, 3→4, 4→6, 6→2</td></tr>
<tr><td class="ep-mono">L3</td><td class="ep-mono">1 → 2 → 3 → 5 → 6 → 2 → 7</td><td class="ep-mono">(1, 0)</td><td class="ep-mono">-1</td><td class="ep-left">一次循环假分支：3→5, 5→6</td></tr>
</tbody>
</table></div>
</div>

::: tip 讲解
- **“三法交叉验算”是稳拿满分的秘诀**：区域法、边结点法、判定结点法算出来全都是 `3`，说明图一定没画错、边和结点也没漏数。
- 注意 `L1 → L2 → L3` 每条新路径都至少包含一条此前没走过的新边；对于 `while` 循环，先测 **0 次循环**（`x=0`），再测 **1 次循环走两条分支**（`x=1`）是最标准的选择。
:::
