---
title: 06 · 状态模式（State）
order: 6
desc: 重点必掌握；纯享版白底黑字试卷（原书图 8-21 状态类图 + 图 8-22 验票门状态机 + 零注释 com.niufish.pattern.state 完整 Java 实现）与下方解析
tags:
  - Java
  - 重点
---

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题</span>状态模式（State）—— 教材图 8-21 / 图 8-22 与完整 Java 实现</div>
<p><strong>【题目】</strong>下方给出教材图 8-21 状态设计模式（State）的 UML 类图与图 8-22 地铁进出站验票门状态图。请依据状态模式的结构与行为委托机制，使用 Java 编写完整的可运行程序（包名 <code>com.niufish.pattern.state</code>），定义抽象状态接口 <code>State</code>、具体状态类 <code>ConcreteStateA</code>（跑步呼吸状态，输出 <code>"气喘吁吁"</code>）与 <code>ConcreteStateB</code>（行走呼吸状态，输出 <code>"气定神闲"</code>）、环境上下文类 <code>Context</code> 及客户端测试类 <code>Client</code>（演示运行时切换状态并执行请求）。</p>
<div class="ep-svg-box"><svg viewBox="0 0 680 340" width="680" height="340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-21 状态设计模式">
<defs>
<marker id="st-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
</marker>
</defs>
<rect x="60" y="34" width="170" height="82" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="60" y1="64" x2="230" y2="64" stroke="#111111" stroke-width="1.2"/>
<line x1="60" y1="82" x2="230" y2="82" stroke="#111111" stroke-width="1.2"/>
<text x="145" y="54" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">State</text>
<text x="74" y="103" font-size="12.5" fill="#111111">+handle()</text>
<rect x="60" y="204" width="170" height="82" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="60" y1="234" x2="230" y2="234" stroke="#111111" stroke-width="1.2"/>
<line x1="60" y1="252" x2="230" y2="252" stroke="#111111" stroke-width="1.2"/>
<text x="145" y="224" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Context</text>
<text x="74" y="273" font-size="12.5" fill="#111111">+request()</text>
<polygon points="145,116 152,127 145,138 138,127" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="145" y1="138" x2="145" y2="204" stroke="#111111" stroke-width="1.4"/>
<rect x="430" y="20" width="180" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="430" y1="48" x2="610" y2="48" stroke="#111111" stroke-width="1.2"/>
<line x1="430" y1="63" x2="610" y2="63" stroke="#111111" stroke-width="1.2"/>
<text x="520" y="39" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">ConcreteStateA</text>
<text x="444" y="83" font-size="12.5" fill="#111111">+handle()</text>
<rect x="430" y="122" width="180" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="430" y1="150" x2="610" y2="150" stroke="#111111" stroke-width="1.2"/>
<line x1="430" y1="165" x2="610" y2="165" stroke="#111111" stroke-width="1.2"/>
<text x="520" y="141" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">ConcreteStateB</text>
<text x="444" y="185" font-size="12.5" fill="#111111">+handle()</text>
<rect x="430" y="224" width="180" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="430" y1="252" x2="610" y2="252" stroke="#111111" stroke-width="1.2"/>
<line x1="430" y1="267" x2="610" y2="267" stroke="#111111" stroke-width="1.2"/>
<text x="520" y="243" text-anchor="middle" font-size="13.5" font-weight="700" fill="#111111">ConcreteStateC</text>
<text x="444" y="287" font-size="12.5" fill="#111111">+handle()</text>
<polyline points="430,57 340,57 340,75 232,75" fill="none" stroke="#111111" stroke-width="1.4" marker-end="url(#st-tri)"/>
<polyline points="430,159 340,159 340,75" fill="none" stroke="#111111" stroke-width="1.4"/>
<polyline points="430,261 340,261 340,75" fill="none" stroke="#111111" stroke-width="1.4"/>
<text x="340" y="328" text-anchor="middle" font-size="12" fill="#111111">图 8-21 状态设计模式（教材 P214）</text>
</svg></div>
<div class="ep-svg-box"><svg viewBox="0 0 680 215" width="680" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-22 地铁进出站验票门状态图">
<defs>
<marker id="st-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
<path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#111111" stroke-width="1.5"/>
</marker>
</defs>
<rect x="140" y="65" width="130" height="60" rx="18" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="205" y="100" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Locked</text>
<rect x="410" y="65" width="130" height="60" rx="18" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="475" y="100" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">UnLocked</text>
<polyline points="270,82 408,82" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#st-arr)"/>
<text x="340" y="72" text-anchor="middle" font-size="12.5" font-weight="600" fill="#111111">coin / Unlock</text>
<polyline points="410,110 272,110" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#st-arr)"/>
<text x="340" y="129" text-anchor="middle" font-size="12.5" font-weight="600" fill="#111111">pass / Lock</text>
<polyline points="140,78 78,78 78,112 138,112" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#st-arr)"/>
<text x="46" y="100" text-anchor="middle" font-size="12" font-weight="600" fill="#111111">pass /</text>
<text x="46" y="116" text-anchor="middle" font-size="12" font-weight="600" fill="#111111">Alarm</text>
<polyline points="540,78 602,78 602,112 542,112" fill="none" stroke="#111111" stroke-width="1.5" marker-end="url(#st-arr)"/>
<text x="638" y="100" text-anchor="middle" font-size="12" font-weight="600" fill="#111111">coin /</text>
<text x="638" y="116" text-anchor="middle" font-size="12" font-weight="600" fill="#111111">Refund</text>
<text x="340" y="196" text-anchor="middle" font-size="12" fill="#111111">图 8-22 状态设计模式案例 —— 地铁进出站验票门状态图（教材 P215）</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. State.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.state;

public interface State {

    void Handle();

}</code></pre>

<p class="ep-file">2. ConcreteStateA.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.state;

public class ConcreteStateA implements State {

    public void Handle() {
        System.out.println("气喘吁吁");
    }

}</code></pre>

<p class="ep-file">3. ConcreteStateB.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.state;

public class ConcreteStateB implements State {

    public void Handle() {
        System.out.println("气定神闲");
    }

}</code></pre>

<p class="ep-file">4. Context.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.state;

public class Context {

    private State _state;

    public void request() {
        _state.Handle();
    }

    public void setState(State state) {
        _state = state;
    }

}</code></pre>

<p class="ep-file">5. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.state;

public class Client {

    public static void main(String[] args) {
        Context c = new Context();
        c.setState(new ConcreteStateA());
        c.request();
        c.setState(new ConcreteStateB());
        c.request();
    }
}</code></pre>

</div>

## 解析

> **考情提示**：**重点**（行为型模式，教材 8.5.4 节 P214–P217）。压轴题常与状态图/状态转换结合考查，务必掌握图 8-21（含原书菱形笔误说明）、图 8-22 地铁验票门状态机及 `com.niufish.pattern.state` 完整代码。

### 模式核心定义与角色

- **定义**：允许一个对象在其内部状态改变的时候改变其行为。把所研究对象的行为包装在不同的状态对象里，每一个状态对象都属于一个抽象状态类/接口的子类。
- **3 个核心角色**：
  1. `Context`（上下文/环境角色）：定义客户端需要的接口，并维持一个具体状态对象的实例，负责把请求委托给当前状态。
  2. `State`（抽象状态角色）：定义一个接口或抽象类，封装与 `Context` 特定状态相关的行为。
  3. `ConcreteState`（具体状态角色）：实现与 `Context` 某个状态相关的具体行为。

### 预期控制台输出

```text
气喘吁吁
气定神闲
```

### 原书印刷笔误与教材案例对照

- **图 8-21 原书印刷笔误说明**：教材 P214 图 8-21 将空心菱形画在了 `State` 底部指向 `Context` 顶部；按标准 UML 聚合语义，`Context` 作为整体持有 `State` 部分，空心菱形应画在 **`Context` 端**。考试作图建议按标准 UML 画在 `Context` 端（或旁注说明）。
- **图 8-22 与教材 `TurnStile` 案例对照**（教材 P215–P217）：
  - 地铁验票门 `TurnStile` 仅含 `Locked` 与 `UnLocked` 两个状态，转移标注格式为「触发事件 / 执行动作」，共 4 条转移：`coin / Unlock`、`pass / Lock`、`pass / Alarm`、`coin / Refund`。
  - 教材案例将 `State`、`Locked`、`Unlocked` 写成 `TurnStile` 的内部类，由 `TurnStile` 持有 `itsState`、`itsLockedState`、`itsUnlockedstate`；而 `com.niufish.pattern.state` 采用经典独立文件结构（接口 `State` + 实现类 `ConcreteStateA`/`B` + `Context` + `Client`），更符合考试答题的模块化规范。

### 答题采分点

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 状态委托</div>
<div class="score-item-desc"><code>Context</code> 持有 <code>private State _state;</code>，并在 <code>request()</code> 中调用 <code>_state.Handle()</code> 而非大量 <code>if-else</code>。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 状态切换</div>
<div class="score-item-desc">通过 <code>setState(State state)</code> 动态切换当前状态（或在具体状态内部触发切换）。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · 图 8-22 状态机</div>
<div class="score-item-desc">画验票门状态图时，4 条转移（<code>coin/Unlock</code>、<code>pass/Lock</code>、<code>pass/Alarm</code>、<code>coin/Refund</code>）一条不能少。</div>
</div>
</div>
