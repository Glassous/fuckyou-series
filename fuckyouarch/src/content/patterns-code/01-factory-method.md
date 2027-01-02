---
title: 01 · 工厂方法模式（Factory Method）
desc: 头号压轴必考：纯享版白底黑字试卷（原书图 8-10 汽车工厂标准版 + 4 工厂变体完整零注释 Java 实现）与下方通用结构图 8-9 / 采分点解析
order: 1
tags: ["超重要", "Java", "重点"]
---

## 例题 1：汽车工厂标准版（教材图 8-10 · 2 工厂）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 1</span>工厂方法模式 —— 汽车工厂标准版（教材图 8-10，P196）</div>
<p><strong>【题目】</strong>某汽车制造系统需要生产不同品牌的汽车（如福特 <code>Ford</code>、奔驰 <code>Benz</code>）。请使用<strong>工厂方法模式</strong>设计该系统，使得新增汽车品牌时无需修改原有工厂代码和客户端核心调度逻辑，只需扩展对应的具体产品类与具体工厂类，符合开闭原则（OCP）。请画出 UML 类图并给出包含 <code>Client</code> 客户端类的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 760 350" width="720" height="330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-10 工厂方法设计模式示例（汽车工厂）">
<defs>
<marker id="fm10-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fm10-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="40" y="34" width="140" height="72" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="40" y1="70" x2="180" y2="70" stroke="#111111" stroke-width="1.2"/>
<line x1="40" y1="86" x2="180" y2="86" stroke="#111111" stroke-width="1.2"/>
<text x="110" y="50" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="110" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Car</text>
<rect x="260" y="20" width="230" height="118" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="260" y1="48" x2="490" y2="48" stroke="#111111" stroke-width="1.2"/>
<line x1="260" y1="112" x2="490" y2="112" stroke="#111111" stroke-width="1.2"/>
<text x="375" y="39" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Client</text>
<text x="272" y="65" font-size="11.5" fill="#111111">-ford : Car</text>
<text x="272" y="80" font-size="11.5" fill="#111111">-benz : Car</text>
<text x="272" y="95" font-size="11.5" fill="#111111">-fordFactory : CarFactory</text>
<text x="272" y="108" font-size="11.5" fill="#111111">-benzFactory : CarFactory</text>
<text x="272" y="129" font-size="11.5" fill="#111111">+main() : void</text>
<rect x="560" y="30" width="165" height="82" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="560" y1="68" x2="725" y2="68" stroke="#111111" stroke-width="1.2"/>
<line x1="560" y1="82" x2="725" y2="82" stroke="#111111" stroke-width="1.2"/>
<text x="642" y="47" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="642" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">CarFactory</text>
<text x="572" y="100" font-size="12" fill="#111111">+Factory() : Car</text>
<line x1="260" y1="70" x2="182" y2="70" stroke="#111111" stroke-width="1.4" marker-end="url(#fm10-arrow)"/>
<line x1="490" y1="70" x2="558" y2="70" stroke="#111111" stroke-width="1.4" marker-end="url(#fm10-arrow)"/>
<rect x="24" y="210" width="120" height="58" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="238" x2="144" y2="238" stroke="#111111" stroke-width="1.2"/>
<text x="84" y="229" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Benz</text>
<rect x="176" y="210" width="120" height="58" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="176" y1="238" x2="296" y2="238" stroke="#111111" stroke-width="1.2"/>
<text x="236" y="229" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Ford</text>
<rect x="415" y="205" width="145" height="68" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="415" y1="232" x2="560" y2="232" stroke="#111111" stroke-width="1.2"/>
<line x1="415" y1="245" x2="560" y2="245" stroke="#111111" stroke-width="1.2"/>
<text x="487" y="223" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">FordFactory</text>
<text x="427" y="263" font-size="11.5" fill="#111111">+Factory() : Car</text>
<rect x="590" y="205" width="145" height="68" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="590" y1="232" x2="735" y2="232" stroke="#111111" stroke-width="1.2"/>
<line x1="590" y1="245" x2="735" y2="245" stroke="#111111" stroke-width="1.2"/>
<text x="662" y="223" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">BenzFactory</text>
<text x="602" y="263" font-size="11.5" fill="#111111">+Factory() : Car</text>
<polyline points="84,210 84,158 110,158 110,108" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm10-impl)"/>
<polyline points="236,210 236,158 110,158 110,108" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
<polyline points="487,205 487,158 642,158 642,114" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm10-impl)"/>
<polyline points="662,205 662,158 642,158 642,114" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
<polyline points="487,273 487,298 236,298 236,270" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm10-arrow)"/>
<polyline points="662,273 662,324 84,324 84,270" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm10-arrow)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Car.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public interface Car {
    void drive();
}</code></pre>

<p class="ep-file">2. CarFactory.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public interface CarFactory {
    Car factory();
}</code></pre>

<p class="ep-file">3. Ford.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class Ford implements Car {

    public Ford() {
        System.out.println("生产一辆 Ford 汽车");
    }

    public void drive() {
        System.out.println("驾驶 Ford 汽车行驶中...");
    }
}</code></pre>

<p class="ep-file">4. Benz.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class Benz implements Car {

    public Benz() {
        System.out.println("生产一辆 Benz 汽车");
    }

    public void drive() {
        System.out.println("驾驶 Benz 汽车行驶中...");
    }
}</code></pre>

<p class="ep-file">5. FordFactory.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class FordFactory implements CarFactory {

    public Car factory() {
        return new Ford();
    }
}</code></pre>

<p class="ep-file">6. BenzFactory.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class BenzFactory implements CarFactory {

    public Car factory() {
        return new Benz();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class Client {

    public static void main(String[] args) {
        CarFactory fordFactory = new FordFactory();
        Car ford = fordFactory.factory();
        ford.drive();

        CarFactory benzFactory = new BenzFactory();
        Car benz = benzFactory.factory();
        benz.drive();
    }
}</code></pre>

</div>

### 解析

- **考情定位**：创建型模式 · **P0 头号压轴重点**（教材 P195–P197，图 8-9 / 图 8-10）。
- **核心定义**：定义一个用于创建对象的接口或者抽象类，让实现该接口的类或者抽象类的子类具体决定实例化哪一个产品类。针对**一个产品等级结构**。
- **原书细节提示**：教材图 8-10 中工厂方法写作大写 `+Factory() : Car`，P196 代码中写作小写 `factory()`，答题时只要接口与各具体工厂实现类保持大小写一致即可。

#### 原书通用结构图对照（图 8-9，P195）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>图 8-9 工厂方法设计模式（标准结构图，P195）</span>
    <span class="arch-badge-super" style="padding:2px 8px;border-radius:999px;font-size:11px;border:1px solid;">必背结构</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 600 280" width="560" height="260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="fm9-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/>
        </marker>
        <marker id="fm9-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/>
        </marker>
      </defs>
      <rect x="60" y="30" width="160" height="72" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
      <line x1="60" y1="68" x2="220" y2="68" stroke="#111111" stroke-width="1.2"/>
      <line x1="60" y1="84" x2="220" y2="84" stroke="#111111" stroke-width="1.2"/>
      <text x="140" y="47" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
      <text x="140" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Product</text>
      <rect x="350" y="30" width="190" height="82" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
      <line x1="350" y1="68" x2="540" y2="68" stroke="#111111" stroke-width="1.2"/>
      <line x1="350" y1="82" x2="540" y2="82" stroke="#111111" stroke-width="1.2"/>
      <text x="445" y="47" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
      <text x="445" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Creator</text>
      <text x="362" y="100" font-size="12" fill="#111111">+FactoryMethod()</text>
      <rect x="60" y="185" width="160" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <line x1="60" y1="213" x2="220" y2="213" stroke="#111111" stroke-width="1.2"/>
      <line x1="60" y1="229" x2="220" y2="229" stroke="#111111" stroke-width="1.2"/>
      <text x="140" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">ConcreteProduct</text>
      <rect x="350" y="180" width="190" height="72" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
      <line x1="350" y1="208" x2="540" y2="208" stroke="#111111" stroke-width="1.2"/>
      <line x1="350" y1="222" x2="540" y2="222" stroke="#111111" stroke-width="1.2"/>
      <text x="445" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">ConcreteCreator</text>
      <text x="362" y="240" font-size="12" fill="#111111">+FactoryMethod()</text>
      <line x1="140" y1="185" x2="140" y2="103" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm9-impl)"/>
      <line x1="445" y1="180" x2="445" y2="113" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm9-impl)"/>
      <line x1="350" y1="216" x2="222" y2="216" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm9-dep)"/>
    </svg>
  </div>
  <div class="arch-diagram-note">2×2 网格布局：虚线空心三角表示<strong>实现</strong>接口，虚线开口箭头表示<strong>依赖（创建）</strong>具体产品；图 8-10 角色映射为 <code>Product</code>→<code>Car</code>、<code>Creator</code>→<code>CarFactory</code>。</div>
</div>

#### 预期控制台输出

```text
生产一辆 Ford 汽车
驾驶 Ford 汽车行驶中...
生产一辆 Benz 汽车
驾驶 Benz 汽车行驶中...
```

#### 5 个考试采分点

<div class="score-grid">
  <div class="score-item">
    <div class="score-item-head">采分点 1 · 抽象产品（Car）</div>
    <div class="score-item-desc">正确定义 <code>interface Car</code>（或抽象类），声明产品公共行为，不绑定任何具体品牌。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 2 · 抽象工厂（CarFactory）</div>
    <div class="score-item-desc">定义 <code>interface CarFactory</code>，核心工厂方法返回类型必须是<strong>抽象产品 <code>Car</code></strong>，不可返回具体类。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 3 · 具体产品（Ford/Benz/…）</div>
    <div class="score-item-desc">每个具体品牌 <code>implements Car</code> 并实现方法，题目有几个产品就必须写齐几个类。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 4 · 具体工厂重写工厂方法</div>
    <div class="score-item-desc">每个具体工厂 <code>implements CarFactory</code>，在 <code>factory()</code> 中 <code>return new Xxx();</code> 一一对应。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 5 · Client 面向抽象调用</div>
    <div class="score-item-desc"><code>Client.java</code> 含 <code>main</code>，用 <code>CarFactory</code> 和 <code>Car</code> 抽象引用接收实例并调用，禁止直接 <code>new Ford()</code>。</div>
  </div>
</div>

---

## 例题 2：4 工厂变体实战（扩展 `BMW` 与 `Audi`）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 2</span>工厂方法变体实战 —— 4 工厂扩展（新增 BMW 与 Audi）</div>
<p><strong>【题目】</strong>在例题 1 汽车工厂系统基础上，现需扩展支持宝马（<code>BMW</code>）与奥迪（<code>Audi</code>）两个新品牌，共形成 4 个具体工厂。要求严格遵守开闭原则（OCP），<strong>不修改</strong>原有 <code>Car</code>、<code>CarFactory</code>、<code>Ford</code>、<code>Benz</code>、<code>FordFactory</code>、<code>BenzFactory</code> 源码。请画出 4 工厂扩展 UML 类图，并给出新增具体产品类、具体工厂类以及支持 4 工厂统一调度的完整 <code>Client.java</code>。</p>
<div class="ep-svg-box"><svg viewBox="0 0 820 382" width="780" height="363" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="工厂方法 4 工厂扩展 UML 类图（新增 BMW 与 Audi）">
<defs>
<marker id="fm4-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fm4-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="116" y="18" width="150" height="74" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="116" y1="54" x2="266" y2="54" stroke="#111111" stroke-width="1.2"/>
<line x1="116" y1="68" x2="266" y2="68" stroke="#111111" stroke-width="1.2"/>
<text x="191" y="34" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="191" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Car</text>
<text x="128" y="84" font-size="11.5" fill="#111111">+drive() : void</text>
<rect x="318" y="18" width="150" height="74" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="318" y1="46" x2="468" y2="46" stroke="#111111" stroke-width="1.2"/>
<line x1="318" y1="60" x2="468" y2="60" stroke="#111111" stroke-width="1.2"/>
<text x="393" y="37" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Client</text>
<text x="330" y="79" font-size="11.5" fill="#111111">+main() : void</text>
<rect x="520" y="18" width="170" height="74" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="520" y1="54" x2="690" y2="54" stroke="#111111" stroke-width="1.2"/>
<line x1="520" y1="68" x2="690" y2="68" stroke="#111111" stroke-width="1.2"/>
<text x="605" y="34" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="605" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">CarFactory</text>
<text x="532" y="84" font-size="11.5" fill="#111111">+factory() : Car</text>
<line x1="318" y1="55" x2="268" y2="55" stroke="#111111" stroke-width="1.4" marker-end="url(#fm4-arrow)"/>
<line x1="468" y1="55" x2="518" y2="55" stroke="#111111" stroke-width="1.4" marker-end="url(#fm4-arrow)"/>
<rect x="16" y="170" width="80" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="16" y1="198" x2="96" y2="198" stroke="#111111" stroke-width="1.2"/>
<text x="56" y="189" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Audi</text>
<text x="24" y="220" font-size="11" fill="#111111">+drive()</text>
<rect x="106" y="170" width="80" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="106" y1="198" x2="186" y2="198" stroke="#111111" stroke-width="1.2"/>
<text x="146" y="189" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">BMW</text>
<text x="114" y="220" font-size="11" fill="#111111">+drive()</text>
<rect x="196" y="170" width="80" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="196" y1="198" x2="276" y2="198" stroke="#111111" stroke-width="1.2"/>
<text x="236" y="189" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Benz</text>
<text x="204" y="220" font-size="11" fill="#111111">+drive()</text>
<rect x="286" y="170" width="80" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="286" y1="198" x2="366" y2="198" stroke="#111111" stroke-width="1.2"/>
<text x="326" y="189" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Ford</text>
<text x="294" y="220" font-size="11" fill="#111111">+drive()</text>
<rect x="406" y="170" width="92" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="406" y1="198" x2="498" y2="198" stroke="#111111" stroke-width="1.2"/>
<text x="452" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">FordFactory</text>
<text x="415" y="220" font-size="11" fill="#111111">+factory()</text>
<rect x="508" y="170" width="92" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="508" y1="198" x2="600" y2="198" stroke="#111111" stroke-width="1.2"/>
<text x="554" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">BenzFactory</text>
<text x="517" y="220" font-size="11" fill="#111111">+factory()</text>
<rect x="610" y="170" width="92" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="610" y1="198" x2="702" y2="198" stroke="#111111" stroke-width="1.2"/>
<text x="656" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">BMWFactory</text>
<text x="619" y="220" font-size="11" fill="#111111">+factory()</text>
<rect x="712" y="170" width="92" height="62" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="712" y1="198" x2="804" y2="198" stroke="#111111" stroke-width="1.2"/>
<text x="758" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="#111111">AudiFactory</text>
<text x="721" y="220" font-size="11" fill="#111111">+factory()</text>
<line x1="56" y1="170" x2="56" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="146" y1="170" x2="146" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="236" y1="170" x2="236" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="326" y1="170" x2="326" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="56" y1="132" x2="326" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="191" y1="132" x2="191" y2="94" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm4-impl)"/>
<line x1="452" y1="170" x2="452" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="554" y1="170" x2="554" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="656" y1="170" x2="656" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="758" y1="170" x2="758" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="452" y1="132" x2="758" y2="132" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="605" y1="132" x2="605" y2="94" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm4-impl)"/>
<polyline points="452,232 452,264 326,264 326,234" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#fm4-arrow)"/>
<polyline points="554,232 554,290 236,290 236,234" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#fm4-arrow)"/>
<polyline points="656,232 656,316 146,316 146,234" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#fm4-arrow)"/>
<polyline points="758,232 758,342 56,342 56,234" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4" marker-end="url(#fm4-arrow)"/>
<text x="410" y="370" text-anchor="middle" class="ep-sub">新增 BMW/BMWFactory 与 Audi/AudiFactory 成对扩展，原有 6 个类零修改</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. BMW.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class BMW implements Car {

    public BMW() {
        System.out.println("生产一辆 BMW 汽车");
    }

    public void drive() {
        System.out.println("驾驶 BMW 汽车行驶中...");
    }
}</code></pre>

<p class="ep-file">2. BMWFactory.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class BMWFactory implements CarFactory {

    public Car factory() {
        return new BMW();
    }
}</code></pre>

<p class="ep-file">3. Audi.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class Audi implements Car {

    public Audi() {
        System.out.println("生产一辆 Audi 汽车");
    }

    public void drive() {
        System.out.println("驾驶 Audi 汽车行驶中...");
    }
}</code></pre>

<p class="ep-file">4. AudiFactory.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class AudiFactory implements CarFactory {

    public Car factory() {
        return new Audi();
    }
}</code></pre>

<p class="ep-file">5. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.factoryMethod;

public class Client {

    public static void main(String[] args) {
        CarFactory[] factories = new CarFactory[] {
            new FordFactory(),
            new BenzFactory(),
            new BMWFactory(),
            new AudiFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Car car = factories[i].factory();
            car.drive();
        }
    }
}</code></pre>

<p class="ep-foot">注：本变体直接复用例题 1 的 <code>Car.java</code>、<code>CarFactory.java</code>、<code>Ford.java</code>、<code>Benz.java</code>、<code>FordFactory.java</code>、<code>BenzFactory.java</code>，原有类一行无需修改。</p>
</div>

### 解析

#### 4 工厂变体预期控制台输出

```text
生产一辆 Ford 汽车
驾驶 Ford 汽车行驶中...
生产一辆 Benz 汽车
驾驶 Benz 汽车行驶中...
生产一辆 BMW 汽车
驾驶 BMW 汽车行驶中...
生产一辆 Audi 汽车
驾驶 Audi 汽车行驶中...
```

- **变体命题规律**：考试常将 2 个品牌扩展为 **3–4 个具体工厂**（如再增加 `BMW`、`Audi`）。每增加一个新产品，只需**成对新增**一个具体产品类（`implements Car`）和一个具体工厂类（`implements CarFactory`），原有工厂与产品类零修改，完美符合**开闭原则（OCP）**。
- **多态数组写法**：在 `Client.java` 中使用 `CarFactory[] factories` 数组统一存放各具体工厂实例并循环调用 `factory()` 与 `drive()`，既简洁又能清晰展示「面向抽象编程」。
