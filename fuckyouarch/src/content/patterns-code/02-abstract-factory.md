---
title: 02 · 抽象工厂模式（Abstract Factory）
desc: 头号压轴必考：原书图 8-12 IT 企业产品族 + 3 工厂变体 + 20 道分级强化题（15 道标准版 + 5 道变体实战，零注释、省略 package、全含 Client）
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

<pre class="ep-code"><code>public interface ToolKit {
    String getInfo();
}</code></pre>

<p class="ep-file">2. DB.java</p>

<pre class="ep-code"><code>public interface DB {
    String getInfo();
}</code></pre>

<p class="ep-file">3. VisualStudio.java</p>

<pre class="ep-code"><code>public class VisualStudio implements ToolKit {

    public String getInfo() {
        return "Microsoft VisualStudio";
    }

    public String toString() {
        return "VisualStudio";
    }
}</code></pre>

<p class="ep-file">4. WebSphereStudio.java</p>

<pre class="ep-code"><code>public class WebSphereStudio implements ToolKit {

    public String getInfo() {
        return "IBM WebSphereStudio";
    }

    public String toString() {
        return "WebSphereStudio";
    }
}</code></pre>

<p class="ep-file">5. SQLServer.java</p>

<pre class="ep-code"><code>public class SQLServer implements DB {

    public String getInfo() {
        return "Microsoft SQLServer";
    }

    public String toString() {
        return "SQLServer";
    }
}</code></pre>

<p class="ep-file">6. DB2.java</p>

<pre class="ep-code"><code>public class DB2 implements DB {

    public String getInfo() {
        return "IBM DB2";
    }

    public String toString() {
        return "DB2";
    }
}</code></pre>

<p class="ep-file">7. Enterprise.java</p>

<pre class="ep-code"><code>public interface Enterprise {
    ToolKit createToolKit();
    DB createDB();
}</code></pre>

<p class="ep-file">8. Microsoft.java</p>

<pre class="ep-code"><code>public class Microsoft implements Enterprise {

    public ToolKit createToolKit() {
        return new VisualStudio();
    }

    public DB createDB() {
        return new SQLServer();
    }
}</code></pre>

<p class="ep-file">9. IBM.java</p>

<pre class="ep-code"><code>public class IBM implements Enterprise {

    public ToolKit createToolKit() {
        return new WebSphereStudio();
    }

    public DB createDB() {
        return new DB2();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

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

<pre class="ep-code"><code>public class JDeveloper implements ToolKit {

    public String getInfo() {
        return "Oracle JDeveloper";
    }

    public String toString() {
        return "JDeveloper";
    }
}</code></pre>

<p class="ep-file">2. OracleDB.java</p>

<pre class="ep-code"><code>public class OracleDB implements DB {

    public String getInfo() {
        return "Oracle Database";
    }

    public String toString() {
        return "OracleDB";
    }
}</code></pre>

<p class="ep-file">3. Oracle.java</p>

<pre class="ep-code"><code>public class Oracle implements Enterprise {

    public ToolKit createToolKit() {
        return new JDeveloper();
    }

    public DB createDB() {
        return new OracleDB();
    }
}</code></pre>

<p class="ep-file">4. Client.java</p>

<pre class="ep-code"><code>public class Client {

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

---

## 标准版强化题库（例题 3–17，共 15 题 · 考试主考难度）

> **难度定位**：与教材图 8-12（**Microsoft / IBM**）完全同级（**2 工厂 × 2 产品等级 · 接口版 · 简洁 `Client`**）。严格遵守录音提醒——**每题均自主写齐所有接口、具体产品、抽象工厂、具体工厂及 `Client.java` 客户端类**。

---

### 例题 3：电器产品族（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 3 · 标准版</span>抽象工厂模式 —— 电器产品族</div>
<p><strong>【题目】</strong>某电器商城提供海尔（<code>HaierFactory</code>）与 TCL（<code>TCLFactory</code>）两个品牌，每个品牌均成套生产电视机（<code>TV</code>）与空调（<code>AirConditioner</code>）。请使用<strong>抽象工厂模式</strong>设计并画出 UML 类图，给出包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ApplianceFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp3-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp3-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">TV</text>
<text x="72" y="72" font-size="10" fill="#111111">+play()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">HaierTV</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">TCLTV</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp3-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">AirConditioner</text>
<text x="72" y="214" font-size="10" fill="#111111">+cool()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">HaierAC</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">TCLAC</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp3-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ApplianceFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createTV() : TV</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createAirConditioner() : AirConditioner</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">HaierFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createTV()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createAirConditioner()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">TCLFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createTV()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createAirConditioner()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp3-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp3-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. TV.java</p>

<pre class="ep-code"><code>public interface TV {
    void play();
}</code></pre>

<p class="ep-file">2. AirConditioner.java</p>

<pre class="ep-code"><code>public interface AirConditioner {
    void cool();
}</code></pre>

<p class="ep-file">3. HaierTV.java</p>

<pre class="ep-code"><code>public class HaierTV implements TV {

    public void play() {
        System.out.println("HaierTV: play");
    }
}</code></pre>

<p class="ep-file">4. HaierAC.java</p>

<pre class="ep-code"><code>public class HaierAC implements AirConditioner {

    public void cool() {
        System.out.println("HaierAC: cool");
    }
}</code></pre>

<p class="ep-file">5. TCLTV.java</p>

<pre class="ep-code"><code>public class TCLTV implements TV {

    public void play() {
        System.out.println("TCLTV: play");
    }
}</code></pre>

<p class="ep-file">6. TCLAC.java</p>

<pre class="ep-code"><code>public class TCLAC implements AirConditioner {

    public void cool() {
        System.out.println("TCLAC: cool");
    }
}</code></pre>

<p class="ep-file">7. ApplianceFactory.java</p>

<pre class="ep-code"><code>public interface ApplianceFactory {
    TV createTV();
    AirConditioner createAirConditioner();
}</code></pre>

<p class="ep-file">8. HaierFactory.java</p>

<pre class="ep-code"><code>public class HaierFactory implements ApplianceFactory {

    public TV createTV() {
        return new HaierTV();
    }

    public AirConditioner createAirConditioner() {
        return new HaierAC();
    }
}</code></pre>

<p class="ep-file">9. TCLFactory.java</p>

<pre class="ep-code"><code>public class TCLFactory implements ApplianceFactory {

    public TV createTV() {
        return new TCLTV();
    }

    public AirConditioner createAirConditioner() {
        return new TCLAC();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        ApplianceFactory factory = new HaierFactory();
        TV a1 = factory.createTV();
        AirConditioner b1 = factory.createAirConditioner();
        a1.play();
        b1.cool();

        factory = new TCLFactory();
        TV a2 = factory.createTV();
        AirConditioner b2 = factory.createAirConditioner();
        a2.play();
        b2.cool();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：与教材图 8-12（<code>Microsoft/IBM</code>）完全同级的 2×2 标准题，记住考试题干<strong>不给客户端代码</strong>，必须自己写齐 <code>Client.java</code>。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
HaierTV: play
HaierAC: cool
TCLTV: play
TCLAC: cool
```

---

### 例题 4：跨平台 UI 组件（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 4 · 标准版</span>抽象工厂模式 —— 跨平台 UI 组件</div>
<p><strong>【题目】</strong>某跨平台桌面框架需要为 Windows 与 Mac 两套系统生成成套的按钮（<code>Button</code>）和文本框（<code>TextField</code>）。请使用<strong>抽象工厂模式</strong>画出 UML 类图并编写包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GUIFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp4-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp4-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Button</text>
<text x="72" y="72" font-size="10" fill="#111111">+render()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">WindowsButton</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">MacButton</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp4-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">TextField</text>
<text x="72" y="214" font-size="10" fill="#111111">+display()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">WindowsTextField</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">MacTextField</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp4-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">GUIFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createButton() : Button</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createTextField() : TextField</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">WindowsFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createButton()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createTextField()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">MacFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createButton()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createTextField()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp4-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp4-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Button.java</p>

<pre class="ep-code"><code>public interface Button {
    void render();
}</code></pre>

<p class="ep-file">2. TextField.java</p>

<pre class="ep-code"><code>public interface TextField {
    void display();
}</code></pre>

<p class="ep-file">3. WindowsButton.java</p>

<pre class="ep-code"><code>public class WindowsButton implements Button {

    public void render() {
        System.out.println("WindowsButton: render");
    }
}</code></pre>

<p class="ep-file">4. WindowsTextField.java</p>

<pre class="ep-code"><code>public class WindowsTextField implements TextField {

    public void display() {
        System.out.println("WindowsTextField: display");
    }
}</code></pre>

<p class="ep-file">5. MacButton.java</p>

<pre class="ep-code"><code>public class MacButton implements Button {

    public void render() {
        System.out.println("MacButton: render");
    }
}</code></pre>

<p class="ep-file">6. MacTextField.java</p>

<pre class="ep-code"><code>public class MacTextField implements TextField {

    public void display() {
        System.out.println("MacTextField: display");
    }
}</code></pre>

<p class="ep-file">7. GUIFactory.java</p>

<pre class="ep-code"><code>public interface GUIFactory {
    Button createButton();
    TextField createTextField();
}</code></pre>

<p class="ep-file">8. WindowsFactory.java</p>

<pre class="ep-code"><code>public class WindowsFactory implements GUIFactory {

    public Button createButton() {
        return new WindowsButton();
    }

    public TextField createTextField() {
        return new WindowsTextField();
    }
}</code></pre>

<p class="ep-file">9. MacFactory.java</p>

<pre class="ep-code"><code>public class MacFactory implements GUIFactory {

    public Button createButton() {
        return new MacButton();
    }

    public TextField createTextField() {
        return new MacTextField();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        GUIFactory factory = new WindowsFactory();
        Button a1 = factory.createButton();
        TextField b1 = factory.createTextField();
        a1.render();
        b1.display();

        factory = new MacFactory();
        Button a2 = factory.createButton();
        TextField b2 = factory.createTextField();
        a2.render();
        b2.display();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：GoF 最经典抽象工厂母题，2 抽象产品 + 4 具体产品 + 1 抽象工厂 + 2 具体工厂 + 1 <code>Client</code>。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
WindowsButton: render
WindowsTextField: display
MacButton: render
MacTextField: display
```

---

### 例题 5：电脑核心配件套装（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 5 · 标准版</span>抽象工厂模式 —— 电脑核心配件套装</div>
<p><strong>【题目】</strong>某装机平台支持 Intel 与 AMD 两大平台套餐，每个平台均配套生产处理器（<code>CPU</code>）与内存条（<code>RAM</code>）。请使用<strong>抽象工厂模式</strong>设计并编写包含 <code>Client</code> 的完整 Java 程序。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PCFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp5-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp5-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">CPU</text>
<text x="72" y="72" font-size="10" fill="#111111">+calculate()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">IntelCPU</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AMDCPU</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp5-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">RAM</text>
<text x="72" y="214" font-size="10" fill="#111111">+load()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">IntelRAM</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AMDRAM</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp5-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">PCFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createCPU() : CPU</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createRAM() : RAM</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">IntelFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createCPU()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createRAM()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">AMDFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createCPU()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createRAM()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp5-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp5-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. CPU.java</p>

<pre class="ep-code"><code>public interface CPU {
    void calculate();
}</code></pre>

<p class="ep-file">2. RAM.java</p>

<pre class="ep-code"><code>public interface RAM {
    void load();
}</code></pre>

<p class="ep-file">3. IntelCPU.java</p>

<pre class="ep-code"><code>public class IntelCPU implements CPU {

    public void calculate() {
        System.out.println("IntelCPU: calculate");
    }
}</code></pre>

<p class="ep-file">4. IntelRAM.java</p>

<pre class="ep-code"><code>public class IntelRAM implements RAM {

    public void load() {
        System.out.println("IntelRAM: load");
    }
}</code></pre>

<p class="ep-file">5. AMDCPU.java</p>

<pre class="ep-code"><code>public class AMDCPU implements CPU {

    public void calculate() {
        System.out.println("AMDCPU: calculate");
    }
}</code></pre>

<p class="ep-file">6. AMDRAM.java</p>

<pre class="ep-code"><code>public class AMDRAM implements RAM {

    public void load() {
        System.out.println("AMDRAM: load");
    }
}</code></pre>

<p class="ep-file">7. PCFactory.java</p>

<pre class="ep-code"><code>public interface PCFactory {
    CPU createCPU();
    RAM createRAM();
}</code></pre>

<p class="ep-file">8. IntelFactory.java</p>

<pre class="ep-code"><code>public class IntelFactory implements PCFactory {

    public CPU createCPU() {
        return new IntelCPU();
    }

    public RAM createRAM() {
        return new IntelRAM();
    }
}</code></pre>

<p class="ep-file">9. AMDFactory.java</p>

<pre class="ep-code"><code>public class AMDFactory implements PCFactory {

    public CPU createCPU() {
        return new AMDCPU();
    }

    public RAM createRAM() {
        return new AMDRAM();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        PCFactory factory = new IntelFactory();
        CPU a1 = factory.createCPU();
        RAM b1 = factory.createRAM();
        a1.calculate();
        b1.load();

        factory = new AMDFactory();
        CPU a2 = factory.createCPU();
        RAM b2 = factory.createRAM();
        a2.calculate();
        b2.load();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：同一工厂返回同一平台配件，确保硬件产品族的兼容性约束。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
IntelCPU: calculate
IntelRAM: load
AMDCPU: calculate
AMDRAM: load
```

---

### 例题 6：数据库访问组件族（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 6 · 标准版</span>抽象工厂模式 —— 数据库访问组件族</div>
<p><strong>【题目】</strong>某持久层框架需要为 MySQL 与 Oracle 两种数据库成套提供连接对象（<code>Connection</code>）与语句对象（<code>Statement</code>）。请使用<strong>抽象工厂模式</strong>设计并编写包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DBFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp6-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp6-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Connection</text>
<text x="72" y="72" font-size="10" fill="#111111">+connect()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">MySQLConnection</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">OracleConnection</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp6-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Statement</text>
<text x="72" y="214" font-size="10" fill="#111111">+execute()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">MySQLStatement</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">OracleStatement</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp6-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">DBFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createConnection() : Connection</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createStatement() : Statement</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">MySQLFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createConnection()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createStatement()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">OracleFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createConnection()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createStatement()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp6-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp6-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Connection.java</p>

<pre class="ep-code"><code>public interface Connection {
    void connect();
}</code></pre>

<p class="ep-file">2. Statement.java</p>

<pre class="ep-code"><code>public interface Statement {
    void execute();
}</code></pre>

<p class="ep-file">3. MySQLConnection.java</p>

<pre class="ep-code"><code>public class MySQLConnection implements Connection {

    public void connect() {
        System.out.println("MySQLConnection: connect");
    }
}</code></pre>

<p class="ep-file">4. MySQLStatement.java</p>

<pre class="ep-code"><code>public class MySQLStatement implements Statement {

    public void execute() {
        System.out.println("MySQLStatement: execute");
    }
}</code></pre>

<p class="ep-file">5. OracleConnection.java</p>

<pre class="ep-code"><code>public class OracleConnection implements Connection {

    public void connect() {
        System.out.println("OracleConnection: connect");
    }
}</code></pre>

<p class="ep-file">6. OracleStatement.java</p>

<pre class="ep-code"><code>public class OracleStatement implements Statement {

    public void execute() {
        System.out.println("OracleStatement: execute");
    }
}</code></pre>

<p class="ep-file">7. DBFactory.java</p>

<pre class="ep-code"><code>public interface DBFactory {
    Connection createConnection();
    Statement createStatement();
}</code></pre>

<p class="ep-file">8. MySQLFactory.java</p>

<pre class="ep-code"><code>public class MySQLFactory implements DBFactory {

    public Connection createConnection() {
        return new MySQLConnection();
    }

    public Statement createStatement() {
        return new MySQLStatement();
    }
}</code></pre>

<p class="ep-file">9. OracleFactory.java</p>

<pre class="ep-code"><code>public class OracleFactory implements DBFactory {

    public Connection createConnection() {
        return new OracleConnection();
    }

    public Statement createStatement() {
        return new OracleStatement();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        DBFactory factory = new MySQLFactory();
        Connection a1 = factory.createConnection();
        Statement b1 = factory.createStatement();
        a1.connect();
        b1.execute();

        factory = new OracleFactory();
        Connection a2 = factory.createConnection();
        Statement b2 = factory.createStatement();
        a2.connect();
        b2.execute();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：手写时不导入 <code>java.sql.*</code>，可直接使用 <code>Connection</code> 与 <code>Statement</code> 类名且无冲突。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
MySQLConnection: connect
MySQLStatement: execute
OracleConnection: connect
OracleStatement: execute
```

---

### 例题 7：家具风格套装（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 7 · 标准版</span>抽象工厂模式 —— 家具风格套装</div>
<p><strong>【题目】</strong>某家具电商按风格提供现代（<code>ModernFactory</code>）和维多利亚（<code>VictorianFactory</code>）两个系列，每个系列包含椅子（<code>Chair</code>）和沙发（<code>Sofa</code>）。请使用<strong>抽象工厂模式</strong>设计并编写包含 <code>Client</code> 的完整 Java 程序。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FurnitureFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp7-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp7-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Chair</text>
<text x="72" y="72" font-size="10" fill="#111111">+sitOn()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ModernChair</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">VictorianChair</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp7-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Sofa</text>
<text x="72" y="214" font-size="10" fill="#111111">+lieOn()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ModernSofa</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">VictorianSofa</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp7-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">FurnitureFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createChair() : Chair</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createSofa() : Sofa</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">ModernFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createChair()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createSofa()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">VictorianFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createChair()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createSofa()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp7-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp7-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Chair.java</p>

<pre class="ep-code"><code>public interface Chair {
    void sitOn();
}</code></pre>

<p class="ep-file">2. Sofa.java</p>

<pre class="ep-code"><code>public interface Sofa {
    void lieOn();
}</code></pre>

<p class="ep-file">3. ModernChair.java</p>

<pre class="ep-code"><code>public class ModernChair implements Chair {

    public void sitOn() {
        System.out.println("ModernChair: sitOn");
    }
}</code></pre>

<p class="ep-file">4. ModernSofa.java</p>

<pre class="ep-code"><code>public class ModernSofa implements Sofa {

    public void lieOn() {
        System.out.println("ModernSofa: lieOn");
    }
}</code></pre>

<p class="ep-file">5. VictorianChair.java</p>

<pre class="ep-code"><code>public class VictorianChair implements Chair {

    public void sitOn() {
        System.out.println("VictorianChair: sitOn");
    }
}</code></pre>

<p class="ep-file">6. VictorianSofa.java</p>

<pre class="ep-code"><code>public class VictorianSofa implements Sofa {

    public void lieOn() {
        System.out.println("VictorianSofa: lieOn");
    }
}</code></pre>

<p class="ep-file">7. FurnitureFactory.java</p>

<pre class="ep-code"><code>public interface FurnitureFactory {
    Chair createChair();
    Sofa createSofa();
}</code></pre>

<p class="ep-file">8. ModernFactory.java</p>

<pre class="ep-code"><code>public class ModernFactory implements FurnitureFactory {

    public Chair createChair() {
        return new ModernChair();
    }

    public Sofa createSofa() {
        return new ModernSofa();
    }
}</code></pre>

<p class="ep-file">9. VictorianFactory.java</p>

<pre class="ep-code"><code>public class VictorianFactory implements FurnitureFactory {

    public Chair createChair() {
        return new VictorianChair();
    }

    public Sofa createSofa() {
        return new VictorianSofa();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        FurnitureFactory factory = new ModernFactory();
        Chair a1 = factory.createChair();
        Sofa b1 = factory.createSofa();
        a1.sitOn();
        b1.lieOn();

        factory = new VictorianFactory();
        Chair a2 = factory.createChair();
        Sofa b2 = factory.createSofa();
        a2.sitOn();
        b2.lieOn();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：用「装修风格」记忆产品族概念最直观：切换工厂即整体换风格。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
ModernChair: sitOn
ModernSofa: lieOn
VictorianChair: sitOn
VictorianSofa: lieOn
```

---

### 例题 8：智能手机硬件族（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 8 · 标准版</span>抽象工厂模式 —— 智能手机硬件族</div>
<p><strong>【题目】</strong>某手机代工厂为苹果（<code>AppleFactory</code>）与华为（<code>HuaweiFactory</code>）成套生产屏幕（<code>Screen</code>）和电池（<code>Battery</code>）。请使用<strong>抽象工厂模式</strong>画出 UML 类图并给出包含 <code>Client</code> 的完整 Java 代码。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PhoneFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp8-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp8-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Screen</text>
<text x="72" y="72" font-size="10" fill="#111111">+show()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AppleScreen</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">HuaweiScreen</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp8-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Battery</text>
<text x="72" y="214" font-size="10" fill="#111111">+supply()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AppleBattery</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">HuaweiBattery</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp8-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">PhoneFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createScreen() : Screen</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createBattery() : Battery</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">AppleFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createScreen()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createBattery()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">HuaweiFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createScreen()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createBattery()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp8-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp8-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Screen.java</p>

<pre class="ep-code"><code>public interface Screen {
    void show();
}</code></pre>

<p class="ep-file">2. Battery.java</p>

<pre class="ep-code"><code>public interface Battery {
    void supply();
}</code></pre>

<p class="ep-file">3. AppleScreen.java</p>

<pre class="ep-code"><code>public class AppleScreen implements Screen {

    public void show() {
        System.out.println("AppleScreen: show");
    }
}</code></pre>

<p class="ep-file">4. AppleBattery.java</p>

<pre class="ep-code"><code>public class AppleBattery implements Battery {

    public void supply() {
        System.out.println("AppleBattery: supply");
    }
}</code></pre>

<p class="ep-file">5. HuaweiScreen.java</p>

<pre class="ep-code"><code>public class HuaweiScreen implements Screen {

    public void show() {
        System.out.println("HuaweiScreen: show");
    }
}</code></pre>

<p class="ep-file">6. HuaweiBattery.java</p>

<pre class="ep-code"><code>public class HuaweiBattery implements Battery {

    public void supply() {
        System.out.println("HuaweiBattery: supply");
    }
}</code></pre>

<p class="ep-file">7. PhoneFactory.java</p>

<pre class="ep-code"><code>public interface PhoneFactory {
    Screen createScreen();
    Battery createBattery();
}</code></pre>

<p class="ep-file">8. AppleFactory.java</p>

<pre class="ep-code"><code>public class AppleFactory implements PhoneFactory {

    public Screen createScreen() {
        return new AppleScreen();
    }

    public Battery createBattery() {
        return new AppleBattery();
    }
}</code></pre>

<p class="ep-file">9. HuaweiFactory.java</p>

<pre class="ep-code"><code>public class HuaweiFactory implements PhoneFactory {

    public Screen createScreen() {
        return new HuaweiScreen();
    }

    public Battery createBattery() {
        return new HuaweiBattery();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        PhoneFactory factory = new AppleFactory();
        Screen a1 = factory.createScreen();
        Battery b1 = factory.createBattery();
        a1.show();
        b1.supply();

        factory = new HuaweiFactory();
        Screen a2 = factory.createScreen();
        Battery b2 = factory.createBattery();
        a2.show();
        b2.supply();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：注意区别：只造整机用工厂方法；成套造「屏幕 + 电池」用抽象工厂。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
AppleScreen: show
AppleBattery: supply
HuaweiScreen: show
HuaweiBattery: supply
```

---

### 例题 9：快餐品牌套餐（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 9 · 标准版</span>抽象工厂模式 —— 快餐品牌套餐</div>
<p><strong>【题目】</strong>某外卖平台对接肯德基（<code>KFCFactory</code>）与麦当劳（<code>McDFactory</code>），每家成套提供汉堡（<code>Burger</code>）和饮料（<code>Drink</code>）。请使用<strong>抽象工厂模式</strong>设计并实现包含 <code>Client</code> 的完整 Java 程序。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MealFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp9-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp9-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Burger</text>
<text x="72" y="72" font-size="10" fill="#111111">+serve()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">KFCBurger</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">McDBurger</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp9-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Drink</text>
<text x="72" y="214" font-size="10" fill="#111111">+pour()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">KFCDrink</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">McDDrink</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp9-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">MealFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createBurger() : Burger</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createDrink() : Drink</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">KFCFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createBurger()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createDrink()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">McDFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createBurger()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createDrink()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp9-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp9-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Burger.java</p>

<pre class="ep-code"><code>public interface Burger {
    void serve();
}</code></pre>

<p class="ep-file">2. Drink.java</p>

<pre class="ep-code"><code>public interface Drink {
    void pour();
}</code></pre>

<p class="ep-file">3. KFCBurger.java</p>

<pre class="ep-code"><code>public class KFCBurger implements Burger {

    public void serve() {
        System.out.println("KFCBurger: serve");
    }
}</code></pre>

<p class="ep-file">4. KFCDrink.java</p>

<pre class="ep-code"><code>public class KFCDrink implements Drink {

    public void pour() {
        System.out.println("KFCDrink: pour");
    }
}</code></pre>

<p class="ep-file">5. McDBurger.java</p>

<pre class="ep-code"><code>public class McDBurger implements Burger {

    public void serve() {
        System.out.println("McDBurger: serve");
    }
}</code></pre>

<p class="ep-file">6. McDDrink.java</p>

<pre class="ep-code"><code>public class McDDrink implements Drink {

    public void pour() {
        System.out.println("McDDrink: pour");
    }
}</code></pre>

<p class="ep-file">7. MealFactory.java</p>

<pre class="ep-code"><code>public interface MealFactory {
    Burger createBurger();
    Drink createDrink();
}</code></pre>

<p class="ep-file">8. KFCFactory.java</p>

<pre class="ep-code"><code>public class KFCFactory implements MealFactory {

    public Burger createBurger() {
        return new KFCBurger();
    }

    public Drink createDrink() {
        return new KFCDrink();
    }
}</code></pre>

<p class="ep-file">9. McDFactory.java</p>

<pre class="ep-code"><code>public class McDFactory implements MealFactory {

    public Burger createBurger() {
        return new McDBurger();
    }

    public Drink createDrink() {
        return new McDDrink();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        MealFactory factory = new KFCFactory();
        Burger a1 = factory.createBurger();
        Drink b1 = factory.createDrink();
        a1.serve();
        b1.pour();

        factory = new McDFactory();
        Burger a2 = factory.createBurger();
        Drink b2 = factory.createDrink();
        a2.serve();
        b2.pour();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：套餐组合题是期末考试最爱考的 2×2 生活化背景。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
KFCBurger: serve
KFCDrink: pour
McDBurger: serve
McDDrink: pour
```

---

### 例题 10：汽车核心部件套装（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 10 · 标准版</span>抽象工厂模式 —— 汽车核心部件套装</div>
<p><strong>【题目】</strong>某汽车总装线需要为奔驰（<code>BenzAutoFactory</code>）和丰田（<code>ToyotaAutoFactory</code>）成套提供发动机（<code>Engine</code>）与轮胎（<code>Tire</code>）。请使用<strong>抽象工厂模式</strong>设计并编写包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AutoFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp10-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp10-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Engine</text>
<text x="72" y="72" font-size="10" fill="#111111">+start()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">BenzEngine</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ToyotaEngine</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp10-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Tire</text>
<text x="72" y="214" font-size="10" fill="#111111">+roll()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">BenzTire</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ToyotaTire</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp10-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">AutoFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createEngine() : Engine</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createTire() : Tire</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">BenzAutoFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createEngine()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createTire()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">ToyotaAutoFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createEngine()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createTire()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp10-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp10-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Engine.java</p>

<pre class="ep-code"><code>public interface Engine {
    void start();
}</code></pre>

<p class="ep-file">2. Tire.java</p>

<pre class="ep-code"><code>public interface Tire {
    void roll();
}</code></pre>

<p class="ep-file">3. BenzEngine.java</p>

<pre class="ep-code"><code>public class BenzEngine implements Engine {

    public void start() {
        System.out.println("BenzEngine: start");
    }
}</code></pre>

<p class="ep-file">4. BenzTire.java</p>

<pre class="ep-code"><code>public class BenzTire implements Tire {

    public void roll() {
        System.out.println("BenzTire: roll");
    }
}</code></pre>

<p class="ep-file">5. ToyotaEngine.java</p>

<pre class="ep-code"><code>public class ToyotaEngine implements Engine {

    public void start() {
        System.out.println("ToyotaEngine: start");
    }
}</code></pre>

<p class="ep-file">6. ToyotaTire.java</p>

<pre class="ep-code"><code>public class ToyotaTire implements Tire {

    public void roll() {
        System.out.println("ToyotaTire: roll");
    }
}</code></pre>

<p class="ep-file">7. AutoFactory.java</p>

<pre class="ep-code"><code>public interface AutoFactory {
    Engine createEngine();
    Tire createTire();
}</code></pre>

<p class="ep-file">8. BenzAutoFactory.java</p>

<pre class="ep-code"><code>public class BenzAutoFactory implements AutoFactory {

    public Engine createEngine() {
        return new BenzEngine();
    }

    public Tire createTire() {
        return new BenzTire();
    }
}</code></pre>

<p class="ep-file">9. ToyotaAutoFactory.java</p>

<pre class="ep-code"><code>public class ToyotaAutoFactory implements AutoFactory {

    public Engine createEngine() {
        return new ToyotaEngine();
    }

    public Tire createTire() {
        return new ToyotaTire();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        AutoFactory factory = new BenzAutoFactory();
        Engine a1 = factory.createEngine();
        Tire b1 = factory.createTire();
        a1.start();
        b1.roll();

        factory = new ToyotaAutoFactory();
        Engine a2 = factory.createEngine();
        Tire b2 = factory.createTire();
        a2.start();
        b2.roll();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<code>Ford/Benz</code> 整车题的升级版：同时生产发动机和轮胎两个产品等级。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
BenzEngine: start
BenzTire: roll
ToyotaEngine: start
ToyotaTire: roll
```

---

### 例题 11：RPG 游戏装备族（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 11 · 标准版</span>抽象工厂模式 —— RPG 游戏装备族</div>
<p><strong>【题目】</strong>某游戏装备系统为骑士（<code>KnightFactory</code>）与法师（<code>WizardFactory</code>）两个职业成套生成武器（<code>Weapon</code>）与护甲（<code>Armor</code>）。请使用<strong>抽象工厂模式</strong>画出 UML 类图并给出包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EquipFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp11-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp11-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Weapon</text>
<text x="72" y="72" font-size="10" fill="#111111">+attack()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">Sword</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">Staff</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp11-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Armor</text>
<text x="72" y="214" font-size="10" fill="#111111">+defend()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">PlateArmor</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">RobeArmor</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp11-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">EquipFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createWeapon() : Weapon</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createArmor() : Armor</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">KnightFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createWeapon()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createArmor()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">WizardFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createWeapon()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createArmor()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp11-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp11-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Weapon.java</p>

<pre class="ep-code"><code>public interface Weapon {
    void attack();
}</code></pre>

<p class="ep-file">2. Armor.java</p>

<pre class="ep-code"><code>public interface Armor {
    void defend();
}</code></pre>

<p class="ep-file">3. Sword.java</p>

<pre class="ep-code"><code>public class Sword implements Weapon {

    public void attack() {
        System.out.println("Sword: attack");
    }
}</code></pre>

<p class="ep-file">4. PlateArmor.java</p>

<pre class="ep-code"><code>public class PlateArmor implements Armor {

    public void defend() {
        System.out.println("PlateArmor: defend");
    }
}</code></pre>

<p class="ep-file">5. Staff.java</p>

<pre class="ep-code"><code>public class Staff implements Weapon {

    public void attack() {
        System.out.println("Staff: attack");
    }
}</code></pre>

<p class="ep-file">6. RobeArmor.java</p>

<pre class="ep-code"><code>public class RobeArmor implements Armor {

    public void defend() {
        System.out.println("RobeArmor: defend");
    }
}</code></pre>

<p class="ep-file">7. EquipFactory.java</p>

<pre class="ep-code"><code>public interface EquipFactory {
    Weapon createWeapon();
    Armor createArmor();
}</code></pre>

<p class="ep-file">8. KnightFactory.java</p>

<pre class="ep-code"><code>public class KnightFactory implements EquipFactory {

    public Weapon createWeapon() {
        return new Sword();
    }

    public Armor createArmor() {
        return new PlateArmor();
    }
}</code></pre>

<p class="ep-file">9. WizardFactory.java</p>

<pre class="ep-code"><code>public class WizardFactory implements EquipFactory {

    public Weapon createWeapon() {
        return new Staff();
    }

    public Armor createArmor() {
        return new RobeArmor();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        EquipFactory factory = new KnightFactory();
        Weapon a1 = factory.createWeapon();
        Armor b1 = factory.createArmor();
        a1.attack();
        b1.defend();

        factory = new WizardFactory();
        Weapon a2 = factory.createWeapon();
        Armor b2 = factory.createArmor();
        a2.attack();
        b2.defend();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：即使产品类名不带职业前缀（<code>Sword</code>/<code>Staff</code>），只要工厂内部严格配对即符合抽象工厂。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
Sword: attack
PlateArmor: defend
Staff: attack
RobeArmor: defend
```

---

### 例题 12：界面皮肤主题套装（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 12 · 标准版</span>抽象工厂模式 —— 界面皮肤主题套装</div>
<p><strong>【题目】</strong>某编辑器支持浅色（<code>LightSkinFactory</code>）与深色（<code>DarkSkinFactory</code>）两套皮肤，每套包含窗口（<code>Window</code>）与滚动条（<code>ScrollBar</code>）。请使用<strong>抽象工厂模式</strong>设计并编写包含 <code>Client</code> 的完整 Java 程序。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SkinFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp12-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp12-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Window</text>
<text x="72" y="72" font-size="10" fill="#111111">+display()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">LightWindow</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">DarkWindow</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp12-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">ScrollBar</text>
<text x="72" y="214" font-size="10" fill="#111111">+scroll()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">LightScrollBar</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">DarkScrollBar</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp12-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">SkinFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createWindow() : Window</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createScrollBar() : ScrollBar</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">LightSkinFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createWindow()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createScrollBar()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">DarkSkinFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createWindow()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createScrollBar()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp12-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp12-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Window.java</p>

<pre class="ep-code"><code>public interface Window {
    void display();
}</code></pre>

<p class="ep-file">2. ScrollBar.java</p>

<pre class="ep-code"><code>public interface ScrollBar {
    void scroll();
}</code></pre>

<p class="ep-file">3. LightWindow.java</p>

<pre class="ep-code"><code>public class LightWindow implements Window {

    public void display() {
        System.out.println("LightWindow: display");
    }
}</code></pre>

<p class="ep-file">4. LightScrollBar.java</p>

<pre class="ep-code"><code>public class LightScrollBar implements ScrollBar {

    public void scroll() {
        System.out.println("LightScrollBar: scroll");
    }
}</code></pre>

<p class="ep-file">5. DarkWindow.java</p>

<pre class="ep-code"><code>public class DarkWindow implements Window {

    public void display() {
        System.out.println("DarkWindow: display");
    }
}</code></pre>

<p class="ep-file">6. DarkScrollBar.java</p>

<pre class="ep-code"><code>public class DarkScrollBar implements ScrollBar {

    public void scroll() {
        System.out.println("DarkScrollBar: scroll");
    }
}</code></pre>

<p class="ep-file">7. SkinFactory.java</p>

<pre class="ep-code"><code>public interface SkinFactory {
    Window createWindow();
    ScrollBar createScrollBar();
}</code></pre>

<p class="ep-file">8. LightSkinFactory.java</p>

<pre class="ep-code"><code>public class LightSkinFactory implements SkinFactory {

    public Window createWindow() {
        return new LightWindow();
    }

    public ScrollBar createScrollBar() {
        return new LightScrollBar();
    }
}</code></pre>

<p class="ep-file">9. DarkSkinFactory.java</p>

<pre class="ep-code"><code>public class DarkSkinFactory implements SkinFactory {

    public Window createWindow() {
        return new DarkWindow();
    }

    public ScrollBar createScrollBar() {
        return new DarkScrollBar();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        SkinFactory factory = new LightSkinFactory();
        Window a1 = factory.createWindow();
        ScrollBar b1 = factory.createScrollBar();
        a1.display();
        b1.scroll();

        factory = new DarkSkinFactory();
        Window a2 = factory.createWindow();
        ScrollBar b2 = factory.createScrollBar();
        a2.display();
        b2.scroll();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：换肤时只需替换 <code>SkinFactory</code> 具体对象，客户端代码其余部分完全不动。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
LightWindow: display
LightScrollBar: scroll
DarkWindow: display
DarkScrollBar: scroll
```

---

### 例题 13：彩色几何图形族（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 13 · 标准版</span>抽象工厂模式 —— 彩色几何图形族</div>
<p><strong>【题目】</strong>某绘图库支持红色（<code>RedFactory</code>）与蓝色（<code>BlueFactory</code>）两套色系，每个色系均成套生产圆形（<code>Circle</code>）与矩形（<code>Rectangle</code>）。请使用<strong>抽象工厂模式</strong>完成 UML 图与包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GeometryFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp13-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp13-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Circle</text>
<text x="72" y="72" font-size="10" fill="#111111">+draw()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">RedCircle</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">BlueCircle</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp13-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Rectangle</text>
<text x="72" y="214" font-size="10" fill="#111111">+draw()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">RedRectangle</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">BlueRectangle</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp13-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">GeometryFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createCircle() : Circle</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createRectangle() : Rectangle</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">RedFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createCircle()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createRectangle()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">BlueFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createCircle()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createRectangle()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp13-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp13-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Circle.java</p>

<pre class="ep-code"><code>public interface Circle {
    void draw();
}</code></pre>

<p class="ep-file">2. Rectangle.java</p>

<pre class="ep-code"><code>public interface Rectangle {
    void draw();
}</code></pre>

<p class="ep-file">3. RedCircle.java</p>

<pre class="ep-code"><code>public class RedCircle implements Circle {

    public void draw() {
        System.out.println("RedCircle: draw");
    }
}</code></pre>

<p class="ep-file">4. RedRectangle.java</p>

<pre class="ep-code"><code>public class RedRectangle implements Rectangle {

    public void draw() {
        System.out.println("RedRectangle: draw");
    }
}</code></pre>

<p class="ep-file">5. BlueCircle.java</p>

<pre class="ep-code"><code>public class BlueCircle implements Circle {

    public void draw() {
        System.out.println("BlueCircle: draw");
    }
}</code></pre>

<p class="ep-file">6. BlueRectangle.java</p>

<pre class="ep-code"><code>public class BlueRectangle implements Rectangle {

    public void draw() {
        System.out.println("BlueRectangle: draw");
    }
}</code></pre>

<p class="ep-file">7. GeometryFactory.java</p>

<pre class="ep-code"><code>public interface GeometryFactory {
    Circle createCircle();
    Rectangle createRectangle();
}</code></pre>

<p class="ep-file">8. RedFactory.java</p>

<pre class="ep-code"><code>public class RedFactory implements GeometryFactory {

    public Circle createCircle() {
        return new RedCircle();
    }

    public Rectangle createRectangle() {
        return new RedRectangle();
    }
}</code></pre>

<p class="ep-file">9. BlueFactory.java</p>

<pre class="ep-code"><code>public class BlueFactory implements GeometryFactory {

    public Circle createCircle() {
        return new BlueCircle();
    }

    public Rectangle createRectangle() {
        return new BlueRectangle();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        GeometryFactory factory = new RedFactory();
        Circle a1 = factory.createCircle();
        Rectangle b1 = factory.createRectangle();
        a1.draw();
        b1.draw();

        factory = new BlueFactory();
        Circle a2 = factory.createCircle();
        Rectangle b2 = factory.createRectangle();
        a2.draw();
        b2.draw();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：颜色×形状的 2×2 矩阵，结构对称，非常适合考试时快速画出无漏线类图。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
RedCircle: draw
RedRectangle: draw
BlueCircle: draw
BlueRectangle: draw
```

---

### 例题 14：银行卡产品族（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 14 · 标准版</span>抽象工厂模式 —— 银行卡产品族</div>
<p><strong>【题目】</strong>某金融服务支持工商银行（<code>ICBCFactory</code>）和建设银行（<code>CCBFactory</code>），每家成套发行信用卡（<code>CreditCard</code>）与借记卡（<code>DebitCard</code>）。请使用<strong>抽象工厂模式</strong>实现并包含 <code>Client</code> 类。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BankFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp14-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp14-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">CreditCard</text>
<text x="72" y="72" font-size="10" fill="#111111">+overdraft()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ICBCCredit</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">CCBCredit</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp14-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">DebitCard</text>
<text x="72" y="214" font-size="10" fill="#111111">+withdraw()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ICBCDebit</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">CCBDebit</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp14-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">BankFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createCreditCard() : CreditCard</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createDebitCard() : DebitCard</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">ICBCFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createCreditCard()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createDebitCard()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">CCBFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createCreditCard()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createDebitCard()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp14-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp14-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. CreditCard.java</p>

<pre class="ep-code"><code>public interface CreditCard {
    void overdraft();
}</code></pre>

<p class="ep-file">2. DebitCard.java</p>

<pre class="ep-code"><code>public interface DebitCard {
    void withdraw();
}</code></pre>

<p class="ep-file">3. ICBCCredit.java</p>

<pre class="ep-code"><code>public class ICBCCredit implements CreditCard {

    public void overdraft() {
        System.out.println("ICBCCredit: overdraft");
    }
}</code></pre>

<p class="ep-file">4. ICBCDebit.java</p>

<pre class="ep-code"><code>public class ICBCDebit implements DebitCard {

    public void withdraw() {
        System.out.println("ICBCDebit: withdraw");
    }
}</code></pre>

<p class="ep-file">5. CCBCredit.java</p>

<pre class="ep-code"><code>public class CCBCredit implements CreditCard {

    public void overdraft() {
        System.out.println("CCBCredit: overdraft");
    }
}</code></pre>

<p class="ep-file">6. CCBDebit.java</p>

<pre class="ep-code"><code>public class CCBDebit implements DebitCard {

    public void withdraw() {
        System.out.println("CCBDebit: withdraw");
    }
}</code></pre>

<p class="ep-file">7. BankFactory.java</p>

<pre class="ep-code"><code>public interface BankFactory {
    CreditCard createCreditCard();
    DebitCard createDebitCard();
}</code></pre>

<p class="ep-file">8. ICBCFactory.java</p>

<pre class="ep-code"><code>public class ICBCFactory implements BankFactory {

    public CreditCard createCreditCard() {
        return new ICBCCredit();
    }

    public DebitCard createDebitCard() {
        return new ICBCDebit();
    }
}</code></pre>

<p class="ep-file">9. CCBFactory.java</p>

<pre class="ep-code"><code>public class CCBFactory implements BankFactory {

    public CreditCard createCreditCard() {
        return new CCBCredit();
    }

    public DebitCard createDebitCard() {
        return new CCBDebit();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        BankFactory factory = new ICBCFactory();
        CreditCard a1 = factory.createCreditCard();
        DebitCard b1 = factory.createDebitCard();
        a1.overdraft();
        b1.withdraw();

        factory = new CCBFactory();
        CreditCard a2 = factory.createCreditCard();
        DebitCard b2 = factory.createDebitCard();
        a2.overdraft();
        b2.withdraw();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：抽象工厂接口返回抽象卡接口类型，杜绝在客户端写死具体银行卡类。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
ICBCCredit: overdraft
ICBCDebit: withdraw
CCBCredit: overdraft
CCBDebit: withdraw
```

---

### 例题 15：宠物用品套装（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 15 · 标准版</span>抽象工厂模式 —— 宠物用品套装</div>
<p><strong>【题目】</strong>某宠物店提供猫咪（<code>CatFactory</code>）和狗狗（<code>DogFactory</code>）两套组合，每套包含宠物（<code>Pet</code>）和专用食物（<code>PetFood</code>）。请使用<strong>抽象工厂模式</strong>编写包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PetShopFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp15-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp15-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Pet</text>
<text x="72" y="72" font-size="10" fill="#111111">+speak()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">Cat</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">Dog</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp15-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">PetFood</text>
<text x="72" y="214" font-size="10" fill="#111111">+feed()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">CatFood</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">DogFood</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp15-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">PetShopFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createPet() : Pet</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createPetFood() : PetFood</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">CatFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createPet()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createPetFood()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">DogFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createPet()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createPetFood()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp15-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp15-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Pet.java</p>

<pre class="ep-code"><code>public interface Pet {
    void speak();
}</code></pre>

<p class="ep-file">2. PetFood.java</p>

<pre class="ep-code"><code>public interface PetFood {
    void feed();
}</code></pre>

<p class="ep-file">3. Cat.java</p>

<pre class="ep-code"><code>public class Cat implements Pet {

    public void speak() {
        System.out.println("Cat: speak");
    }
}</code></pre>

<p class="ep-file">4. CatFood.java</p>

<pre class="ep-code"><code>public class CatFood implements PetFood {

    public void feed() {
        System.out.println("CatFood: feed");
    }
}</code></pre>

<p class="ep-file">5. Dog.java</p>

<pre class="ep-code"><code>public class Dog implements Pet {

    public void speak() {
        System.out.println("Dog: speak");
    }
}</code></pre>

<p class="ep-file">6. DogFood.java</p>

<pre class="ep-code"><code>public class DogFood implements PetFood {

    public void feed() {
        System.out.println("DogFood: feed");
    }
}</code></pre>

<p class="ep-file">7. PetShopFactory.java</p>

<pre class="ep-code"><code>public interface PetShopFactory {
    Pet createPet();
    PetFood createPetFood();
}</code></pre>

<p class="ep-file">8. CatFactory.java</p>

<pre class="ep-code"><code>public class CatFactory implements PetShopFactory {

    public Pet createPet() {
        return new Cat();
    }

    public PetFood createPetFood() {
        return new CatFood();
    }
}</code></pre>

<p class="ep-file">9. DogFactory.java</p>

<pre class="ep-code"><code>public class DogFactory implements PetShopFactory {

    public Pet createPet() {
        return new Dog();
    }

    public PetFood createPetFood() {
        return new DogFood();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        PetShopFactory factory = new CatFactory();
        Pet a1 = factory.createPet();
        PetFood b1 = factory.createPetFood();
        a1.speak();
        b1.feed();

        factory = new DogFactory();
        Pet a2 = factory.createPet();
        PetFood b2 = factory.createPetFood();
        a2.speak();
        b2.feed();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：用工厂绑定「宠物 + 食物」，从设计上防止把狗粮配给猫咪。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
Cat: speak
CatFood: feed
Dog: speak
DogFood: feed
```

---

### 例题 16：办公文档套件（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 16 · 标准版</span>抽象工厂模式 —— 办公文档套件</div>
<p><strong>【题目】</strong>某文档平台兼容微软（<code>MsOfficeFactory</code>）与金山（<code>WpsFactory</code>）两套办公软件，每套包含文字处理（<code>Writer</code>）和电子表格（<code>Spreadsheet</code>）。请使用<strong>抽象工厂模式</strong>给出包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OfficeFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp16-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp16-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Writer</text>
<text x="72" y="72" font-size="10" fill="#111111">+edit()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">WordApp</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">WpsWriter</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp16-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Spreadsheet</text>
<text x="72" y="214" font-size="10" fill="#111111">+calc()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ExcelApp</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">WpsSheet</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp16-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">OfficeFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createWriter() : Writer</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createSpreadsheet() : Spreadsheet</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">MsOfficeFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createWriter()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createSpreadsheet()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">WpsFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createWriter()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createSpreadsheet()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp16-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp16-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Writer.java</p>

<pre class="ep-code"><code>public interface Writer {
    void edit();
}</code></pre>

<p class="ep-file">2. Spreadsheet.java</p>

<pre class="ep-code"><code>public interface Spreadsheet {
    void calc();
}</code></pre>

<p class="ep-file">3. WordApp.java</p>

<pre class="ep-code"><code>public class WordApp implements Writer {

    public void edit() {
        System.out.println("WordApp: edit");
    }
}</code></pre>

<p class="ep-file">4. ExcelApp.java</p>

<pre class="ep-code"><code>public class ExcelApp implements Spreadsheet {

    public void calc() {
        System.out.println("ExcelApp: calc");
    }
}</code></pre>

<p class="ep-file">5. WpsWriter.java</p>

<pre class="ep-code"><code>public class WpsWriter implements Writer {

    public void edit() {
        System.out.println("WpsWriter: edit");
    }
}</code></pre>

<p class="ep-file">6. WpsSheet.java</p>

<pre class="ep-code"><code>public class WpsSheet implements Spreadsheet {

    public void calc() {
        System.out.println("WpsSheet: calc");
    }
}</code></pre>

<p class="ep-file">7. OfficeFactory.java</p>

<pre class="ep-code"><code>public interface OfficeFactory {
    Writer createWriter();
    Spreadsheet createSpreadsheet();
}</code></pre>

<p class="ep-file">8. MsOfficeFactory.java</p>

<pre class="ep-code"><code>public class MsOfficeFactory implements OfficeFactory {

    public Writer createWriter() {
        return new WordApp();
    }

    public Spreadsheet createSpreadsheet() {
        return new ExcelApp();
    }
}</code></pre>

<p class="ep-file">9. WpsFactory.java</p>

<pre class="ep-code"><code>public class WpsFactory implements OfficeFactory {

    public Writer createWriter() {
        return new WpsWriter();
    }

    public Spreadsheet createSpreadsheet() {
        return new WpsSheet();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        OfficeFactory factory = new MsOfficeFactory();
        Writer a1 = factory.createWriter();
        Spreadsheet b1 = factory.createSpreadsheet();
        a1.edit();
        b1.calc();

        factory = new WpsFactory();
        Writer a2 = factory.createWriter();
        Spreadsheet b2 = factory.createSpreadsheet();
        a2.edit();
        b2.calc();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：与原书 <code>Microsoft/IBM</code> IT 企业案例高度相似，可作为直接替换练手题。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
WordApp: edit
ExcelApp: calc
WpsWriter: edit
WpsSheet: calc
```

---

### 例题 17：云计算服务产品族（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 17 · 标准版</span>抽象工厂模式 —— 云计算服务产品族</div>
<p><strong>【题目】</strong>某多云平台接入 AWS（<code>AWSFactory</code>）与阿里云（<code>AliyunFactory</code>），每家提供计算服务（<code>ComputeService</code>）与存储服务（<code>StorageService</code>）。请使用<strong>抽象工厂模式</strong>设计并编写包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 352" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CloudFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp17-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp17-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">ComputeService</text>
<text x="72" y="72" font-size="10" fill="#111111">+runInstance()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">EC2Service</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ECSService</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp17-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">StorageService</text>
<text x="72" y="214" font-size="10" fill="#111111">+saveObject()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">S3Service</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">OSSService</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp17-tri)"/>
<rect x="359" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">CloudFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createCompute() : ComputeService</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createStorage() : StorageService</text>
<rect x="332" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="190" x2="476" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">AWSFactory</text>
<text x="339" y="206" font-size="9.5" fill="#111111">+createCompute()</text>
<text x="339" y="221" font-size="9.5" fill="#111111">+createStorage()</text>
<polyline points="404,164 404,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="164" width="144" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="190" x2="636" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">AliyunFactory</text>
<text x="499" y="206" font-size="9.5" fill="#111111">+createCompute()</text>
<text x="499" y="221" font-size="9.5" fill="#111111">+createStorage()</text>
<polyline points="564,164 564,140 484,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="140" x2="484" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp17-tri)"/>
<polyline points="484,238 484,256 298,256 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp17-dep)"/>
<text x="391" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. ComputeService.java</p>

<pre class="ep-code"><code>public interface ComputeService {
    void runInstance();
}</code></pre>

<p class="ep-file">2. StorageService.java</p>

<pre class="ep-code"><code>public interface StorageService {
    void saveObject();
}</code></pre>

<p class="ep-file">3. EC2Service.java</p>

<pre class="ep-code"><code>public class EC2Service implements ComputeService {

    public void runInstance() {
        System.out.println("EC2Service: runInstance");
    }
}</code></pre>

<p class="ep-file">4. S3Service.java</p>

<pre class="ep-code"><code>public class S3Service implements StorageService {

    public void saveObject() {
        System.out.println("S3Service: saveObject");
    }
}</code></pre>

<p class="ep-file">5. ECSService.java</p>

<pre class="ep-code"><code>public class ECSService implements ComputeService {

    public void runInstance() {
        System.out.println("ECSService: runInstance");
    }
}</code></pre>

<p class="ep-file">6. OSSService.java</p>

<pre class="ep-code"><code>public class OSSService implements StorageService {

    public void saveObject() {
        System.out.println("OSSService: saveObject");
    }
}</code></pre>

<p class="ep-file">7. CloudFactory.java</p>

<pre class="ep-code"><code>public interface CloudFactory {
    ComputeService createCompute();
    StorageService createStorage();
}</code></pre>

<p class="ep-file">8. AWSFactory.java</p>

<pre class="ep-code"><code>public class AWSFactory implements CloudFactory {

    public ComputeService createCompute() {
        return new EC2Service();
    }

    public StorageService createStorage() {
        return new S3Service();
    }
}</code></pre>

<p class="ep-file">9. AliyunFactory.java</p>

<pre class="ep-code"><code>public class AliyunFactory implements CloudFactory {

    public ComputeService createCompute() {
        return new ECSService();
    }

    public StorageService createStorage() {
        return new OSSService();
    }
}</code></pre>

<p class="ep-file">10. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        CloudFactory factory = new AWSFactory();
        ComputeService a1 = factory.createCompute();
        StorageService b1 = factory.createStorage();
        a1.runInstance();
        b1.saveObject();

        factory = new AliyunFactory();
        ComputeService a2 = factory.createCompute();
        StorageService b2 = factory.createStorage();
        a2.runInstance();
        b2.saveObject();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：标准 2×2 云计算场景，10 个 Java 文件一气呵成。
- **文件总数**：共 10 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
EC2Service: runInstance
S3Service: saveObject
ECSService: runInstance
OSSService: saveObject
```

---

## 变体实战题库（例题 18–22，共 5 题 · 进阶拔高）

> **难度定位**：覆盖 **3 工厂 × 2 产品**、**2 工厂 × 3 产品等级**、**4 工厂 × 2 产品满配**、以及**全抽象类 `extends` 版**五大进阶变体。

---

### 例题 18：移动操作系统生态（3 工厂 × 2 产品变体）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 18 · 变体实战</span>抽象工厂模式 —— 移动操作系统生态（3 工厂 × 2 产品变体）</div>
<p><strong>【题目】</strong>某应用分发平台面向 Android、iOS 与 HarmonyOS 三大生态，每个生态均配套提供浏览器（<code>Browser</code>）和地图应用（<code>MapApp</code>）。请使用<strong>抽象工厂模式</strong>实现 3 工厂变体并写出包含 <code>Client</code> 的完整 Java 代码。</p>
<div class="ep-svg-box"><svg viewBox="0 0 868 352" width="780" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OSFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp18-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp18-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="116" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="116" y1="59" x2="288" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="202" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="202" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Browser</text>
<text x="124" y="72" font-size="10" fill="#111111">+browse()</text>
<rect x="24" y="108" width="112" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="80" y="131" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">AndroidBrowser</text>
<polyline points="80,108 80,94 202,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="146" y="108" width="112" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="202" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">IOSBrowser</text>
<polyline points="202,108 202,94 202,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="268" y="108" width="112" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="324" y="131" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">HarmonyBrowser</text>
<polyline points="324,108 324,94 202,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="202" y1="94" x2="202" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp18-tri)"/>
<rect x="116" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="116" y1="201" x2="288" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="202" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="202" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">MapApp</text>
<text x="124" y="214" font-size="10" fill="#111111">+navigate()</text>
<rect x="24" y="250" width="112" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="80" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AndroidMap</text>
<polyline points="80,250 80,236 202,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="146" y="250" width="112" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="202" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">IOSMap</text>
<polyline points="202,250 202,236 202,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="268" y="250" width="112" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="324" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">HarmonyMap</text>
<polyline points="324,250 324,236 202,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="202" y1="236" x2="202" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp18-tri)"/>
<rect x="515" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="515" y1="61" x2="765" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="515" y1="71" x2="765" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="640" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="640" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">OSFactory</text>
<text x="525" y="87" font-size="10.5" fill="#111111">+createBrowser() : Browser</text>
<text x="525" y="104" font-size="10.5" fill="#111111">+createMapApp() : MapApp</text>
<rect x="436" y="164" width="128" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="436" y1="190" x2="564" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="500" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">AndroidFactory</text>
<text x="443" y="206" font-size="9.5" fill="#111111">+createBrowser()</text>
<text x="443" y="221" font-size="9.5" fill="#111111">+createMapApp()</text>
<polyline points="500,164 500,140 640,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="576" y="164" width="128" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="576" y1="190" x2="704" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="640" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">IOSFactory</text>
<text x="583" y="206" font-size="9.5" fill="#111111">+createBrowser()</text>
<text x="583" y="221" font-size="9.5" fill="#111111">+createMapApp()</text>
<polyline points="640,164 640,140 640,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="716" y="164" width="128" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="716" y1="190" x2="844" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="780" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">HarmonyFactory</text>
<text x="723" y="206" font-size="9.5" fill="#111111">+createBrowser()</text>
<text x="723" y="221" font-size="9.5" fill="#111111">+createMapApp()</text>
<polyline points="780,164 780,140 640,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="640" y1="140" x2="640" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp18-tri)"/>
<polyline points="640,238 640,256 402,256 402,60 382,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp18-dep)"/>
<text x="521" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Browser.java</p>

<pre class="ep-code"><code>public interface Browser {
    void browse();
}</code></pre>

<p class="ep-file">2. MapApp.java</p>

<pre class="ep-code"><code>public interface MapApp {
    void navigate();
}</code></pre>

<p class="ep-file">3. AndroidBrowser.java</p>

<pre class="ep-code"><code>public class AndroidBrowser implements Browser {

    public void browse() {
        System.out.println("AndroidBrowser: browse");
    }
}</code></pre>

<p class="ep-file">4. AndroidMap.java</p>

<pre class="ep-code"><code>public class AndroidMap implements MapApp {

    public void navigate() {
        System.out.println("AndroidMap: navigate");
    }
}</code></pre>

<p class="ep-file">5. IOSBrowser.java</p>

<pre class="ep-code"><code>public class IOSBrowser implements Browser {

    public void browse() {
        System.out.println("IOSBrowser: browse");
    }
}</code></pre>

<p class="ep-file">6. IOSMap.java</p>

<pre class="ep-code"><code>public class IOSMap implements MapApp {

    public void navigate() {
        System.out.println("IOSMap: navigate");
    }
}</code></pre>

<p class="ep-file">7. HarmonyBrowser.java</p>

<pre class="ep-code"><code>public class HarmonyBrowser implements Browser {

    public void browse() {
        System.out.println("HarmonyBrowser: browse");
    }
}</code></pre>

<p class="ep-file">8. HarmonyMap.java</p>

<pre class="ep-code"><code>public class HarmonyMap implements MapApp {

    public void navigate() {
        System.out.println("HarmonyMap: navigate");
    }
}</code></pre>

<p class="ep-file">9. OSFactory.java</p>

<pre class="ep-code"><code>public interface OSFactory {
    Browser createBrowser();
    MapApp createMapApp();
}</code></pre>

<p class="ep-file">10. AndroidFactory.java</p>

<pre class="ep-code"><code>public class AndroidFactory implements OSFactory {

    public Browser createBrowser() {
        return new AndroidBrowser();
    }

    public MapApp createMapApp() {
        return new AndroidMap();
    }
}</code></pre>

<p class="ep-file">11. IOSFactory.java</p>

<pre class="ep-code"><code>public class IOSFactory implements OSFactory {

    public Browser createBrowser() {
        return new IOSBrowser();
    }

    public MapApp createMapApp() {
        return new IOSMap();
    }
}</code></pre>

<p class="ep-file">12. HarmonyFactory.java</p>

<pre class="ep-code"><code>public class HarmonyFactory implements OSFactory {

    public Browser createBrowser() {
        return new HarmonyBrowser();
    }

    public MapApp createMapApp() {
        return new HarmonyMap();
    }
}</code></pre>

<p class="ep-file">13. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        OSFactory[] factories = new OSFactory[] {
            new AndroidFactory(),
            new IOSFactory(),
            new HarmonyFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Browser p1 = factories[i].createBrowser();
            p1.browse();
            MapApp p2 = factories[i].createMapApp();
            p2.navigate();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 1 · 3 工厂扩展</strong>：共 13 个文件（2 抽象产品 + 6 具体产品 + 1 抽象工厂 + 3 具体工厂 + 1 <code>Client</code>），与录音提到的 3 工厂压轴题高度匹配。
- **文件总数**：共 13 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
AndroidBrowser: browse
AndroidMap: navigate
IOSBrowser: browse
IOSMap: navigate
HarmonyBrowser: browse
HarmonyMap: navigate
```

---

### 例题 19：桌面 UI 三件套（2 工厂 × 3 产品等级变体）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 19 · 变体实战</span>抽象工厂模式 —— 桌面 UI 三件套（2 工厂 × 3 产品等级变体）</div>
<p><strong>【题目】</strong>某界面库提供 Spring 与 Summer 两套主题，每套主题包含<strong>三个产品等级</strong>：按钮（<code>Button</code>）、文本框（<code>TextBox</code>）与组合框（<code>ComboBox</code>）。请使用<strong>抽象工厂模式</strong>画出 UML 类图并给出包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 494" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="UIFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp19-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp19-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Button</text>
<text x="72" y="72" font-size="10" fill="#111111">+display()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">SpringButton</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">SummerButton</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp19-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">TextBox</text>
<text x="72" y="214" font-size="10" fill="#111111">+display()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">SpringTextBox</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">SummerTextBox</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp19-tri)"/>
<rect x="64" y="306" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="343" x2="236" y2="343" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="320" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="335" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">ComboBox</text>
<text x="72" y="356" font-size="10" fill="#111111">+display()</text>
<rect x="24" y="392" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="415" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">SpringComboBox</text>
<polyline points="83,392 83,378 150,378" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="392" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="415" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">SummerComboBox</text>
<polyline points="217,392 217,378 150,378" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="378" x2="150" y2="364" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp19-tri)"/>
<rect x="359" y="24" width="250" height="107" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">UIFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createButton() : Button</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createTextBox() : TextBox</text>
<text x="369" y="121" font-size="10.5" fill="#111111">+createComboBox() : ComboBox</text>
<rect x="332" y="181" width="144" height="89" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="207" x2="476" y2="207" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">SpringFactory</text>
<text x="339" y="223" font-size="9.5" fill="#111111">+createButton()</text>
<text x="339" y="238" font-size="9.5" fill="#111111">+createTextBox()</text>
<text x="339" y="253" font-size="9.5" fill="#111111">+createComboBox()</text>
<polyline points="404,181 404,157 484,157" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="181" width="144" height="89" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="207" x2="636" y2="207" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">SummerFactory</text>
<text x="499" y="223" font-size="9.5" fill="#111111">+createButton()</text>
<text x="499" y="238" font-size="9.5" fill="#111111">+createTextBox()</text>
<text x="499" y="253" font-size="9.5" fill="#111111">+createComboBox()</text>
<polyline points="564,181 564,157 484,157" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="157" x2="484" y2="133" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp19-tri)"/>
<polyline points="484,270 484,288 298,288 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp19-dep)"/>
<text x="391" y="302" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Button.java</p>

<pre class="ep-code"><code>public interface Button {
    void display();
}</code></pre>

<p class="ep-file">2. TextBox.java</p>

<pre class="ep-code"><code>public interface TextBox {
    void display();
}</code></pre>

<p class="ep-file">3. ComboBox.java</p>

<pre class="ep-code"><code>public interface ComboBox {
    void display();
}</code></pre>

<p class="ep-file">4. SpringButton.java</p>

<pre class="ep-code"><code>public class SpringButton implements Button {

    public void display() {
        System.out.println("SpringButton: display");
    }
}</code></pre>

<p class="ep-file">5. SpringTextBox.java</p>

<pre class="ep-code"><code>public class SpringTextBox implements TextBox {

    public void display() {
        System.out.println("SpringTextBox: display");
    }
}</code></pre>

<p class="ep-file">6. SpringComboBox.java</p>

<pre class="ep-code"><code>public class SpringComboBox implements ComboBox {

    public void display() {
        System.out.println("SpringComboBox: display");
    }
}</code></pre>

<p class="ep-file">7. SummerButton.java</p>

<pre class="ep-code"><code>public class SummerButton implements Button {

    public void display() {
        System.out.println("SummerButton: display");
    }
}</code></pre>

<p class="ep-file">8. SummerTextBox.java</p>

<pre class="ep-code"><code>public class SummerTextBox implements TextBox {

    public void display() {
        System.out.println("SummerTextBox: display");
    }
}</code></pre>

<p class="ep-file">9. SummerComboBox.java</p>

<pre class="ep-code"><code>public class SummerComboBox implements ComboBox {

    public void display() {
        System.out.println("SummerComboBox: display");
    }
}</code></pre>

<p class="ep-file">10. UIFactory.java</p>

<pre class="ep-code"><code>public interface UIFactory {
    Button createButton();
    TextBox createTextBox();
    ComboBox createComboBox();
}</code></pre>

<p class="ep-file">11. SpringFactory.java</p>

<pre class="ep-code"><code>public class SpringFactory implements UIFactory {

    public Button createButton() {
        return new SpringButton();
    }

    public TextBox createTextBox() {
        return new SpringTextBox();
    }

    public ComboBox createComboBox() {
        return new SpringComboBox();
    }
}</code></pre>

<p class="ep-file">12. SummerFactory.java</p>

<pre class="ep-code"><code>public class SummerFactory implements UIFactory {

    public Button createButton() {
        return new SummerButton();
    }

    public TextBox createTextBox() {
        return new SummerTextBox();
    }

    public ComboBox createComboBox() {
        return new SummerComboBox();
    }
}</code></pre>

<p class="ep-file">13. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        UIFactory[] factories = new UIFactory[] {
            new SpringFactory(),
            new SummerFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Button p1 = factories[i].createButton();
            p1.display();
            TextBox p2 = factories[i].createTextBox();
            p2.display();
            ComboBox p3 = factories[i].createComboBox();
            p3.display();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 2 · 3 产品等级</strong>：抽象工厂必须声明 3 个创建方法；若后续再加第 4 个控件则需修改全部工厂类，体现了抽象工厂对<strong>新增产品等级</strong>不满足 OCP。
- **文件总数**：共 13 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
SpringButton: display
SpringTextBox: display
SpringComboBox: display
SummerButton: display
SummerTextBox: display
SummerComboBox: display
```

---

### 例题 20：智能家居三件套（2 工厂 × 3 产品等级变体）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 20 · 变体实战</span>抽象工厂模式 —— 智能家居三件套（2 工厂 × 3 产品等级变体）</div>
<p><strong>【题目】</strong>某智能家居中控支持米家（<code>XiaomiFactory</code>）与 HomeKit（<code>HomeKitFactory</code>）两大生态，每个生态包含智能灯（<code>Light</code>）、门锁（<code>Lock</code>）和温控器（<code>Thermostat</code>）。请使用<strong>抽象工厂模式</strong>实现并包含 <code>Client</code>。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 494" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SmartHomeFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp20-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp20-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Light</text>
<text x="72" y="72" font-size="10" fill="#111111">+turnOn()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">XiaomiLight</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AppleLight</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp20-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Lock</text>
<text x="72" y="214" font-size="10" fill="#111111">+unlock()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">XiaomiLock</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AppleLock</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp20-tri)"/>
<rect x="64" y="306" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="343" x2="236" y2="343" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="320" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="150" y="335" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Thermostat</text>
<text x="72" y="356" font-size="10" fill="#111111">+adjust()</text>
<rect x="24" y="392" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="415" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">XiaomiThermo</text>
<polyline points="83,392 83,378 150,378" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="158" y="392" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="415" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AppleThermo</text>
<polyline points="217,392 217,378 150,378" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="150" y1="378" x2="150" y2="364" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp20-tri)"/>
<rect x="359" y="24" width="250" height="107" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">SmartHomeFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createLight() : Light</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createLock() : Lock</text>
<text x="369" y="121" font-size="10.5" fill="#111111">+createThermostat() : Thermostat</text>
<rect x="332" y="181" width="144" height="89" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="207" x2="476" y2="207" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">XiaomiFactory</text>
<text x="339" y="223" font-size="9.5" fill="#111111">+createLight()</text>
<text x="339" y="238" font-size="9.5" fill="#111111">+createLock()</text>
<text x="339" y="253" font-size="9.5" fill="#111111">+createThermostat()</text>
<polyline points="404,181 404,157 484,157" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="492" y="181" width="144" height="89" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="207" x2="636" y2="207" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="198" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">HomeKitFactory</text>
<text x="499" y="223" font-size="9.5" fill="#111111">+createLight()</text>
<text x="499" y="238" font-size="9.5" fill="#111111">+createLock()</text>
<text x="499" y="253" font-size="9.5" fill="#111111">+createThermostat()</text>
<polyline points="564,181 564,157 484,157" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="484" y1="157" x2="484" y2="133" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp20-tri)"/>
<polyline points="484,270 484,288 298,288 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp20-dep)"/>
<text x="391" y="302" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Light.java</p>

<pre class="ep-code"><code>public interface Light {
    void turnOn();
}</code></pre>

<p class="ep-file">2. Lock.java</p>

<pre class="ep-code"><code>public interface Lock {
    void unlock();
}</code></pre>

<p class="ep-file">3. Thermostat.java</p>

<pre class="ep-code"><code>public interface Thermostat {
    void adjust();
}</code></pre>

<p class="ep-file">4. XiaomiLight.java</p>

<pre class="ep-code"><code>public class XiaomiLight implements Light {

    public void turnOn() {
        System.out.println("XiaomiLight: turnOn");
    }
}</code></pre>

<p class="ep-file">5. XiaomiLock.java</p>

<pre class="ep-code"><code>public class XiaomiLock implements Lock {

    public void unlock() {
        System.out.println("XiaomiLock: unlock");
    }
}</code></pre>

<p class="ep-file">6. XiaomiThermo.java</p>

<pre class="ep-code"><code>public class XiaomiThermo implements Thermostat {

    public void adjust() {
        System.out.println("XiaomiThermo: adjust");
    }
}</code></pre>

<p class="ep-file">7. AppleLight.java</p>

<pre class="ep-code"><code>public class AppleLight implements Light {

    public void turnOn() {
        System.out.println("AppleLight: turnOn");
    }
}</code></pre>

<p class="ep-file">8. AppleLock.java</p>

<pre class="ep-code"><code>public class AppleLock implements Lock {

    public void unlock() {
        System.out.println("AppleLock: unlock");
    }
}</code></pre>

<p class="ep-file">9. AppleThermo.java</p>

<pre class="ep-code"><code>public class AppleThermo implements Thermostat {

    public void adjust() {
        System.out.println("AppleThermo: adjust");
    }
}</code></pre>

<p class="ep-file">10. SmartHomeFactory.java</p>

<pre class="ep-code"><code>public interface SmartHomeFactory {
    Light createLight();
    Lock createLock();
    Thermostat createThermostat();
}</code></pre>

<p class="ep-file">11. XiaomiFactory.java</p>

<pre class="ep-code"><code>public class XiaomiFactory implements SmartHomeFactory {

    public Light createLight() {
        return new XiaomiLight();
    }

    public Lock createLock() {
        return new XiaomiLock();
    }

    public Thermostat createThermostat() {
        return new XiaomiThermo();
    }
}</code></pre>

<p class="ep-file">12. HomeKitFactory.java</p>

<pre class="ep-code"><code>public class HomeKitFactory implements SmartHomeFactory {

    public Light createLight() {
        return new AppleLight();
    }

    public Lock createLock() {
        return new AppleLock();
    }

    public Thermostat createThermostat() {
        return new AppleThermo();
    }
}</code></pre>

<p class="ep-file">13. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        SmartHomeFactory[] factories = new SmartHomeFactory[] {
            new XiaomiFactory(),
            new HomeKitFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Light p1 = factories[i].createLight();
            p1.turnOn();
            Lock p2 = factories[i].createLock();
            p2.unlock();
            Thermostat p3 = factories[i].createThermostat();
            p3.adjust();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 3 · 三件套跨生态</strong>：共 13 个文件，重点检查具体工厂中 3 个返回对象是否属于同一生态。
- **文件总数**：共 13 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
XiaomiLight: turnOn
XiaomiLock: unlock
XiaomiThermo: adjust
AppleLight: turnOn
AppleLock: unlock
AppleThermo: adjust
```

---

### 例题 21：四季服装套装（4 工厂 × 2 产品变体）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 21 · 变体实战</span>抽象工厂模式 —— 四季服装套装（4 工厂 × 2 产品变体）</div>
<p><strong>【题目】</strong>某服装定制系统支持春、夏、秋、冬四个季节套装（<code>SpringWearFactory</code>、<code>SummerWearFactory</code>、<code>AutumnWearFactory</code>、<code>WinterWearFactory</code>），每套成套生产上衣（<code>Top</code>）和裤子（<code>Trousers</code>）。请使用<strong>抽象工厂模式</strong>设计 4 工厂变体并写出包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 1006 352" width="780" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SeasonFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp21-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp21-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="150" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="150" y1="59" x2="322" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="236" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="236" y="51" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Top</text>
<text x="158" y="72" font-size="10" fill="#111111">+wear()</text>
<rect x="24" y="108" width="100" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="74" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">SpringTop</text>
<polyline points="74,108 74,94 236,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="132" y="108" width="100" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="182" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">SummerTop</text>
<polyline points="182,108 182,94 236,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="240" y="108" width="100" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="290" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">AutumnTop</text>
<polyline points="290,108 290,94 236,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="348" y="108" width="100" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="398" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">WinterTop</text>
<polyline points="398,108 398,94 236,94" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="236" y1="94" x2="236" y2="80" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp21-tri)"/>
<rect x="150" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="150" y1="201" x2="322" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="236" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;接口&raquo;</text>
<text x="236" y="193" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">Trousers</text>
<text x="158" y="214" font-size="10" fill="#111111">+wear()</text>
<rect x="24" y="250" width="100" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="74" y="273" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">SpringTrousers</text>
<polyline points="74,250 74,236 236,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="132" y="250" width="100" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="182" y="273" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">SummerTrousers</text>
<polyline points="182,250 182,236 236,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="240" y="250" width="100" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="290" y="273" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">AutumnTrousers</text>
<polyline points="290,250 290,236 236,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="348" y="250" width="100" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="398" y="273" text-anchor="middle" font-size="9.0" font-weight="700" fill="#111111">WinterTrousers</text>
<polyline points="398,250 398,236 236,236" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="236" y1="236" x2="236" y2="222" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp21-tri)"/>
<rect x="618" y="24" width="250" height="90" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="618" y1="61" x2="868" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="618" y1="71" x2="868" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="743" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="743" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">SeasonFactory</text>
<text x="628" y="87" font-size="10.5" fill="#111111">+createTop() : Top</text>
<text x="628" y="104" font-size="10.5" fill="#111111">+createTrousers() : Trousers</text>
<rect x="504" y="164" width="112" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="504" y1="190" x2="616" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="560" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">SpringWearFactory</text>
<text x="511" y="206" font-size="9.5" fill="#111111">+createTop()</text>
<text x="511" y="221" font-size="9.5" fill="#111111">+createTrousers()</text>
<polyline points="560,164 560,140 743,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="626" y="164" width="112" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="626" y1="190" x2="738" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="682" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">SummerWearFactory</text>
<text x="633" y="206" font-size="9.5" fill="#111111">+createTop()</text>
<text x="633" y="221" font-size="9.5" fill="#111111">+createTrousers()</text>
<polyline points="682,164 682,140 743,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="748" y="164" width="112" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="748" y1="190" x2="860" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="804" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">AutumnWearFactory</text>
<text x="755" y="206" font-size="9.5" fill="#111111">+createTop()</text>
<text x="755" y="221" font-size="9.5" fill="#111111">+createTrousers()</text>
<polyline points="804,164 804,140 743,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<rect x="870" y="164" width="112" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="870" y1="190" x2="982" y2="190" stroke="#111111" stroke-width="1.1"/>
<text x="926" y="181" text-anchor="middle" font-size="9.1" font-weight="700" fill="#111111">WinterWearFactory</text>
<text x="877" y="206" font-size="9.5" fill="#111111">+createTop()</text>
<text x="877" y="221" font-size="9.5" fill="#111111">+createTrousers()</text>
<polyline points="926,164 926,140 743,140" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="6,4"/>
<line x1="743" y1="140" x2="743" y2="116" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#afp21-tri)"/>
<polyline points="743,238 743,256 470,256 470,60 450,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp21-dep)"/>
<text x="606" y="270" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Top.java</p>

<pre class="ep-code"><code>public interface Top {
    void wear();
}</code></pre>

<p class="ep-file">2. Trousers.java</p>

<pre class="ep-code"><code>public interface Trousers {
    void wear();
}</code></pre>

<p class="ep-file">3. SpringTop.java</p>

<pre class="ep-code"><code>public class SpringTop implements Top {

    public void wear() {
        System.out.println("SpringTop: wear");
    }
}</code></pre>

<p class="ep-file">4. SpringTrousers.java</p>

<pre class="ep-code"><code>public class SpringTrousers implements Trousers {

    public void wear() {
        System.out.println("SpringTrousers: wear");
    }
}</code></pre>

<p class="ep-file">5. SummerTop.java</p>

<pre class="ep-code"><code>public class SummerTop implements Top {

    public void wear() {
        System.out.println("SummerTop: wear");
    }
}</code></pre>

<p class="ep-file">6. SummerTrousers.java</p>

<pre class="ep-code"><code>public class SummerTrousers implements Trousers {

    public void wear() {
        System.out.println("SummerTrousers: wear");
    }
}</code></pre>

<p class="ep-file">7. AutumnTop.java</p>

<pre class="ep-code"><code>public class AutumnTop implements Top {

    public void wear() {
        System.out.println("AutumnTop: wear");
    }
}</code></pre>

<p class="ep-file">8. AutumnTrousers.java</p>

<pre class="ep-code"><code>public class AutumnTrousers implements Trousers {

    public void wear() {
        System.out.println("AutumnTrousers: wear");
    }
}</code></pre>

<p class="ep-file">9. WinterTop.java</p>

<pre class="ep-code"><code>public class WinterTop implements Top {

    public void wear() {
        System.out.println("WinterTop: wear");
    }
}</code></pre>

<p class="ep-file">10. WinterTrousers.java</p>

<pre class="ep-code"><code>public class WinterTrousers implements Trousers {

    public void wear() {
        System.out.println("WinterTrousers: wear");
    }
}</code></pre>

<p class="ep-file">11. SeasonFactory.java</p>

<pre class="ep-code"><code>public interface SeasonFactory {
    Top createTop();
    Trousers createTrousers();
}</code></pre>

<p class="ep-file">12. SpringWearFactory.java</p>

<pre class="ep-code"><code>public class SpringWearFactory implements SeasonFactory {

    public Top createTop() {
        return new SpringTop();
    }

    public Trousers createTrousers() {
        return new SpringTrousers();
    }
}</code></pre>

<p class="ep-file">13. SummerWearFactory.java</p>

<pre class="ep-code"><code>public class SummerWearFactory implements SeasonFactory {

    public Top createTop() {
        return new SummerTop();
    }

    public Trousers createTrousers() {
        return new SummerTrousers();
    }
}</code></pre>

<p class="ep-file">14. AutumnWearFactory.java</p>

<pre class="ep-code"><code>public class AutumnWearFactory implements SeasonFactory {

    public Top createTop() {
        return new AutumnTop();
    }

    public Trousers createTrousers() {
        return new AutumnTrousers();
    }
}</code></pre>

<p class="ep-file">15. WinterWearFactory.java</p>

<pre class="ep-code"><code>public class WinterWearFactory implements SeasonFactory {

    public Top createTop() {
        return new WinterTop();
    }

    public Trousers createTrousers() {
        return new WinterTrousers();
    }
}</code></pre>

<p class="ep-file">16. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        SeasonFactory[] factories = new SeasonFactory[] {
            new SpringWearFactory(),
            new SummerWearFactory(),
            new AutumnWearFactory(),
            new WinterWearFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Top p1 = factories[i].createTop();
            p1.wear();
            Trousers p2 = factories[i].createTrousers();
            p2.wear();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 4 · 4 工厂满配</strong>：共 16 个文件（2 抽象产品 + 8 具体产品 + 1 抽象工厂 + 4 具体工厂 + 1 <code>Client</code>），手写时先列清类名清单防止漏框漏类。
- **文件总数**：共 16 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
SpringTop: wear
SpringTrousers: wear
SummerTop: wear
SummerTrousers: wear
AutumnTop: wear
AutumnTrousers: wear
WinterTop: wear
WinterTrousers: wear
```

---

### 例题 22：游戏场景三要素（2 工厂 × 3 产品 · 全抽象类版）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 22 · 变体实战</span>抽象工厂模式 —— 游戏场景三要素（2 工厂 × 3 产品 · 全抽象类版）</div>
<p><strong>【题目】</strong>某 3D 游戏引擎支持森林（<code>ForestFactory</code>）和沙漠（<code>DesertFactory</code>）两套场景，每套包含地图（<code>Map</code>）、怪物（<code>Monster</code>）和 NPC（<code>NPC</code>）。要求所有抽象产品与抽象工厂 <code>SceneFactory</code> 均使用<strong>抽象类（<code>abstract class</code>）</strong>。请画出 UML 类图并给出包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 660 494" width="660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SceneFactory 抽象工厂模式 UML 类图">
<defs>
<marker id="afp22-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="afp22-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="64" y="22" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="59" x2="236" y2="59" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="36" text-anchor="middle" font-size="10" fill="#111111">&laquo;abstract&raquo;</text>
<text x="150" y="51" text-anchor="middle" font-size="12" font-weight="700" font-style="italic" fill="#111111">Map</text>
<text x="72" y="72" font-size="10" fill="#111111">+load()</text>
<rect x="24" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ForestMap</text>
<polyline points="83,108 83,94 150,94" fill="none" stroke="#111111" stroke-width="1.2"/>
<rect x="158" y="108" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="131" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">DesertMap</text>
<polyline points="217,108 217,94 150,94" fill="none" stroke="#111111" stroke-width="1.2"/>
<line x1="150" y1="94" x2="150" y2="80" stroke="#111111" stroke-width="1.3" marker-end="url(#afp22-tri)"/>
<rect x="64" y="164" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="201" x2="236" y2="201" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="178" text-anchor="middle" font-size="10" fill="#111111">&laquo;abstract&raquo;</text>
<text x="150" y="193" text-anchor="middle" font-size="12" font-weight="700" font-style="italic" fill="#111111">Monster</text>
<text x="72" y="214" font-size="10" fill="#111111">+roam()</text>
<rect x="24" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ForestMonster</text>
<polyline points="83,250 83,236 150,236" fill="none" stroke="#111111" stroke-width="1.2"/>
<rect x="158" y="250" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="273" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">DesertMonster</text>
<polyline points="217,250 217,236 150,236" fill="none" stroke="#111111" stroke-width="1.2"/>
<line x1="150" y1="236" x2="150" y2="222" stroke="#111111" stroke-width="1.3" marker-end="url(#afp22-tri)"/>
<rect x="64" y="306" width="172" height="56" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="64" y1="343" x2="236" y2="343" stroke="#111111" stroke-width="1.1"/>
<text x="150" y="320" text-anchor="middle" font-size="10" fill="#111111">&laquo;abstract&raquo;</text>
<text x="150" y="335" text-anchor="middle" font-size="12" font-weight="700" font-style="italic" fill="#111111">NPC</text>
<text x="72" y="356" font-size="10" fill="#111111">+talk()</text>
<rect x="24" y="392" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="83" y="415" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">ForestNPC</text>
<polyline points="83,392 83,378 150,378" fill="none" stroke="#111111" stroke-width="1.2"/>
<rect x="158" y="392" width="118" height="38" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
<text x="217" y="415" text-anchor="middle" font-size="10.2" font-weight="700" fill="#111111">DesertNPC</text>
<polyline points="217,392 217,378 150,378" fill="none" stroke="#111111" stroke-width="1.2"/>
<line x1="150" y1="378" x2="150" y2="364" stroke="#111111" stroke-width="1.3" marker-end="url(#afp22-tri)"/>
<rect x="359" y="24" width="250" height="107" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="359" y1="61" x2="609" y2="61" stroke="#111111" stroke-width="1.2"/>
<line x1="359" y1="71" x2="609" y2="71" stroke="#111111" stroke-width="1.2"/>
<text x="484" y="38" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;abstract&raquo;</text>
<text x="484" y="54" text-anchor="middle" font-size="12.5" font-weight="700" font-style="italic" fill="#111111">SceneFactory</text>
<text x="369" y="87" font-size="10.5" fill="#111111">+createMap() : Map</text>
<text x="369" y="104" font-size="10.5" fill="#111111">+createMonster() : Monster</text>
<text x="369" y="121" font-size="10.5" fill="#111111">+createNPC() : NPC</text>
<rect x="332" y="181" width="144" height="89" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="332" y1="207" x2="476" y2="207" stroke="#111111" stroke-width="1.1"/>
<text x="404" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">ForestFactory</text>
<text x="339" y="223" font-size="9.5" fill="#111111">+createMap()</text>
<text x="339" y="238" font-size="9.5" fill="#111111">+createMonster()</text>
<text x="339" y="253" font-size="9.5" fill="#111111">+createNPC()</text>
<polyline points="404,181 404,157 484,157" fill="none" stroke="#111111" stroke-width="1.2"/>
<rect x="492" y="181" width="144" height="89" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="492" y1="207" x2="636" y2="207" stroke="#111111" stroke-width="1.1"/>
<text x="564" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111111">DesertFactory</text>
<text x="499" y="223" font-size="9.5" fill="#111111">+createMap()</text>
<text x="499" y="238" font-size="9.5" fill="#111111">+createMonster()</text>
<text x="499" y="253" font-size="9.5" fill="#111111">+createNPC()</text>
<polyline points="564,181 564,157 484,157" fill="none" stroke="#111111" stroke-width="1.2"/>
<line x1="484" y1="157" x2="484" y2="133" stroke="#111111" stroke-width="1.3" marker-end="url(#afp22-tri)"/>
<polyline points="484,270 484,288 298,288 298,60 278,60" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#afp22-dep)"/>
<text x="391" y="302" text-anchor="middle" font-size="9.8" fill="#111111">&laquo;creates&raquo; 各具体工厂成套创建对应产品族</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Map.java</p>

<pre class="ep-code"><code>public abstract class Map {
    public abstract void load();
}</code></pre>

<p class="ep-file">2. Monster.java</p>

<pre class="ep-code"><code>public abstract class Monster {
    public abstract void roam();
}</code></pre>

<p class="ep-file">3. NPC.java</p>

<pre class="ep-code"><code>public abstract class NPC {
    public abstract void talk();
}</code></pre>

<p class="ep-file">4. ForestMap.java</p>

<pre class="ep-code"><code>public class ForestMap extends Map {

    public void load() {
        System.out.println("ForestMap: load");
    }
}</code></pre>

<p class="ep-file">5. ForestMonster.java</p>

<pre class="ep-code"><code>public class ForestMonster extends Monster {

    public void roam() {
        System.out.println("ForestMonster: roam");
    }
}</code></pre>

<p class="ep-file">6. ForestNPC.java</p>

<pre class="ep-code"><code>public class ForestNPC extends NPC {

    public void talk() {
        System.out.println("ForestNPC: talk");
    }
}</code></pre>

<p class="ep-file">7. DesertMap.java</p>

<pre class="ep-code"><code>public class DesertMap extends Map {

    public void load() {
        System.out.println("DesertMap: load");
    }
}</code></pre>

<p class="ep-file">8. DesertMonster.java</p>

<pre class="ep-code"><code>public class DesertMonster extends Monster {

    public void roam() {
        System.out.println("DesertMonster: roam");
    }
}</code></pre>

<p class="ep-file">9. DesertNPC.java</p>

<pre class="ep-code"><code>public class DesertNPC extends NPC {

    public void talk() {
        System.out.println("DesertNPC: talk");
    }
}</code></pre>

<p class="ep-file">10. SceneFactory.java</p>

<pre class="ep-code"><code>public abstract class SceneFactory {
    public abstract Map createMap();
    public abstract Monster createMonster();
    public abstract NPC createNPC();
}</code></pre>

<p class="ep-file">11. ForestFactory.java</p>

<pre class="ep-code"><code>public class ForestFactory extends SceneFactory {

    public Map createMap() {
        return new ForestMap();
    }

    public Monster createMonster() {
        return new ForestMonster();
    }

    public NPC createNPC() {
        return new ForestNPC();
    }
}</code></pre>

<p class="ep-file">12. DesertFactory.java</p>

<pre class="ep-code"><code>public class DesertFactory extends SceneFactory {

    public Map createMap() {
        return new DesertMap();
    }

    public Monster createMonster() {
        return new DesertMonster();
    }

    public NPC createNPC() {
        return new DesertNPC();
    }
}</code></pre>

<p class="ep-file">13. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        SceneFactory[] factories = new SceneFactory[] {
            new ForestFactory(),
            new DesertFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Map p1 = factories[i].createMap();
            p1.load();
            Monster p2 = factories[i].createMonster();
            p2.roam();
            NPC p3 = factories[i].createNPC();
            p3.talk();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 5 · 全抽象类 <code>extends</code></strong>：所有类图箭头均为<strong>实线空心三角</strong>，全部使用 <code>extends</code>；务必补齐 <code>Client.java</code>！
- **文件总数**：共 13 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
ForestMap: load
ForestMonster: roam
ForestNPC: talk
DesertMap: load
DesertMonster: roam
DesertNPC: talk
```
