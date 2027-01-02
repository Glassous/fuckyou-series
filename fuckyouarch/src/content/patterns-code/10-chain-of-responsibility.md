---
title: 10 · 责任链模式（Chain of Responsibility）
order: 10
desc: 纯享版白底黑字试卷（原书图 8-20 责任链结构图 + 零注释 com.niufish.pattern.chainOfResponsibility 完整 Java 实现）与下方解析
tags:
  - Java
  - 了解
---

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题</span>责任链模式（Chain of Responsibility）—— 教材图 8-20 与完整 Java 实现</div>
<p><strong>【题目】</strong>下图为教材图 8-20 责任链设计模式（Chain of Responsibility）的 UML 类图。请依据抽象处理者的自聚合结构与链式请求转发机制，使用 Java 编写完整的可运行程序（包名 <code>com.niufish.pattern.chainOfResponsibility</code>），实现抽象处理者 <code>Handler</code>（持有下家引用 <code>_successor</code> 及 getter/setter）、两个具体处理者 <code>ConcreteHandler1</code> 与 <code>ConcreteHandler2</code> 及客户端测试类 <code>Client</code>（将 <code>handler1</code> 的下家设为 <code>handler2</code> 并发起请求）。</p>
<div class="ep-svg-box"><svg viewBox="0 0 680 332" width="680" height="332" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-20 责任链设计模式">
<defs>
<marker id="cor-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
</marker>
</defs>
<rect x="40" y="90" width="185" height="106" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="40" y1="120" x2="225" y2="120" stroke="#111111" stroke-width="1.2"/>
<line x1="40" y1="162" x2="225" y2="162" stroke="#111111" stroke-width="1.2"/>
<text x="132" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Client</text>
<text x="52" y="140" font-size="12" fill="#111111">-handler1 : Handler</text>
<text x="52" y="155" font-size="12" fill="#111111">-handler2 : Handler</text>
<text x="52" y="184" font-size="12" fill="#111111">+update()</text>
<rect x="330" y="22" width="220" height="122" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="330" y1="52" x2="550" y2="52" stroke="#111111" stroke-width="1.2"/>
<line x1="330" y1="78" x2="550" y2="78" stroke="#111111" stroke-width="1.2"/>
<text x="440" y="42" text-anchor="middle" font-size="14" font-weight="700" font-style="italic" fill="#111111">Handler</text>
<text x="344" y="70" font-size="12" fill="#111111">#successor : Handler</text>
<text x="344" y="98" font-size="12" fill="#111111">+handleRequest()</text>
<text x="344" y="115" font-size="12" fill="#111111">+getHandler() : Handler</text>
<text x="344" y="132" font-size="12" fill="#111111">+setHandler()</text>
<rect x="330" y="200" width="220" height="96" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="330" y1="228" x2="550" y2="228" stroke="#111111" stroke-width="1.2"/>
<line x1="330" y1="240" x2="550" y2="240" stroke="#111111" stroke-width="1.2"/>
<text x="440" y="219" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">ConcreteHandler</text>
<text x="344" y="258" font-size="12" fill="#111111">+handleRequest()</text>
<text x="344" y="274" font-size="12" fill="#111111">+getHandler() : Handler</text>
<text x="344" y="289" font-size="12" fill="#111111">+setHandler()</text>
<line x1="440" y1="200" x2="440" y2="146" stroke="#111111" stroke-width="1.4" marker-end="url(#cor-tri)"/>
<polygon points="505,144 512,154 505,164 498,154" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<polyline points="505,164 505,180 615,180 615,83 550,83" fill="none" stroke="#111111" stroke-width="1.4"/>
<text x="488" y="164" font-size="11.5" font-weight="600" fill="#111111">1</text>
<text x="560" y="75" font-size="11.5" font-weight="600" fill="#111111">0..1</text>
<text x="564" y="172" font-size="11" font-weight="600" fill="#111111">#successor</text>
<text x="340" y="320" text-anchor="middle" font-size="12" fill="#111111">图 8-20 责任链设计模式（教材 P213）</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Handler.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.chainOfResponsibility;

public abstract class Handler {

    protected Handler _successor;

    public abstract void handleRequest();

    public void setSuccessor(Handler successor) {
        _successor = successor;
    }

    public Handler getSuccessor() {
        return _successor;
    }

}</code></pre>

<p class="ep-file">2. ConcreteHandler1.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.chainOfResponsibility;

public class ConcreteHandler1 extends Handler {

    public void handleRequest() {
        if (getSuccessor() != null) {
            System.out.println("ConcreteHandler1的下家是:" + getSuccessor());
            getSuccessor().handleRequest();
        } else {
            System.out.println("ConcreteHandler1结束了");
        }
    }

    public String toString() {
        return "ConcreteHandler1";
    }

}</code></pre>

<p class="ep-file">3. ConcreteHandler2.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.chainOfResponsibility;

public class ConcreteHandler2 extends Handler {

    public void handleRequest() {
        if (getSuccessor() != null) {
            System.out.println("ConcreteHandler2的下家是:" + getSuccessor());
            getSuccessor().handleRequest();
        } else {
            System.out.println("ConcreteHandler2结束了");
        }
    }

    public String toString() {
        return "ConcreteHandler2";
    }
}</code></pre>

<p class="ep-file">4. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.chainOfResponsibility;

public class Client {

    public static void main(String[] args) {
        Handler handler1 = new ConcreteHandler1();
        Handler handler2 = new ConcreteHandler2();
        handler1.setSuccessor(handler2);
        handler1.handleRequest();
    }
}</code></pre>

</div>

## 解析

> **考情提示**：**了解**（行为型模式，教材 8.5.3 节 P212–P214）。重点记住 **纯 vs 不纯责任链** 概念、图 8-20 中 `Handler` 的**自聚合环**（`1` → `0..1`），以及 `com.niufish.pattern.chainOfResponsibility` 完整代码。

### 模式核心定义、分类与角色

- **定义**：为多个对象提供处理一个请求的机会，从而解耦发送方和接收方，该请求沿多个处理单元对象形成的链条进行传递直至某一个对象对其进行处理。
- **纯责任链 vs 不纯责任链**（教材 P212）：
  - **纯责任链**：每个处理者要么**自己完全处理**请求，要么**把请求传递给下一个**处理者（二选一）。
  - **不纯责任链**：每个处理者可以**处理一部分**请求，之后继续把请求发送给下一个处理单元。
- **2 个核心角色**：
  1. `Handler`（抽象处理者）：定义处理请求的接口，并持有下家处理者 `successor` 的引用（及 getter/setter）。
  2. `ConcreteHandler`（具体处理者）：决定自己处理请求，还是转发给下家处理者。
- **图 8-20 读图要点**：原书图 8-20 中 `Client` 与 `Handler` 之间未画连线（仅在 `Client` 属性栏列出 `-handler1`、`-handler2`）；`Handler` 底部以空心菱形自聚合回右侧，多重性 `1` → `0..1`（对应代码中的 `protected Handler _successor;` 与 `getSuccessor()`/`setSuccessor()`）。

### 预期控制台输出

```text
ConcreteHandler1的下家是:ConcreteHandler2
ConcreteHandler2结束了
```

### 答题采分点

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 自聚合结构</div>
<div class="score-item-desc"><code>Handler</code> 持有 <code>protected Handler _successor;</code>，类图中自聚合环标注多重性 <code>1</code> 与 <code>0..1</code>。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 链式组装与转发</div>
<div class="score-item-desc"><code>Client</code> 通过 <code>handler1.setSuccessor(handler2)</code> 串起责任链；各具体处理者判断 <code>getSuccessor() != null</code> 后向下转发。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · 纯 vs 不纯责任链</div>
<div class="score-item-desc"><strong>纯责任链</strong>：要么全处理要么全转发；<strong>不纯责任链</strong>：处理一部分后继续传递给下家。</div>
</div>
</div>
