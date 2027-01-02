---
title: 02 · 抽象工厂模式（Abstract Factory）
desc: 头号压轴必考：纯享版白底黑字试卷（原书图 8-12 IT 企业产品族标准版 + 3 工厂变体完整零注释 Java 实现）与下方通用结构图 8-11 / 录音警告 / 采分点解析
order: 2
tags: ["超重要", "Java", "重点"]
---

## 例题 1：IT 企业产品族标准版（教材图 8-12 · 2 工厂）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 1</span>抽象工厂模式 —— IT 企业产品族标准版（教材图 8-12，P198）</div>
<p><strong>【题目】</strong>某软件研发平台需要为不同 IT 企业提供成套的开发工具集（<code>ToolKit</code>）与数据库（<code>DB</code>）产品族：其中微软（<code>Microsoft</code>）提供 <code>VisualStudio</code> 与 <code>SQLServer</code>；IBM 提供 <code>WebSphereStudio</code> 与 <code>DB2</code>。请使用<strong>抽象工厂模式</strong>画出 UML 类图，并按图给出包含<strong>所有接口、具体产品、抽象工厂、具体工厂及 <code>Client</code> 客户端类</strong>的完整 Java 代码实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 800 390" width="760" height="370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-12 抽象工厂设计模式示例（IT 企业产品族）">
<defs>
<marker id="af12-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="af12-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="135" y="20" width="160" height="58" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="135" y1="56" x2="295" y2="56" stroke="#111111" stroke-width="1.2"/>
<text x="215" y="36" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="215" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">ToolKit</text>
<rect x="48" y="120" width="150" height="44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="123" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">VisualStudio</text>
<rect x="232" y="120" width="150" height="44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="307" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">WebSphereStudio</text>
<polyline points="123,120 123,98 215,98 215,79" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af12-impl)"/>
<polyline points="307,120 307,98 215,98 215,79" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
<rect x="135" y="200" width="160" height="58" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="135" y1="236" x2="295" y2="236" stroke="#111111" stroke-width="1.2"/>
<text x="215" y="216" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="215" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">DB</text>
<rect x="48" y="300" width="150" height="44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="123" y="327" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">SQLServer</text>
<rect x="232" y="300" width="150" height="44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="307" y="327" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">DB2</text>
<polyline points="123,300 123,278 215,278 215,259" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af12-impl)"/>
<polyline points="307,300 307,278 215,278 215,259" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
<rect x="505" y="20" width="210" height="96" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="505" y1="56" x2="715" y2="56" stroke="#111111" stroke-width="1.2"/>
<line x1="505" y1="68" x2="715" y2="68" stroke="#111111" stroke-width="1.2"/>
<text x="610" y="36" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="610" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Enterprise</text>
<text x="517" y="88" font-size="11.5" fill="#111111">+createToolKit() : ToolKit</text>
<text x="517" y="106" font-size="11.5" fill="#111111">+createDB() : DB</text>
<rect x="424" y="186" width="175" height="82" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="424" y1="214" x2="599" y2="214" stroke="#111111" stroke-width="1.2"/>
<line x1="424" y1="226" x2="599" y2="226" stroke="#111111" stroke-width="1.2"/>
<text x="511" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Microsoft</text>
<text x="434" y="244" font-size="11" fill="#111111">+createToolKit() : ToolKit</text>
<text x="434" y="261" font-size="11" fill="#111111">+createDB() : DB</text>
<rect x="614" y="186" width="175" height="82" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="614" y1="214" x2="789" y2="214" stroke="#111111" stroke-width="1.2"/>
<line x1="614" y1="226" x2="789" y2="226" stroke="#111111" stroke-width="1.2"/>
<text x="701" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">IBM</text>
<text x="624" y="244" font-size="11" fill="#111111">+createToolKit() : ToolKit</text>
<text x="624" y="261" font-size="11" fill="#111111">+createDB() : DB</text>
<polyline points="511,186 511,150 610,150 610,118" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af12-impl)"/>
<polyline points="701,186 701,150 610,150 610,118" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
<polyline points="424,200 408,200 408,10 18,10 18,142 46,142" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af12-dep)"/>
<polyline points="18,142 18,322 46,322" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af12-dep)"/>
<polyline points="701,268 701,368 307,368 307,346" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af12-dep)"/>
<polyline points="402,368 402,142 384,142" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af12-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. ToolKit.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public interface ToolKit {
    String getInfo();
}</code></pre>

<p class="ep-file">2. DB.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public interface DB {
    String getInfo();
}</code></pre>

<p class="ep-file">3. VisualStudio.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class VisualStudio implements ToolKit {

    public String getInfo() {
        return "Microsoft VisualStudio";
    }

    public String toString() {
        return "VisualStudio";
    }
}</code></pre>

<p class="ep-file">4. WebSphereStudio.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class WebSphereStudio implements ToolKit {

    public String getInfo() {
        return "IBM WebSphereStudio";
    }

    public String toString() {
        return "WebSphereStudio";
    }
}</code></pre>

<p class="ep-file">5. SQLServer.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class SQLServer implements DB {

    public String getInfo() {
        return "Microsoft SQLServer";
    }

    public String toString() {
        return "SQLServer";
    }
}</code></pre>

<p class="ep-file">6. DB2.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class DB2 implements DB {

    public String getInfo() {
        return "IBM DB2";
    }

    public String toString() {
        return "DB2";
    }
}</code></pre>

<p class="ep-file">7. Enterprise.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public interface Enterprise {
    ToolKit createToolKit();
    DB createDB();
}</code></pre>

<p class="ep-file">8. Microsoft.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class Microsoft implements Enterprise {

    public ToolKit createToolKit() {
        return new VisualStudio();
    }

    public DB createDB() {
        return new SQLServer();
    }
}</code></pre>

<p class="ep-file">9. IBM.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class IBM implements Enterprise {

    public ToolKit createToolKit() {
        return new WebSphereStudio();
    }

    public DB createDB() {
        return new DB2();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class Client {

    public static void main(String[] args) {
        Enterprise factory = new Microsoft();
        ToolKit tk1 = factory.createToolKit();
        DB db1 = factory.createDB();
        System.out.println(tk1.getInfo() + " + " + db1.getInfo());

        factory = new IBM();
        ToolKit tk2 = factory.createToolKit();
        DB db2 = factory.createDB();
        System.out.println(tk2.getInfo() + " + " + db2.getInfo());
    }
}</code></pre>

</div>

### 解析

- **考情定位**：创建型模式 · **P0 头号压轴重点**（教材 P197–P199，图 8-11 / 图 8-12）。
- **核心定义**：提供一个创建一系列相关或相互依赖对象的接口，而无需指定它们具体的类。针对**多个产品等级结构（产品族）**。

:::warning 录音特别强调（极易丢分！）
**抽象工厂压轴题的题干通常不给客户端代码！**
考试作答时，**绝对不能只写接口和工厂类**，必须把类图上画出来的**每一个框（所有抽象产品、具体产品、抽象工厂、具体工厂）、每一个方法，以及自己补全的 `Client.java` 客户端类（含 `main` 方法）全部完整写出来！**
:::

#### 原书通用结构图对照（图 8-11，P197）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>图 8-11 抽象工厂设计模式（标准结构图，P197）</span>
    <span class="arch-badge-super" style="padding:2px 8px;border-radius:999px;font-size:11px;border:1px solid;">必背结构</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 800 390" width="760" height="370" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="af11-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
        </marker>
        <marker id="af11-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/>
        </marker>
      </defs>
      <rect x="135" y="20" width="160" height="58" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
      <line x1="135" y1="56" x2="295" y2="56" stroke="#111111" stroke-width="1.2"/>
      <text x="215" y="36" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
      <text x="215" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">AbstractProductA</text>
      <rect x="48" y="120" width="150" height="44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <text x="123" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">ConcreteProductA1</text>
      <rect x="232" y="120" width="150" height="44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <text x="307" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">ConcreteProductA2</text>
      <polyline points="123,120 123,98 215,98 215,79" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af11-impl)"/>
      <polyline points="307,120 307,98 215,98 215,79" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
      <rect x="135" y="200" width="160" height="58" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
      <line x1="135" y1="236" x2="295" y2="236" stroke="#111111" stroke-width="1.2"/>
      <text x="215" y="216" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
      <text x="215" y="230" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">AbstractProductB</text>
      <rect x="48" y="300" width="150" height="44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <text x="123" y="327" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">ConcreteProductB1</text>
      <rect x="232" y="300" width="150" height="44" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <text x="307" y="327" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">ConcreteProductB2</text>
      <polyline points="123,300 123,278 215,278 215,259" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af11-impl)"/>
      <polyline points="307,300 307,278 215,278 215,259" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
      <rect x="515" y="20" width="185" height="96" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
      <line x1="515" y1="56" x2="700" y2="56" stroke="#111111" stroke-width="1.2"/>
      <line x1="515" y1="68" x2="700" y2="68" stroke="#111111" stroke-width="1.2"/>
      <text x="607" y="36" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
      <text x="607" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">AbstractFactory</text>
      <text x="527" y="88" font-size="12" fill="#111111">+createProductA()</text>
      <text x="527" y="106" font-size="12" fill="#111111">+createProductB()</text>
      <rect x="432" y="186" width="160" height="82" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <line x1="432" y1="214" x2="592" y2="214" stroke="#111111" stroke-width="1.2"/>
      <line x1="432" y1="226" x2="592" y2="226" stroke="#111111" stroke-width="1.2"/>
      <text x="512" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ConcreteFactory1</text>
      <text x="444" y="244" font-size="11.5" fill="#111111">+createProductA()</text>
      <text x="444" y="261" font-size="11.5" fill="#111111">+createProductB()</text>
      <rect x="616" y="186" width="160" height="82" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <line x1="616" y1="214" x2="776" y2="214" stroke="#111111" stroke-width="1.2"/>
      <line x1="616" y1="226" x2="776" y2="226" stroke="#111111" stroke-width="1.2"/>
      <text x="696" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ConcreteFactory2</text>
      <text x="628" y="244" font-size="11.5" fill="#111111">+createProductA()</text>
      <text x="628" y="261" font-size="11.5" fill="#111111">+createProductB()</text>
      <polyline points="512,186 512,150 607,150 607,118" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af11-impl)"/>
      <polyline points="696,186 696,150 607,150 607,118" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
      <polyline points="432,200 412,200 412,10 18,10 18,142 46,142" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af11-dep)"/>
      <polyline points="18,142 18,322 46,322" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af11-dep)"/>
      <polyline points="696,268 696,368 307,368 307,346" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af11-dep)"/>
      <polyline points="402,368 402,142 384,142" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af11-dep)"/>
    </svg>
  </div>
  <div class="arch-diagram-note">左右分区：左侧两个产品等级结构（<code>A</code> / <code>B</code>）上下排列；右侧工厂等级结构。<code>Factory1</code> 创建 <code>A1+B1</code> 产品族，<code>Factory2</code> 创建 <code>A2+B2</code> 产品族。</div>
</div>

#### 预期控制台输出

```text
Microsoft VisualStudio + Microsoft SQLServer
IBM WebSphereStudio + IBM DB2
```

#### 5 个考试采分点

<div class="score-grid">
  <div class="score-item">
    <div class="score-item-head">采分点 1 · 多组抽象产品接口</div>
    <div class="score-item-desc">按类图完整定义全部抽象产品接口（<code>ToolKit</code>、<code>DB</code>），一个不能漏。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 2 · 抽象工厂多方法声明</div>
    <div class="score-item-desc"><code>Enterprise</code> 中每个产品等级结构对应一个返回抽象接口的工厂方法（<code>createToolKit()</code>、<code>createDB()</code>）。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 3 · 全部具体产品类</div>
    <div class="score-item-desc">严格对应产品族写齐所有具体产品（如 2 工厂写 4 个，3 工厂写 6 个），实现对应抽象产品接口。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 4 · 具体工厂成套返回</div>
    <div class="score-item-desc">每个具体工厂实现 <code>Enterprise</code>，必须保证同一工厂返回<strong>同一厂商配套的产品族</strong>（不可混搭）。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 5 · 必写完整 Client.java</div>
    <div class="score-item-desc">题干不给客户端代码，必须主动补全 <code>Client.main</code>，用抽象类型 <code>Enterprise</code>、<code>ToolKit</code>、<code>DB</code> 调用并输出。</div>
  </div>
</div>

---

## 例题 2：3 工厂产品族变体实战（新增 `Oracle` 产品族）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 2</span>抽象工厂变体实战 —— 3 工厂产品族扩展（新增 Oracle 产品族）</div>
<p><strong>【题目】</strong>在例题 1 基础上横向扩展第 3 个 IT 厂商 <code>Oracle</code>，配套提供开发工具 <code>JDeveloper</code> 与数据库 <code>OracleDB</code>。要求原有 <code>ToolKit</code>、<code>DB</code>、<code>Enterprise</code> 及微软、IBM 相关类<strong>一行不改</strong>，请画出 3 工厂产品族扩展 UML 类图，并给出新增具体产品类、具体工厂类及支持 3 套产品族统一调度的完整 <code>Client.java</code>。</p>
<div class="ep-svg-box"><svg viewBox="0 0 906 426" width="820" height="386" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="抽象工厂 3 工厂产品族扩展 UML 类图（新增 Oracle 产品族）">
<defs>
<marker id="af3-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="af3-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="190" y="26" width="120" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="190" y1="62" x2="310" y2="62" stroke="#111111" stroke-width="1.2"/>
<text x="250" y="42" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="250" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ToolKit</text>
<rect x="36" y="116" width="124" height="42" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="98" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">VisualStudio</text>
<rect x="188" y="116" width="124" height="42" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="250" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">WebSphereStudio</text>
<rect x="326" y="116" width="124" height="42" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="388" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">JDeveloper</text>
<line x1="98" y1="116" x2="98" y2="98" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="250" y1="116" x2="250" y2="98" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="388" y1="116" x2="388" y2="98" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="98" y1="98" x2="388" y2="98" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="250" y1="98" x2="250" y2="84" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af3-impl)"/>
<rect x="190" y="204" width="120" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="190" y1="240" x2="310" y2="240" stroke="#111111" stroke-width="1.2"/>
<text x="250" y="220" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="250" y="234" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">DB</text>
<rect x="36" y="294" width="124" height="42" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="98" y="320" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">SQLServer</text>
<rect x="188" y="294" width="124" height="42" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="250" y="320" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">DB2</text>
<rect x="326" y="294" width="124" height="42" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<text x="388" y="320" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">OracleDB</text>
<line x1="98" y1="294" x2="98" y2="276" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="250" y1="294" x2="250" y2="276" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="388" y1="294" x2="388" y2="276" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="98" y1="276" x2="388" y2="276" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="250" y1="276" x2="250" y2="262" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af3-impl)"/>
<rect x="599" y="26" width="200" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="599" y1="60" x2="799" y2="60" stroke="#111111" stroke-width="1.2"/>
<line x1="599" y1="72" x2="799" y2="72" stroke="#111111" stroke-width="1.2"/>
<text x="699" y="41" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="699" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Enterprise</text>
<text x="611" y="90" font-size="11.5" fill="#111111">+createToolKit() : ToolKit</text>
<text x="611" y="107" font-size="11.5" fill="#111111">+createDB() : DB</text>
<rect x="502" y="182" width="122" height="78" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="502" y1="208" x2="624" y2="208" stroke="#111111" stroke-width="1.2"/>
<line x1="502" y1="218" x2="624" y2="218" stroke="#111111" stroke-width="1.2"/>
<text x="563" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Microsoft</text>
<text x="510" y="236" font-size="10.5" fill="#111111">+createToolKit()</text>
<text x="510" y="252" font-size="10.5" fill="#111111">+createDB()</text>
<rect x="638" y="182" width="122" height="78" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="638" y1="208" x2="760" y2="208" stroke="#111111" stroke-width="1.2"/>
<line x1="638" y1="218" x2="760" y2="218" stroke="#111111" stroke-width="1.2"/>
<text x="699" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Oracle</text>
<text x="646" y="236" font-size="10.5" fill="#111111">+createToolKit()</text>
<text x="646" y="252" font-size="10.5" fill="#111111">+createDB()</text>
<rect x="774" y="182" width="122" height="78" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="774" y1="208" x2="896" y2="208" stroke="#111111" stroke-width="1.2"/>
<line x1="774" y1="218" x2="896" y2="218" stroke="#111111" stroke-width="1.2"/>
<text x="835" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">IBM</text>
<text x="782" y="236" font-size="10.5" fill="#111111">+createToolKit()</text>
<text x="782" y="252" font-size="10.5" fill="#111111">+createDB()</text>
<line x1="563" y1="182" x2="563" y2="150" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="699" y1="182" x2="699" y2="150" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="835" y1="182" x2="835" y2="150" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="563" y1="150" x2="835" y2="150" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="699" y1="150" x2="699" y2="118" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af3-impl)"/>
<polyline points="502,198 484,198 484,10 16,10 16,137 34,137" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af3-dep)"/>
<polyline points="16,137 16,315 34,315" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af3-dep)"/>
<polyline points="699,260 699,364 466,364 466,137 452,137" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af3-dep)"/>
<polyline points="466,315 452,315" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af3-dep)"/>
<polyline points="835,260 835,394 250,394 250,338" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af3-dep)"/>
<polyline points="250,394 172,394 172,137 186,137" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af3-dep)"/>
<text x="453" y="417" text-anchor="middle" class="ep-sub">Microsoft→VisualStudio+SQLServer；Oracle(新增)→JDeveloper+OracleDB；IBM→WebSphereStudio+DB2</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. JDeveloper.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class JDeveloper implements ToolKit {

    public String getInfo() {
        return "Oracle JDeveloper";
    }

    public String toString() {
        return "JDeveloper";
    }
}</code></pre>

<p class="ep-file">2. OracleDB.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class OracleDB implements DB {

    public String getInfo() {
        return "Oracle Database";
    }

    public String toString() {
        return "OracleDB";
    }
}</code></pre>

<p class="ep-file">3. Oracle.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class Oracle implements Enterprise {

    public ToolKit createToolKit() {
        return new JDeveloper();
    }

    public DB createDB() {
        return new OracleDB();
    }
}</code></pre>

<p class="ep-file">4. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.abstractFactory;

public class Client {

    public static void main(String[] args) {
        Enterprise[] factories = new Enterprise[] {
            new Microsoft(),
            new IBM(),
            new Oracle()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            ToolKit toolKit = factories[i].createToolKit();
            DB db = factories[i].createDB();
            System.out.println("产品族 " + (i + 1) + ": " + toolKit.getInfo() + " + " + db.getInfo());
        }
    }
}</code></pre>

<p class="ep-foot">注：本变体直接复用例题 1 的 <code>ToolKit.java</code>、<code>DB.java</code>、<code>VisualStudio.java</code>、<code>WebSphereStudio.java</code>、<code>SQLServer.java</code>、<code>DB2.java</code>、<code>Enterprise.java</code>、<code>Microsoft.java</code>、<code>IBM.java</code>，原有代码无需修改。</p>
</div>

### 解析

#### 3 工厂变体预期控制台输出

```text
产品族 1: Microsoft VisualStudio + Microsoft SQLServer
产品族 2: IBM WebSphereStudio + IBM DB2
产品族 3: Oracle JDeveloper + Oracle Database
```

:::tip 考点对比：工厂方法 vs 抽象工厂（P199）
- **工厂方法**针对**一个产品等级结构**，一个具体工厂只创建一个产品。
- **抽象工厂**面对**多个产品等级结构（产品族）**，一个具体工厂负责创建一整套配套产品。
- 抽象工厂**横向增加产品族容易**（如本例新增 `Oracle` 产品族，完全符合 OCP），但**纵向增加新产品等级难**（如再增第 3 类产品 `Server`，需修改抽象工厂 `Enterprise` 及所有具体工厂实现类）。
:::
