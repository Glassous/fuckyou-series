---
title: 07 · 适配器模式（Adapter）
order: 7
desc: 大概率不考；纯享版白底黑字双例题试卷（例题 1 类适配器 + 例题 2 对象适配器教材图 8-17，均含零注释完整 Java 实现）与下方对照解析
tags:
  - Java
  - 了解
---

## 例题 1：类适配器（`com.niufish.pattern.adapter.forClass`）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 1</span>适配器模式 —— 类适配器（<code>com.niufish.pattern.adapter.forClass</code>）</div>
<p><strong>【题目】</strong>下图为基于继承与接口实现的<strong>类适配器模式（Class Adapter）</strong>UML 类图。请使用 Java 编写完整的可运行程序（包名 <code>com.niufish.pattern.adapter.forClass</code>），定义目标接口 <code>Target</code>、待适配源类 <code>Adaptee</code>（提供 <code>specificRequest()</code> 方法输出 <code>"Adaptee work"</code>）、类适配器 <code>Adapter</code>（同时继承 <code>Adaptee</code> 并实现 <code>Target</code>）以及客户端测试类 <code>Client</code>。</p>
<div class="ep-svg-box"><svg viewBox="0 0 640 258" width="640" height="258" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="类适配器模式 UML 类图">
<defs>
<marker id="adpc-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
</marker>
</defs>
<rect x="65" y="20" width="185" height="78" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="65" y1="62" x2="250" y2="62" stroke="#111111" stroke-width="1.2"/>
<text x="157" y="39" text-anchor="middle" font-size="11.5" fill="#111111">&lt;&lt;接口&gt;&gt;</text>
<text x="157" y="55" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Target</text>
<text x="80" y="84" font-size="12.5" fill="#111111">+request()</text>
<rect x="390" y="20" width="185" height="78" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="390" y1="48" x2="575" y2="48" stroke="#111111" stroke-width="1.2"/>
<line x1="390" y1="62" x2="575" y2="62" stroke="#111111" stroke-width="1.2"/>
<text x="482" y="39" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Adaptee</text>
<text x="405" y="84" font-size="12.5" fill="#111111">+specificRequest()</text>
<rect x="215" y="142" width="210" height="78" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="215" y1="170" x2="425" y2="170" stroke="#111111" stroke-width="1.2"/>
<line x1="215" y1="184" x2="425" y2="184" stroke="#111111" stroke-width="1.2"/>
<text x="320" y="161" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Adapter</text>
<text x="230" y="206" font-size="12.5" fill="#111111">+request()</text>
<polyline points="270,142 270,120 157,120 157,100" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#adpc-tri)"/>
<polyline points="370,142 370,120 482,120 482,100" fill="none" stroke="#111111" stroke-width="1.4" marker-end="url(#adpc-tri)"/>
<text x="172" y="114" font-size="11" fill="#111111">implements</text>
<text x="415" y="114" font-size="11" fill="#111111">extends</text>
<text x="320" y="246" text-anchor="middle" font-size="12" fill="#111111">类适配器模式 UML 类图（继承 Adaptee + 实现 Target）</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Target.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.adapter.forClass;

public interface Target {

    void request();

}</code></pre>

<p class="ep-file">2. Adaptee.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.adapter.forClass;

public class Adaptee {

    public void specificRequest() {
        System.out.println("Adaptee work");
    }

}</code></pre>

<p class="ep-file">3. Adapter.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.adapter.forClass;

public class Adapter extends Adaptee implements Target {

    public void request() {
        this.specificRequest();
    }

}</code></pre>

<p class="ep-file">4. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.adapter.forClass;

public class Client {

    public static void main(String[] args) {
        Target t = new Adapter();
        t.request();
    }
}</code></pre>

</div>

### 解析（例题 1：类适配器）

> **考情提示**：**大概率不考**（结构型模式，教材 8.4.2 节 P204–P206）。作为了解与保底内容，重点区分**类适配器（继承）**与**对象适配器（组合/委托）**的 UML 画法及代码差异。

- **模式定义**：把一个类的接口变换成客户端所期望的另一种接口，从而使原本因接口不匹配而无法在一起工作的两个类可以正常通信。常见别名：**包装器（Wrapper）**。
- **3 个核心角色**：
  1. `Target`（目标角色）：客户端所期望得到的接口（或类）。
  2. `Adaptee`（源/适配者角色）：已存在的、需要被适配的类。
  3. `Adapter`（适配器角色）：**只能以类的形式体现**，负责将 `Adaptee` 接口转换为 `Target` 接口。
- **类适配器机制**：Java 不支持类的多继承，因此类适配器通过 `extends Adaptee`（实线空心三角）同时 `implements Target`（虚线空心三角）完成接口转换。
- **预期控制台输出**：

```text
Adaptee work
```

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 继承与实现</div>
<div class="score-item-desc"><code>Adapter</code> 必须同时 <code>extends Adaptee implements Target</code>，并在 <code>request()</code> 中调用 <code>this.specificRequest()</code>。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 面向接口调用</div>
<div class="score-item-desc"><code>Client</code> 中以目标接口类型声明引用 <code>Target t = new Adapter();</code>，再调用 <code>t.request()</code>。</div>
</div>
</div>

---

## 例题 2：对象适配器（`com.niufish.pattern.adapter.forObject`，教材图 8-17）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 2</span>适配器模式 —— 对象适配器（教材图 8-17 · <code>com.niufish.pattern.adapter.forObject</code>）</div>
<p><strong>【题目】</strong>下图为教材图 8-17 适配器设计模式（对象适配器）的 UML 类图。请基于组合/委托机制使用 Java 编写对象适配器实现（包名 <code>com.niufish.pattern.adapter.forObject</code>），复用 <code>com.niufish.pattern.adapter.forClass</code> 中的 <code>Target</code> 与 <code>Adaptee</code>，编写内部持有 <code>Adaptee</code> 引用的适配器类 <code>Adapter</code> 与测试客户端类 <code>Client</code>。</p>
<div class="ep-svg-box"><svg viewBox="0 0 680 322" width="680" height="322" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-17 适配器设计模式 —— 对象适配器">
<defs>
<marker id="adp-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
</marker>
<marker id="adp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
<path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#111111" stroke-width="1.4"/>
</marker>
</defs>
<rect x="60" y="24" width="190" height="82" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="60" y1="68" x2="250" y2="68" stroke="#111111" stroke-width="1.2"/>
<text x="155" y="43" text-anchor="middle" font-size="11.5" fill="#111111">&lt;&lt;接口&gt;&gt;</text>
<text x="155" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Target</text>
<text x="74" y="90" font-size="12.5" fill="#111111">+someMethod()</text>
<rect x="430" y="30" width="170" height="70" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="430" y1="62" x2="600" y2="62" stroke="#111111" stroke-width="1.2"/>
<line x1="430" y1="80" x2="600" y2="80" stroke="#111111" stroke-width="1.2"/>
<text x="515" y="51" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Client</text>
<rect x="60" y="164" width="190" height="96" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="60" y1="192" x2="250" y2="192" stroke="#111111" stroke-width="1.2"/>
<line x1="60" y1="206" x2="250" y2="206" stroke="#111111" stroke-width="1.2"/>
<text x="155" y="183" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Adapter</text>
<text x="74" y="224" font-size="12" fill="#111111">+someMethod()</text>
<text x="74" y="240" font-size="12" fill="#111111">+otherMethod1()</text>
<text x="74" y="255" font-size="12" fill="#111111">+otherMethod2()</text>
<rect x="430" y="172" width="170" height="80" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="430" y1="202" x2="600" y2="202" stroke="#111111" stroke-width="1.2"/>
<line x1="430" y1="218" x2="600" y2="218" stroke="#111111" stroke-width="1.2"/>
<text x="515" y="192" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Adaptee</text>
<text x="444" y="239" font-size="12.5" fill="#111111">+adapteeMethod()</text>
<line x1="430" y1="65" x2="252" y2="65" stroke="#111111" stroke-width="1.4" marker-end="url(#adp-arr)"/>
<line x1="155" y1="164" x2="155" y2="108" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#adp-tri)"/>
<polyline points="155,260 155,286 515,286 515,252" fill="none" stroke="#111111" stroke-width="1.4"/>
<text x="524" y="273" font-size="11.5" font-weight="600" fill="#111111">-adaptee</text>
<text x="340" y="311" text-anchor="middle" font-size="12" fill="#111111">图 8-17 适配器设计模式 —— 对象适配器（教材 P204）</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Adapter.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.adapter.forObject;

import com.niufish.pattern.adapter.forClass.Adaptee;
import com.niufish.pattern.adapter.forClass.Target;

public class Adapter implements Target {

    private Adaptee _adaptee;

    public Adapter(Adaptee adaptee) {
        _adaptee = adaptee;
    }

    public void request() {
        _adaptee.specificRequest();
    }

}</code></pre>

<p class="ep-file">2. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.adapter.forObject;

import com.niufish.pattern.adapter.forClass.Adaptee;
import com.niufish.pattern.adapter.forClass.Target;

public class Client {

    public static void main(String[] args) {
        Target t = new Adapter(new Adaptee());
        t.request();
    }
}</code></pre>

<p class="ep-foot">注：<code>Target</code> 与 <code>Adaptee</code> 直接 <code>import</code> 复用 <code>com.niufish.pattern.adapter.forClass</code> 包中的定义，因此本包仅需实现 <code>Adapter.java</code> 与 <code>Client.java</code>。</p>
</div>

### 解析（例题 2：对象适配器）

- **原书图 8-17 读图要点**：原图底部以无箭头实线连接 `Adapter` 与 `Adaptee`，并在 `Adaptee` 端标注角色名 `-adaptee`，表示对象适配器通过成员属性持有源对象引用并委派调用。
- **预期控制台输出**：

```text
Adaptee work
```

#### 类适配器 vs 对象适配器对比

| 对比维度 | 类适配器模式 | 对象适配器模式 |
| :--- | :--- | :--- |
| 实现机制 | 基于**继承**（Java 中 `extends Adaptee implements Target`） | 基于**组合/委托**（`implements Target`，内部持有 `_adaptee`） |
| 适用范围 | 只能应用于 `Adaptee` 本身，**不能**应用于其子类 | 可应用于 `Adaptee` 及其**所有子类** |
| 静态/动态 | 建立时即静态与 `Adaptee` 关联 | 动态委托关联 |
| 重写能力 | 可重写 `Adaptee` 的方法 | 通过引用委派，不易重写 `Adaptee` 方法 |
| 客户端可见性 | 客户端代码对 `Adaptee` 可见 | 客户端与 `Adaptee` 解耦，仅 `Adapter` 持有引用 |
| UML 连线 | `Adapter` 实线空心三角继承 `Adaptee` + 虚线空心三角实现 `Target` | 即**图 8-17**：`Adapter` 实现 `Target` 并关联 `-adaptee` |

#### 教材 P205–P206 CAD 绘图编辑器案例映射

- `Target` → `public interface Shape { public void draw(); }`
- `Adaptee` → `public class TextViewer { public void display() ... }`
- `Adapter` → `public class TextShape implements Shape`（对象适配器方案：内部持有 `private TextViewer adaptee;`，通过构造方法注入并在 `displayText()` 中委派调用 `adaptee.display()`）。

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 组合委派</div>
<div class="score-item-desc"><code>Adapter</code> 仅 <code>implements Target</code>，通过成员变量 <code>private Adaptee _adaptee;</code> 与构造方法注入源对象，在 <code>request()</code> 中委派 <code>_adaptee.specificRequest()</code>。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 方案选型对比</div>
<div class="score-item-desc">对象适配器遵循<strong>组合/聚合复用原则</strong>，可适配 <code>Adaptee</code> 及其所有子类；类适配器受单继承限制，仅能适配单个 <code>Adaptee</code> 类。</div>
</div>
</div>
