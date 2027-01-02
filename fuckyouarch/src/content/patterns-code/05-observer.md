---
title: 05 · 观察者模式（Observer）
order: 5
desc: 去年已考 / 今年大概率不考；纯享版白底黑字试卷（原书图 8-19 黑白类图 + 零注释 com.niufish.pattern.observer 完整 Java 实现）与下方解析
tags:
  - Java
  - 了解
---

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题</span>观察者模式（Observer）—— 教材图 8-19 与完整 Java 实现</div>
<p><strong>【题目】</strong>下图为教材图 8-19 观察者设计模式（Observer）的 UML 类图。请依据观察者模式的结构与职责，使用 Java 编写完整的可运行程序（包名 <code>com.niufish.pattern.observer</code>），复用 JDK 内置的 <code>java.util.Observable</code> 与 <code>java.util.Observer</code>，实现具体主题类 <code>ConcreteSubject</code>、具体观察者类 <code>ConcreteObserver</code> 及测试客户端类 <code>Client</code>（建立主题与观察者的关联，在主题数据变更为 <code>"hello"</code> 时自动通知观察者输出最新数据）。</p>
<div class="ep-svg-box"><svg viewBox="0 0 700 355" width="700" height="355" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-19 观察者设计模式">
<defs>
<marker id="obs-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
</marker>
</defs>
<rect x="40" y="24" width="210" height="106" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="40" y1="68" x2="250" y2="68" stroke="#111111" stroke-width="1.2"/>
<text x="145" y="43" text-anchor="middle" font-size="11.5" fill="#111111">&lt;&lt;接口&gt;&gt;</text>
<text x="145" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Subject</text>
<text x="54" y="86" font-size="12.5" fill="#111111">+register()</text>
<text x="54" y="103" font-size="12.5" fill="#111111">+clear()</text>
<text x="54" y="120" font-size="12.5" fill="#111111">+notifyObserver()</text>
<rect x="440" y="36" width="200" height="82" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="440" y1="80" x2="640" y2="80" stroke="#111111" stroke-width="1.2"/>
<text x="540" y="55" text-anchor="middle" font-size="11.5" fill="#111111">&lt;&lt;接口&gt;&gt;</text>
<text x="540" y="73" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Observer</text>
<text x="454" y="103" font-size="12.5" fill="#111111">+update()</text>
<rect x="30" y="189" width="230" height="122" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="30" y1="220" x2="260" y2="220" stroke="#111111" stroke-width="1.2"/>
<line x1="30" y1="246" x2="260" y2="246" stroke="#111111" stroke-width="1.2"/>
<text x="145" y="210" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">ConcreteSubject</text>
<text x="42" y="238" font-size="11.8" fill="#111111">-observerList : Vector&lt;Observer&gt;</text>
<text x="42" y="266" font-size="12.5" fill="#111111">+register()</text>
<text x="42" y="284" font-size="12.5" fill="#111111">+clear()</text>
<text x="42" y="302" font-size="12.5" fill="#111111">+notifyObserver()</text>
<rect x="440" y="206" width="200" height="82" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="440" y1="236" x2="640" y2="236" stroke="#111111" stroke-width="1.2"/>
<line x1="440" y1="254" x2="640" y2="254" stroke="#111111" stroke-width="1.2"/>
<text x="540" y="226" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">ConcreteObserver</text>
<text x="454" y="274" font-size="12.5" fill="#111111">+update()</text>
<line x1="145" y1="189" x2="145" y2="132" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#obs-tri)"/>
<line x1="540" y1="206" x2="540" y2="120" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#obs-tri)"/>
<polygon points="260,250 271,243 282,250 271,257" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<polyline points="282,250 340,250 340,77 440,77" fill="none" stroke="#111111" stroke-width="1.4"/>
<text x="275" y="236" font-size="12" font-weight="600" fill="#111111">1</text>
<text x="406" y="70" font-size="12" font-weight="600" fill="#111111">0..*</text>
<text x="348" y="67" font-size="11.5" font-weight="600" fill="#111111">-observerList</text>
<text x="350" y="342" text-anchor="middle" font-size="12" fill="#111111">图 8-19 观察者设计模式（教材 P209）</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. ConcreteSubject.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.observer;

import java.util.Observable;

public class ConcreteSubject extends Observable {

    private String _data = "";

    public String getData() {
        return _data;
    }

    public void setData(String data) {
        if (!this._data.equals(data)) {
            this._data = data;
            setChanged();
        }
        notifyObservers();
    }
}</code></pre>

<p class="ep-file">2. ConcreteObserver.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.observer;

import java.util.Observable;
import java.util.Observer;

public class ConcreteObserver implements Observer {

    public ConcreteObserver(ConcreteSubject cs) {
        cs.addObserver(this);
    }

    public void update(Observable o, Object arg) {
        System.out.println("Data has been changed to:" + ((ConcreteSubject) o).getData());
    }

}</code></pre>

<p class="ep-file">3. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.observer;

public class Client {

    public static void main(String[] args) {
        ConcreteSubject cs = new ConcreteSubject();
        ConcreteObserver co = new ConcreteObserver(cs);
        cs.setData("hello");
    }
}</code></pre>

</div>

## 解析

> **考情提示**：**去年已考 / 今年大概率不考**（行为型模式，教材 8.5.2 节 P209–P212）。作为了解与保底复习，需能识别原书图 8-19、说出观察者与 MVC 的联系，并掌握 `com.niufish.pattern.observer` 规范代码。

### 模式核心定义与角色

- **定义**：定义了一对多的依赖关系，让多个观察者对象可以同时监听某一个主题对象。当这个主题对象状态发生变化时，会通知所有观察者对象，使它们能够自动更新。
- **常见别名**：发布/订阅（Publish/Subscribe）、模型/视图（Model/View）、源/监听器（Source/Listener）、从属者（Dependents）。
- **4 个核心角色**：
  1. `Subject`（抽象主题）：维护观察者集合，提供注册、删除和通知观察者的接口。
  2. `Observer`（抽象观察者）：为具体观察者定义接收通知的更新接口 `update()`。
  3. `ConcreteSubject`（具体主题）：存储具体状态，状态改变时向所有已注册观察者发送通知。
  4. `ConcreteObserver`（具体观察者）：实现更新接口，在收到通知后同步自身状态。
- **类图读图要点**：教材 P210 强调聚合关系从 `ConcreteSubject` 指向抽象接口 `Observer`（而非 `ConcreteObserver`），多重性为 `1` 对 `0..*`，直接体现了**依赖倒置原则（DIP）**。

### 预期控制台输出

```text
Data has been changed to:hello
```

### JDK 弃用提示与教材案例对照

> **JDK 弃用提示**：参考实现复用了 JDK 自带的 `java.util.Observable` 与 `java.util.Observer`；二者在 **Java 9 中已标记为 `@Deprecated(since="9")`**（实际工程多改用 `PropertyChangeListener`、响应式流或自定义接口）。此处严格保持与 `设计模式-案例代码` 包结构及 API 完全一致。

**教材 P210–P211 教务秘书示例要点（自定义接口方案对照）**：
- 若考题要求**不依赖 JDK `Observable` / `Observer`**，可按图 8-19 自行声明两个接口：
  - `Subject`：`register(Observer)`、`clear(Observer)`、`notifyObserver()`
  - `Observer`：`update()`
- 具体主题 `TeachingSecretary` 内部使用线程安全的 `private Vector<Observer> observerList = new Vector<Observer>();` 维护教工观察者列表。
- **与 MVC 架构模式的联系**（课后习题 6）：模型（Model）充当被观察者（Subject），视图（View）充当观察者（Observer），模型状态改变时自动广播通知所有关联视图刷新，实现模型与视图的解耦。

### 答题采分点

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 注册与通知</div>
<div class="score-item-desc">必须包含 <code>setChanged()</code> + <code>notifyObservers()</code>（或自定义 <code>notifyObserver()</code> 遍历集合调用 <code>update()</code>）。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 依赖倒置</div>
<div class="score-item-desc">类图中聚合箭头指向抽象 <code>Observer</code> 接口而非具体类 <code>ConcreteObserver</code>，多重性为 <code>1</code> 对 <code>0..*</code>。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · Client 完整入口</div>
<div class="score-item-desc">创建主题与观察者并建立挂钩关系，调用 <code>setData("hello")</code> 触发状态变更通知。</div>
</div>
</div>
