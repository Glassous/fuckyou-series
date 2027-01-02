---
title: 09 · 策略模式（Strategy）
order: 9
desc: 纯享版白底黑字试卷（原书图 8-5 AeroCraft 委托方案黑白类图 + 零注释 com.niufish.pattern.strategy 完整 Java 实现）与下方演进解析
tags:
  - Java
  - 了解
---

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题</span>策略模式（Strategy）—— 教材图 8-5 与完整 Java 实现</div>
<p><strong>【题目】</strong>下图为教材 8.1.1 节图 8-5 采用委托机制设计的飞行模拟器类图（策略模式开篇案例）。请据此提炼策略模式的通用结构，使用 Java 编写完整的可运行程序（包名 <code>com.niufish.pattern.strategy</code>），定义抽象策略接口 <code>Strategy</code>、三个具体策略类 <code>ConcreteStrategyA</code> / <code>ConcreteStrategyB</code> / <code>ConcreteStrategyC</code>、环境上下文类 <code>Context</code>（支持构造方法注入与 <code>setStrategy</code> 运行时切换策略）以及客户端测试类 <code>Client</code>。</p>
<div class="ep-svg-box"><svg viewBox="0 0 720 432" width="720" height="432" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-5 采用委托机制的设计方案">
<defs>
<marker id="str-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
</marker>
</defs>
<rect x="240" y="16" width="210" height="94" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="240" y1="43" x2="450" y2="43" stroke="#111111" stroke-width="1.2"/>
<line x1="240" y1="69" x2="450" y2="69" stroke="#111111" stroke-width="1.2"/>
<text x="345" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">AeroCraft</text>
<text x="250" y="60" font-size="11.2" fill="#111111">-glideBehavior : GlideBehavior</text>
<text x="250" y="86" font-size="11.5" fill="#111111">+fly()</text>
<text x="250" y="102" font-size="11.5" fill="#111111">+display()</text>
<rect x="495" y="16" width="205" height="94" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="495" y1="43" x2="700" y2="43" stroke="#111111" stroke-width="1.2"/>
<line x1="495" y1="69" x2="700" y2="69" stroke="#111111" stroke-width="1.2"/>
<text x="597" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">AeroBus</text>
<text x="505" y="60" font-size="11.2" fill="#111111">-glideBehavior : GlideBehavior</text>
<text x="505" y="86" font-size="11.5" fill="#111111">+fly()</text>
<text x="505" y="102" font-size="11.5" fill="#111111">+display()</text>
<rect x="20" y="136" width="205" height="94" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="20" y1="163" x2="225" y2="163" stroke="#111111" stroke-width="1.2"/>
<line x1="20" y1="189" x2="225" y2="189" stroke="#111111" stroke-width="1.2"/>
<text x="122" y="154" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">Helicopter</text>
<text x="30" y="180" font-size="11.2" fill="#111111">-glideBehavior : GlideBehavior</text>
<text x="30" y="206" font-size="11.5" fill="#111111">+fly()</text>
<text x="30" y="222" font-size="11.5" fill="#111111">+display()</text>
<rect x="495" y="136" width="205" height="94" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="495" y1="163" x2="700" y2="163" stroke="#111111" stroke-width="1.2"/>
<line x1="495" y1="189" x2="700" y2="189" stroke="#111111" stroke-width="1.2"/>
<text x="597" y="154" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">Fighter</text>
<text x="505" y="180" font-size="11.2" fill="#111111">-glideBehavior : GlideBehavior</text>
<text x="505" y="206" font-size="11.5" fill="#111111">+fly()</text>
<text x="505" y="222" font-size="11.5" fill="#111111">+display()</text>
<rect x="255" y="216" width="180" height="74" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="255" y1="256" x2="435" y2="256" stroke="#111111" stroke-width="1.2"/>
<text x="345" y="233" text-anchor="middle" font-size="11" fill="#111111">&lt;&lt;接口&gt;&gt;</text>
<text x="345" y="250" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">GlideBehavior</text>
<text x="270" y="277" font-size="12" fill="#111111">+glide()</text>
<rect x="115" y="332" width="185" height="68" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="115" y1="360" x2="300" y2="360" stroke="#111111" stroke-width="1.2"/>
<text x="207" y="351" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">GlideActionHappen</text>
<text x="130" y="382" font-size="12" fill="#111111">+glide()</text>
<rect x="390" y="332" width="185" height="68" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="390" y1="360" x2="575" y2="360" stroke="#111111" stroke-width="1.2"/>
<text x="482" y="351" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">GlideActionNothing</text>
<text x="405" y="382" font-size="12" fill="#111111">+glide()</text>
<line x1="495" y1="63" x2="452" y2="63" stroke="#111111" stroke-width="1.4" marker-end="url(#str-tri)"/>
<polyline points="225,183 268,183 268,112" fill="none" stroke="#111111" stroke-width="1.4" marker-end="url(#str-tri)"/>
<polyline points="495,183 422,183 422,112" fill="none" stroke="#111111" stroke-width="1.4" marker-end="url(#str-tri)"/>
<line x1="345" y1="110" x2="345" y2="214" stroke="#111111" stroke-width="1.4" marker-end="url(#str-tri)"/>
<polyline points="207,332 207,310 310,310 310,292" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#str-tri)"/>
<polyline points="482,332 482,310 380,310 380,292" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#str-tri)"/>
<text x="360" y="421" text-anchor="middle" font-size="12" fill="#111111">图 8-5 采用委托机制的设计方案（教材 P184）</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Strategy.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.strategy;

public interface Strategy {

    void algorithmInterface();
}</code></pre>

<p class="ep-file">2. ConcreteStrategyA.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.strategy;

public class ConcreteStrategyA implements Strategy {

    public void algorithmInterface() {
        System.out.println("ConcreteStrategyA");
    }

}</code></pre>

<p class="ep-file">3. ConcreteStrategyB.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.strategy;

public class ConcreteStrategyB implements Strategy {

    public void algorithmInterface() {
        System.out.println("ConcreteStrategyB");
    }

}</code></pre>

<p class="ep-file">4. ConcreteStrategyC.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.strategy;

public class ConcreteStrategyC implements Strategy {

    public void algorithmInterface() {
        System.out.println("ConcreteStrategyC");
    }

}</code></pre>

<p class="ep-file">5. Context.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.strategy;

public class Context {

    private Strategy _strategy;

    public Context(Strategy strategy) {
        _strategy = strategy;
    }

    public void setStrategy(Strategy _strategy) {
        this._strategy = _strategy;
    }

    public void contextInterface() {
        _strategy.algorithmInterface();
    }

}</code></pre>

<p class="ep-file">6. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.strategy;

public class Client {

    public static void main(String[] args) {
        ConcreteStrategyC csc = new ConcreteStrategyC();
        Context c = new Context(csc);
        c.contextInterface();
        c.setStrategy(new ConcreteStrategyB());
        c.contextInterface();
        c.setStrategy(new ConcreteStrategyA());
        c.contextInterface();
    }
}</code></pre>

</div>

## 解析

> **考情提示**：**了解**（行为型模式）。教材未在 8.5 节单列小节，而是在 **8.1.1 设计模式案例（P182–P184）** 作为全章开篇引例讲解，并明确指出：**策略模式是对开闭原则（OCP）的最佳体现**（P191），同时体现了**组合/聚合复用原则（CARP）**（P194）。

### 原书 8.1.1 `AeroCraft` 演进脉络与核心角色

教材从飞行模拟器案例（`AeroCraft` / `AeroBus` / `Fighter` / `Helicopter`）出发，经过 5 张图逐步演进到策略模式：

1. **图 8-1**：初始继承方案，`AeroCraft` 含 `+fly()`、`+display()`、`+glide()`，子类 `AeroBus`、`Fighter` 继承。
2. **图 8-2**：新增 `Helicopter`（不能滑行起飞，被迫将 `glide()` 覆盖为空方法体）。
3. **图 8-3**：引入 `<<接口>> GlideBehavior`（`+glide()`），由 `AeroBus`、`Fighter` 实现接口（导致滑行代码在各子类间重复）。
4. **图 8-4**：为 `GlideBehavior` 设计两个封装实现类：`GlideActionHappen`（具体定义 `glide()`）与 `GlideActionNothing`（`glide()` 置空）。
5. **图 8-5**：采用**委托机制**，让 `AeroCraft` 持有 `GlideBehavior` 接口引用，完成策略模式重构。

- **3 个核心角色映射**：
  - `Context`（上下文）：`AeroCraft` 及其子类 `AeroBus`、`Fighter`、`Helicopter`
  - `Strategy`（抽象策略）：`<<接口>> GlideBehavior`
  - `ConcreteStrategy`（具体策略）：`GlideActionHappen`、`GlideActionNothing`

### 原书印刷笔误说明（图 8-5）

- 教材 P184 图 8-5 在 `AeroCraft` 底部画了一个实线空心三角箭头连向 `GlideBehavior`；但教材 P183–P184 与 P194 正文均明确说明二者是**委托 / 组合关系**（`AeroCraft` 持有 `-glideBehavior : GlideBehavior` 成员变量），标准 UML 应画为**聚合/组合菱形或关联箭头**（而非继承箭头）。考试作图时请按标准 UML 绘制委托/组合关系。

### 预期控制台输出

```text
ConcreteStrategyC
ConcreteStrategyB
ConcreteStrategyA
```

### 答题采分点

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 开闭原则（OCP）</div>
<div class="score-item-desc">新增算法只需新增一个实现 <code>Strategy</code> 的类，无需修改 <code>Context</code> 或已有策略类。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 组合/聚合复用（CARP）</div>
<div class="score-item-desc">将可变算法通过 <code>private Strategy _strategy;</code> 委托给独立对象，避免继承树膨胀和代码重复。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · 与状态模式对比</div>
<div class="score-item-desc">类图结构高度相似，但<strong>策略模式</strong>强调客户端主动切换可互换算法；<strong>状态模式</strong>强调状态随内部条件变化驱动行为改变。</div>
</div>
</div>
