---
title: 01 · 工厂方法模式（Factory Method）
desc: 头号压轴必考：原书图 8-10 汽车工厂 + 4 工厂变体 + 20 道分级强化题（15 道标准版 + 5 道变体实战，零注释、省略 package、全含 Client）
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

<pre class="ep-code"><code>public interface Car {
    void drive();
}</code></pre>

<p class="ep-file">2. CarFactory.java</p>

<pre class="ep-code"><code>public interface CarFactory {
    Car factory();
}</code></pre>

<p class="ep-file">3. Ford.java</p>

<pre class="ep-code"><code>public class Ford implements Car {

    public Ford() {
        System.out.println("生产一辆 Ford 汽车");
    }

    public void drive() {
        System.out.println("驾驶 Ford 汽车行驶中...");
    }
}</code></pre>

<p class="ep-file">4. Benz.java</p>

<pre class="ep-code"><code>public class Benz implements Car {

    public Benz() {
        System.out.println("生产一辆 Benz 汽车");
    }

    public void drive() {
        System.out.println("驾驶 Benz 汽车行驶中...");
    }
}</code></pre>

<p class="ep-file">5. FordFactory.java</p>

<pre class="ep-code"><code>public class FordFactory implements CarFactory {

    public Car factory() {
        return new Ford();
    }
}</code></pre>

<p class="ep-file">6. BenzFactory.java</p>

<pre class="ep-code"><code>public class BenzFactory implements CarFactory {

    public Car factory() {
        return new Benz();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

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

<pre class="ep-code"><code>public class BMW implements Car {

    public BMW() {
        System.out.println("生产一辆 BMW 汽车");
    }

    public void drive() {
        System.out.println("驾驶 BMW 汽车行驶中...");
    }
}</code></pre>

<p class="ep-file">2. BMWFactory.java</p>

<pre class="ep-code"><code>public class BMWFactory implements CarFactory {

    public Car factory() {
        return new BMW();
    }
}</code></pre>

<p class="ep-file">3. Audi.java</p>

<pre class="ep-code"><code>public class Audi implements Car {

    public Audi() {
        System.out.println("生产一辆 Audi 汽车");
    }

    public void drive() {
        System.out.println("驾驶 Audi 汽车行驶中...");
    }
}</code></pre>

<p class="ep-file">4. AudiFactory.java</p>

<pre class="ep-code"><code>public class AudiFactory implements CarFactory {

    public Car factory() {
        return new Audi();
    }
}</code></pre>

<p class="ep-file">5. Client.java</p>

<pre class="ep-code"><code>public class Client {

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

---

## 标准版强化题库（例题 3–17，共 15 题 · 考试主考难度）

> **难度定位**：与教材 **Ford / Benz** 汽车工厂完全同级（**2 工厂 · 接口版 · 简洁 `Client`**），大概率就是真实期末试卷难度。全部纯享白底黑字、零注释、省略 `package`、必含 `Client.java`，且已通过 `javac` + `java Client` 实测。

---

### 例题 3：日志记录器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 3 · 标准版</span>工厂方法模式 —— 日志记录器</div>
<p><strong>【题目】</strong>某系统需要支持文件日志（<code>FileLogger</code>）和数据库日志（<code>DatabaseLogger</code>）两种记录方式。请使用<strong>工厂方法模式</strong>设计并画出 UML 类图，给出包含 <code>Client</code> 客户端类的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 784 296" width="760" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LoggerFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp3-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp3-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="80" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="80" y1="58" x2="304" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="80" y1="70" x2="304" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="192" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="192" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Logger</text>
<text x="90" y="88" font-size="11" fill="#111111">+writeLog() : void</text>
<rect x="480" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="480" y1="58" x2="704" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="480" y1="70" x2="704" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="592" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="592" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">LoggerFactory</text>
<text x="490" y="88" font-size="10.8" fill="#111111">+createLogger() : Logger</text>
<rect x="24" y="158" width="158" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="182" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="103" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">FileLogger</text>
<text x="32" y="206" font-size="10" fill="#111111">+writeLog()</text>
<polyline points="103,158 103,128 192,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="424" y="158" width="158" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="424" y1="185" x2="582" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="503" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">FileLoggerFactory</text>
<text x="432" y="208" font-size="9.8" fill="#111111">+createLogger()</text>
<polyline points="503,158 503,128 592,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="202" y="158" width="158" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="202" y1="185" x2="360" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="281" y="176" text-anchor="middle" font-size="9.6" font-weight="700" fill="#111111">DatabaseLogger</text>
<text x="210" y="206" font-size="10" fill="#111111">+writeLog()</text>
<polyline points="281,158 281,128 192,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="602" y="158" width="158" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="602" y1="185" x2="760" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="681" y="176" text-anchor="middle" font-size="8.3" font-weight="700" fill="#111111">DatabaseLoggerFactory</text>
<text x="610" y="208" font-size="9.8" fill="#111111">+createLogger()</text>
<polyline points="681,158 681,128 592,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="192" y1="128" x2="192" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp3-tri)"/>
<line x1="592" y1="128" x2="592" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp3-tri)"/>
<polyline points="503,224 503,242 103,242 103,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp3-dep)"/>
<polyline points="681,224 681,258 281,258 281,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp3-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Logger.java</p>

<pre class="ep-code"><code>public interface Logger {
    void writeLog();
}</code></pre>

<p class="ep-file">2. LoggerFactory.java</p>

<pre class="ep-code"><code>public interface LoggerFactory {
    Logger createLogger();
}</code></pre>

<p class="ep-file">3. FileLogger.java</p>

<pre class="ep-code"><code>public class FileLogger implements Logger {

    public void writeLog() {
        System.out.println("写入日志到文件");
    }
}</code></pre>

<p class="ep-file">4. DatabaseLogger.java</p>

<pre class="ep-code"><code>public class DatabaseLogger implements Logger {

    public void writeLog() {
        System.out.println("写入日志到数据库");
    }
}</code></pre>

<p class="ep-file">5. FileLoggerFactory.java</p>

<pre class="ep-code"><code>public class FileLoggerFactory implements LoggerFactory {

    public Logger createLogger() {
        return new FileLogger();
    }
}</code></pre>

<p class="ep-file">6. DatabaseLoggerFactory.java</p>

<pre class="ep-code"><code>public class DatabaseLoggerFactory implements LoggerFactory {

    public Logger createLogger() {
        return new DatabaseLogger();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        LoggerFactory f1 = new FileLoggerFactory();
        Logger p1 = f1.createLogger();
        p1.writeLog();

        LoggerFactory f2 = new DatabaseLoggerFactory();
        Logger p2 = f2.createLogger();
        p2.writeLog();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：与 <code>Ford/Benz</code> 完全同级的 2 工厂标准题：接口 → 2 具体产品 → 2 具体工厂 → <code>Client</code> 依次调用。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
写入日志到文件
写入日志到数据库
```

---

### 例题 4：图片读取器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 4 · 标准版</span>工厂方法模式 —— 图片读取器</div>
<p><strong>【题目】</strong>某图像浏览器需要读取 JPG（<code>JpgReader</code>）和 PNG（<code>PngReader</code>）两种格式的图片。请使用<strong>工厂方法模式</strong>设计该模块，并给出包含 <code>Client</code> 的完整 Java 代码。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ImageReaderFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp4-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp4-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ImageReader</text>
<text x="68" y="88" font-size="11" fill="#111111">+readImage() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ImageReaderFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+createReader() : ImageReader</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">JpgReader</text>
<text x="32" y="206" font-size="10" fill="#111111">+readImage()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">JpgReaderFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+createReader()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">PngReader</text>
<text x="188" y="206" font-size="10" fill="#111111">+readImage()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">PngReaderFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+createReader()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp4-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp4-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp4-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp4-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. ImageReader.java</p>

<pre class="ep-code"><code>public interface ImageReader {
    void readImage();
}</code></pre>

<p class="ep-file">2. ImageReaderFactory.java</p>

<pre class="ep-code"><code>public interface ImageReaderFactory {
    ImageReader createReader();
}</code></pre>

<p class="ep-file">3. JpgReader.java</p>

<pre class="ep-code"><code>public class JpgReader implements ImageReader {

    public void readImage() {
        System.out.println("读取 JPG 图片");
    }
}</code></pre>

<p class="ep-file">4. PngReader.java</p>

<pre class="ep-code"><code>public class PngReader implements ImageReader {

    public void readImage() {
        System.out.println("读取 PNG 图片");
    }
}</code></pre>

<p class="ep-file">5. JpgReaderFactory.java</p>

<pre class="ep-code"><code>public class JpgReaderFactory implements ImageReaderFactory {

    public ImageReader createReader() {
        return new JpgReader();
    }
}</code></pre>

<p class="ep-file">6. PngReaderFactory.java</p>

<pre class="ep-code"><code>public class PngReaderFactory implements ImageReaderFactory {

    public ImageReader createReader() {
        return new PngReader();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        ImageReaderFactory f1 = new JpgReaderFactory();
        ImageReader p1 = f1.createReader();
        p1.readImage();

        ImageReaderFactory f2 = new PngReaderFactory();
        ImageReader p2 = f2.createReader();
        p2.readImage();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：新增 GIF 等格式时无需修改既有代码，只需增加对应读取器类与工厂类。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
读取 JPG 图片
读取 PNG 图片
```

---

### 例题 5：消息发送器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 5 · 标准版</span>工厂方法模式 —— 消息发送器</div>
<p><strong>【题目】</strong>某通知平台支持电子邮件（<code>EmailSender</code>）和短信（<code>SmsSender</code>）两种发送方式。请使用<strong>工厂方法模式</strong>设计该系统，写出全部接口、实现类及 <code>Client</code> 类。</p>
<div class="ep-svg-box"><svg viewBox="0 0 704 296" width="704" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SenderFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp5-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp5-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="60" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="60" y1="58" x2="284" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="60" y1="70" x2="284" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="172" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="172" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Sender</text>
<text x="70" y="88" font-size="11" fill="#111111">+send() : void</text>
<rect x="420" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="420" y1="58" x2="644" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="420" y1="70" x2="644" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="532" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="532" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">SenderFactory</text>
<text x="430" y="88" font-size="10.8" fill="#111111">+produce() : Sender</text>
<rect x="24" y="158" width="138" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="162" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="93" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">EmailSender</text>
<text x="32" y="206" font-size="10" fill="#111111">+send()</text>
<polyline points="93,158 93,128 172,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="384" y="158" width="138" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="384" y1="185" x2="522" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="453" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">EmailSenderFactory</text>
<text x="392" y="208" font-size="9.8" fill="#111111">+produce()</text>
<polyline points="453,158 453,128 532,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="182" y="158" width="138" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="182" y1="185" x2="320" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="251" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">SmsSender</text>
<text x="190" y="206" font-size="10" fill="#111111">+send()</text>
<polyline points="251,158 251,128 172,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="542" y="158" width="138" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="542" y1="185" x2="680" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="611" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">SmsSenderFactory</text>
<text x="550" y="208" font-size="9.8" fill="#111111">+produce()</text>
<polyline points="611,158 611,128 532,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="172" y1="128" x2="172" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp5-tri)"/>
<line x1="532" y1="128" x2="532" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp5-tri)"/>
<polyline points="453,224 453,242 93,242 93,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp5-dep)"/>
<polyline points="611,224 611,258 251,258 251,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp5-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Sender.java</p>

<pre class="ep-code"><code>public interface Sender {
    void send();
}</code></pre>

<p class="ep-file">2. SenderFactory.java</p>

<pre class="ep-code"><code>public interface SenderFactory {
    Sender produce();
}</code></pre>

<p class="ep-file">3. EmailSender.java</p>

<pre class="ep-code"><code>public class EmailSender implements Sender {

    public void send() {
        System.out.println("发送电子邮件通知");
    }
}</code></pre>

<p class="ep-file">4. SmsSender.java</p>

<pre class="ep-code"><code>public class SmsSender implements Sender {

    public void send() {
        System.out.println("发送短信通知");
    }
}</code></pre>

<p class="ep-file">5. EmailSenderFactory.java</p>

<pre class="ep-code"><code>public class EmailSenderFactory implements SenderFactory {

    public Sender produce() {
        return new EmailSender();
    }
}</code></pre>

<p class="ep-file">6. SmsSenderFactory.java</p>

<pre class="ep-code"><code>public class SmsSenderFactory implements SenderFactory {

    public Sender produce() {
        return new SmsSender();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        SenderFactory f1 = new EmailSenderFactory();
        Sender p1 = f1.produce();
        p1.send();

        SenderFactory f2 = new SmsSenderFactory();
        Sender p2 = f2.produce();
        p2.send();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：工厂方法名可写作 <code>produce()</code> 或 <code>createSender()</code>，保持接口与实现签名一致即可。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
发送电子邮件通知
发送短信通知
```

---

### 例题 6：文档编辑器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 6 · 标准版</span>工厂方法模式 —— 文档编辑器</div>
<p><strong>【题目】</strong>某办公软件支持创建 Word 文档（<code>WordDocument</code>）和 PDF 文档（<code>PdfDocument</code>）。请使用<strong>工厂方法模式</strong>实现文档创建架构，并给出完整的 <code>Client</code> 调用代码。</p>
<div class="ep-svg-box"><svg viewBox="0 0 732 296" width="732" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DocumentFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp6-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp6-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="67" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="67" y1="58" x2="291" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="67" y1="70" x2="291" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="179" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="179" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Document</text>
<text x="77" y="88" font-size="11" fill="#111111">+open() : void</text>
<rect x="441" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="441" y1="58" x2="665" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="441" y1="70" x2="665" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="553" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="553" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">DocumentFactory</text>
<text x="451" y="88" font-size="10.8" fill="#111111">+createDocument() : Document</text>
<rect x="24" y="158" width="145" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="169" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="96" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">WordDocument</text>
<text x="32" y="206" font-size="10" fill="#111111">+open()</text>
<polyline points="96,158 96,128 179,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="398" y="158" width="145" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="398" y1="185" x2="543" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="470" y="176" text-anchor="middle" font-size="8.3" font-weight="700" fill="#111111">WordDocumentFactory</text>
<text x="406" y="208" font-size="9.8" fill="#111111">+createDocument()</text>
<polyline points="470,158 470,128 553,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="189" y="158" width="145" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="189" y1="185" x2="334" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="262" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">PdfDocument</text>
<text x="197" y="206" font-size="10" fill="#111111">+open()</text>
<polyline points="262,158 262,128 179,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="563" y="158" width="145" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="563" y1="185" x2="708" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="636" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">PdfDocumentFactory</text>
<text x="571" y="208" font-size="9.8" fill="#111111">+createDocument()</text>
<polyline points="636,158 636,128 553,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="179" y1="128" x2="179" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp6-tri)"/>
<line x1="553" y1="128" x2="553" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp6-tri)"/>
<polyline points="470,224 470,242 96,242 96,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp6-dep)"/>
<polyline points="636,224 636,258 262,258 262,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp6-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Document.java</p>

<pre class="ep-code"><code>public interface Document {
    void open();
}</code></pre>

<p class="ep-file">2. DocumentFactory.java</p>

<pre class="ep-code"><code>public interface DocumentFactory {
    Document createDocument();
}</code></pre>

<p class="ep-file">3. WordDocument.java</p>

<pre class="ep-code"><code>public class WordDocument implements Document {

    public void open() {
        System.out.println("打开 Word 文档");
    }
}</code></pre>

<p class="ep-file">4. PdfDocument.java</p>

<pre class="ep-code"><code>public class PdfDocument implements Document {

    public void open() {
        System.out.println("打开 PDF 文档");
    }
}</code></pre>

<p class="ep-file">5. WordDocumentFactory.java</p>

<pre class="ep-code"><code>public class WordDocumentFactory implements DocumentFactory {

    public Document createDocument() {
        return new WordDocument();
    }
}</code></pre>

<p class="ep-file">6. PdfDocumentFactory.java</p>

<pre class="ep-code"><code>public class PdfDocumentFactory implements DocumentFactory {

    public Document createDocument() {
        return new PdfDocument();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        DocumentFactory f1 = new WordDocumentFactory();
        Document p1 = f1.createDocument();
        p1.open();

        DocumentFactory f2 = new PdfDocumentFactory();
        Document p2 = f2.createDocument();
        p2.open();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<code>Client</code> 中左侧变量声明必须为接口类型 <code>DocumentFactory</code> 和 <code>Document</code>。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
打开 Word 文档
打开 PDF 文档
```

---

### 例题 7：数据加密器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 7 · 标准版</span>工厂方法模式 —— 数据加密器</div>
<p><strong>【题目】</strong>某安全组件需支持 DES（<code>DesEncryptor</code>）与 AES（<code>AesEncryptor</code>）两种加密算法。请使用<strong>工厂方法模式</strong>进行设计，提供完整 Java 代码与 <code>Client</code> 类。</p>
<div class="ep-svg-box"><svg viewBox="0 0 732 296" width="732" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EncryptorFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp7-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp7-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="67" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="67" y1="58" x2="291" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="67" y1="70" x2="291" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="179" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="179" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Encryptor</text>
<text x="77" y="88" font-size="11" fill="#111111">+encrypt() : void</text>
<rect x="441" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="441" y1="58" x2="665" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="441" y1="70" x2="665" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="553" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="553" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">EncryptorFactory</text>
<text x="451" y="88" font-size="10.8" fill="#111111">+createEncryptor() : Encryptor</text>
<rect x="24" y="158" width="145" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="169" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="96" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">DesEncryptor</text>
<text x="32" y="206" font-size="10" fill="#111111">+encrypt()</text>
<polyline points="96,158 96,128 179,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="398" y="158" width="145" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="398" y1="185" x2="543" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="470" y="176" text-anchor="middle" font-size="8.3" font-weight="700" fill="#111111">DesEncryptorFactory</text>
<text x="406" y="208" font-size="9.8" fill="#111111">+createEncryptor()</text>
<polyline points="470,158 470,128 553,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="189" y="158" width="145" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="189" y1="185" x2="334" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="262" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">AesEncryptor</text>
<text x="197" y="206" font-size="10" fill="#111111">+encrypt()</text>
<polyline points="262,158 262,128 179,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="563" y="158" width="145" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="563" y1="185" x2="708" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="636" y="176" text-anchor="middle" font-size="8.3" font-weight="700" fill="#111111">AesEncryptorFactory</text>
<text x="571" y="208" font-size="9.8" fill="#111111">+createEncryptor()</text>
<polyline points="636,158 636,128 553,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="179" y1="128" x2="179" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp7-tri)"/>
<line x1="553" y1="128" x2="553" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp7-tri)"/>
<polyline points="470,224 470,242 96,242 96,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp7-dep)"/>
<polyline points="636,224 636,258 262,258 262,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp7-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Encryptor.java</p>

<pre class="ep-code"><code>public interface Encryptor {
    void encrypt();
}</code></pre>

<p class="ep-file">2. EncryptorFactory.java</p>

<pre class="ep-code"><code>public interface EncryptorFactory {
    Encryptor createEncryptor();
}</code></pre>

<p class="ep-file">3. DesEncryptor.java</p>

<pre class="ep-code"><code>public class DesEncryptor implements Encryptor {

    public void encrypt() {
        System.out.println("执行 DES 加密");
    }
}</code></pre>

<p class="ep-file">4. AesEncryptor.java</p>

<pre class="ep-code"><code>public class AesEncryptor implements Encryptor {

    public void encrypt() {
        System.out.println("执行 AES 加密");
    }
}</code></pre>

<p class="ep-file">5. DesEncryptorFactory.java</p>

<pre class="ep-code"><code>public class DesEncryptorFactory implements EncryptorFactory {

    public Encryptor createEncryptor() {
        return new DesEncryptor();
    }
}</code></pre>

<p class="ep-file">6. AesEncryptorFactory.java</p>

<pre class="ep-code"><code>public class AesEncryptorFactory implements EncryptorFactory {

    public Encryptor createEncryptor() {
        return new AesEncryptor();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        EncryptorFactory f1 = new DesEncryptorFactory();
        Encryptor p1 = f1.createEncryptor();
        p1.encrypt();

        EncryptorFactory f2 = new AesEncryptorFactory();
        Encryptor p2 = f2.createEncryptor();
        p2.encrypt();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：最标准的考场手写题量：7 个文件，结构清晰一眼看懂。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
执行 DES 加密
执行 AES 加密
```

---

### 例题 8：支付通道（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 8 · 标准版</span>工厂方法模式 —— 支付通道</div>
<p><strong>【题目】</strong>某电商系统接入支付宝（<code>AlipayPayment</code>）和微信支付（<code>WechatPayment</code>）两种支付方式。请使用<strong>工厂方法模式</strong>完成系统设计并编写包含 <code>Client</code> 的完整 Java 程序。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PaymentFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp8-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp8-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Payment</text>
<text x="68" y="88" font-size="11" fill="#111111">+pay() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">PaymentFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+createPayment() : Payment</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">AlipayPayment</text>
<text x="32" y="206" font-size="10" fill="#111111">+pay()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">AlipayFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+createPayment()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">WechatPayment</text>
<text x="188" y="206" font-size="10" fill="#111111">+pay()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">WechatFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+createPayment()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp8-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp8-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp8-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp8-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Payment.java</p>

<pre class="ep-code"><code>public interface Payment {
    void pay();
}</code></pre>

<p class="ep-file">2. PaymentFactory.java</p>

<pre class="ep-code"><code>public interface PaymentFactory {
    Payment createPayment();
}</code></pre>

<p class="ep-file">3. AlipayPayment.java</p>

<pre class="ep-code"><code>public class AlipayPayment implements Payment {

    public void pay() {
        System.out.println("使用支付宝完成支付");
    }
}</code></pre>

<p class="ep-file">4. WechatPayment.java</p>

<pre class="ep-code"><code>public class WechatPayment implements Payment {

    public void pay() {
        System.out.println("使用微信完成支付");
    }
}</code></pre>

<p class="ep-file">5. AlipayFactory.java</p>

<pre class="ep-code"><code>public class AlipayFactory implements PaymentFactory {

    public Payment createPayment() {
        return new AlipayPayment();
    }
}</code></pre>

<p class="ep-file">6. WechatFactory.java</p>

<pre class="ep-code"><code>public class WechatFactory implements PaymentFactory {

    public Payment createPayment() {
        return new WechatPayment();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        PaymentFactory f1 = new AlipayFactory();
        Payment p1 = f1.createPayment();
        p1.pay();

        PaymentFactory f2 = new WechatFactory();
        Payment p2 = f2.createPayment();
        p2.pay();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：工厂类名只要清晰对应产品并在 UML 图中一致即可（如 <code>AlipayFactory</code>）。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
使用支付宝完成支付
使用微信完成支付
```

---

### 例题 9：电视机工厂（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 9 · 标准版</span>工厂方法模式 —— 电视机工厂</div>
<p><strong>【题目】</strong>某家电集团有海尔（<code>HaierTV</code>）与海信（<code>HisenseTV</code>）两条电视机生产线。请使用<strong>工厂方法模式</strong>设计并实现包含 <code>Client</code> 的完整 Java 程序。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TVFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp9-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp9-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Television</text>
<text x="68" y="88" font-size="11" fill="#111111">+play() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">TVFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+produceTV() : Television</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">HaierTV</text>
<text x="32" y="206" font-size="10" fill="#111111">+play()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">HaierTVFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+produceTV()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">HisenseTV</text>
<text x="188" y="206" font-size="10" fill="#111111">+play()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">HisenseTVFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+produceTV()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp9-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp9-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp9-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp9-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Television.java</p>

<pre class="ep-code"><code>public interface Television {
    void play();
}</code></pre>

<p class="ep-file">2. TVFactory.java</p>

<pre class="ep-code"><code>public interface TVFactory {
    Television produceTV();
}</code></pre>

<p class="ep-file">3. HaierTV.java</p>

<pre class="ep-code"><code>public class HaierTV implements Television {

    public void play() {
        System.out.println("海尔电视正在播放");
    }
}</code></pre>

<p class="ep-file">4. HisenseTV.java</p>

<pre class="ep-code"><code>public class HisenseTV implements Television {

    public void play() {
        System.out.println("海信电视正在播放");
    }
}</code></pre>

<p class="ep-file">5. HaierTVFactory.java</p>

<pre class="ep-code"><code>public class HaierTVFactory implements TVFactory {

    public Television produceTV() {
        return new HaierTV();
    }
}</code></pre>

<p class="ep-file">6. HisenseTVFactory.java</p>

<pre class="ep-code"><code>public class HisenseTVFactory implements TVFactory {

    public Television produceTV() {
        return new HisenseTV();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        TVFactory f1 = new HaierTVFactory();
        Television p1 = f1.produceTV();
        p1.play();

        TVFactory f2 = new HisenseTVFactory();
        Television p2 = f2.produceTV();
        p2.play();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：电视机工厂与 <code>Ford/Benz</code> 汽车工厂完全同构，是最典型的期末母题。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
海尔电视正在播放
海信电视正在播放
```

---

### 例题 10：咖啡店制作（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 10 · 标准版</span>工厂方法模式 —— 咖啡店制作</div>
<p><strong>【题目】</strong>某咖啡店提供拿铁（<code>Latte</code>）和美式（<code>Americano</code>）两种咖啡。请使用<strong>工厂方法模式</strong>设计咖啡制作系统并给出包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CoffeeFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp10-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp10-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Coffee</text>
<text x="68" y="88" font-size="11" fill="#111111">+brew() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">CoffeeFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+makeCoffee() : Coffee</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Latte</text>
<text x="32" y="206" font-size="10" fill="#111111">+brew()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">LatteFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+makeCoffee()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Americano</text>
<text x="188" y="206" font-size="10" fill="#111111">+brew()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">AmericanoFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+makeCoffee()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp10-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp10-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp10-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp10-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Coffee.java</p>

<pre class="ep-code"><code>public interface Coffee {
    void brew();
}</code></pre>

<p class="ep-file">2. CoffeeFactory.java</p>

<pre class="ep-code"><code>public interface CoffeeFactory {
    Coffee makeCoffee();
}</code></pre>

<p class="ep-file">3. Latte.java</p>

<pre class="ep-code"><code>public class Latte implements Coffee {

    public void brew() {
        System.out.println("冲泡拿铁咖啡");
    }
}</code></pre>

<p class="ep-file">4. Americano.java</p>

<pre class="ep-code"><code>public class Americano implements Coffee {

    public void brew() {
        System.out.println("冲泡美式咖啡");
    }
}</code></pre>

<p class="ep-file">5. LatteFactory.java</p>

<pre class="ep-code"><code>public class LatteFactory implements CoffeeFactory {

    public Coffee makeCoffee() {
        return new Latte();
    }
}</code></pre>

<p class="ep-file">6. AmericanoFactory.java</p>

<pre class="ep-code"><code>public class AmericanoFactory implements CoffeeFactory {

    public Coffee makeCoffee() {
        return new Americano();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        CoffeeFactory f1 = new LatteFactory();
        Coffee p1 = f1.makeCoffee();
        p1.brew();

        CoffeeFactory f2 = new AmericanoFactory();
        Coffee p2 = f2.makeCoffee();
        p2.brew();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：注意具体工厂返回类型必须声明为抽象产品接口 <code>Coffee</code>，不可写成 <code>Latte</code>。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
冲泡拿铁咖啡
冲泡美式咖啡
```

---

### 例题 11：文件压缩器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 11 · 标准版</span>工厂方法模式 —— 文件压缩器</div>
<p><strong>【题目】</strong>某归档工具支持 ZIP（<code>ZipCompressor</code>）和 RAR（<code>RarCompressor</code>）两种压缩格式。请使用<strong>工厂方法模式</strong>设计该工具并写出包含 <code>Client</code> 的完整 Java 代码。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CompressorFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp11-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp11-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Compressor</text>
<text x="68" y="88" font-size="11" fill="#111111">+compress() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">CompressorFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+createCompressor() : Compressor</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">ZipCompressor</text>
<text x="32" y="206" font-size="10" fill="#111111">+compress()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">ZipFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+createCompressor()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">RarCompressor</text>
<text x="188" y="206" font-size="10" fill="#111111">+compress()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">RarFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+createCompressor()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp11-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp11-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp11-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp11-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Compressor.java</p>

<pre class="ep-code"><code>public interface Compressor {
    void compress();
}</code></pre>

<p class="ep-file">2. CompressorFactory.java</p>

<pre class="ep-code"><code>public interface CompressorFactory {
    Compressor createCompressor();
}</code></pre>

<p class="ep-file">3. ZipCompressor.java</p>

<pre class="ep-code"><code>public class ZipCompressor implements Compressor {

    public void compress() {
        System.out.println("使用 ZIP 格式压缩文件");
    }
}</code></pre>

<p class="ep-file">4. RarCompressor.java</p>

<pre class="ep-code"><code>public class RarCompressor implements Compressor {

    public void compress() {
        System.out.println("使用 RAR 格式压缩文件");
    }
}</code></pre>

<p class="ep-file">5. ZipFactory.java</p>

<pre class="ep-code"><code>public class ZipFactory implements CompressorFactory {

    public Compressor createCompressor() {
        return new ZipCompressor();
    }
}</code></pre>

<p class="ep-file">6. RarFactory.java</p>

<pre class="ep-code"><code>public class RarFactory implements CompressorFactory {

    public Compressor createCompressor() {
        return new RarCompressor();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        CompressorFactory f1 = new ZipFactory();
        Compressor p1 = f1.createCompressor();
        p1.compress();

        CompressorFactory f2 = new RarFactory();
        Compressor p2 = f2.createCompressor();
        p2.compress();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：每个工厂类只负责创建一种产品，严格遵循单一职责原则（SRP）。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
使用 ZIP 格式压缩文件
使用 RAR 格式压缩文件
```

---

### 例题 12：报表导出器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 12 · 标准版</span>工厂方法模式 —— 报表导出器</div>
<p><strong>【题目】</strong>某财务系统需导出 Excel（<code>ExcelReport</code>）和 PDF（<code>PdfReport</code>）两种报表。请使用<strong>工厂方法模式</strong>实现该模块，包含完整的 <code>Client</code> 类。</p>
<div class="ep-svg-box"><svg viewBox="0 0 704 296" width="704" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ReportFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp12-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp12-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="60" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="60" y1="58" x2="284" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="60" y1="70" x2="284" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="172" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="172" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Report</text>
<text x="70" y="88" font-size="11" fill="#111111">+export() : void</text>
<rect x="420" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="420" y1="58" x2="644" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="420" y1="70" x2="644" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="532" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="532" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ReportFactory</text>
<text x="430" y="88" font-size="10.8" fill="#111111">+createReport() : Report</text>
<rect x="24" y="158" width="138" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="162" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="93" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">ExcelReport</text>
<text x="32" y="206" font-size="10" fill="#111111">+export()</text>
<polyline points="93,158 93,128 172,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="384" y="158" width="138" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="384" y1="185" x2="522" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="453" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">ExcelReportFactory</text>
<text x="392" y="208" font-size="9.8" fill="#111111">+createReport()</text>
<polyline points="453,158 453,128 532,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="182" y="158" width="138" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="182" y1="185" x2="320" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="251" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">PdfReport</text>
<text x="190" y="206" font-size="10" fill="#111111">+export()</text>
<polyline points="251,158 251,128 172,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="542" y="158" width="138" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="542" y1="185" x2="680" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="611" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">PdfReportFactory</text>
<text x="550" y="208" font-size="9.8" fill="#111111">+createReport()</text>
<polyline points="611,158 611,128 532,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="172" y1="128" x2="172" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp12-tri)"/>
<line x1="532" y1="128" x2="532" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp12-tri)"/>
<polyline points="453,224 453,242 93,242 93,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp12-dep)"/>
<polyline points="611,224 611,258 251,258 251,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp12-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Report.java</p>

<pre class="ep-code"><code>public interface Report {
    void export();
}</code></pre>

<p class="ep-file">2. ReportFactory.java</p>

<pre class="ep-code"><code>public interface ReportFactory {
    Report createReport();
}</code></pre>

<p class="ep-file">3. ExcelReport.java</p>

<pre class="ep-code"><code>public class ExcelReport implements Report {

    public void export() {
        System.out.println("导出 Excel 报表");
    }
}</code></pre>

<p class="ep-file">4. PdfReport.java</p>

<pre class="ep-code"><code>public class PdfReport implements Report {

    public void export() {
        System.out.println("导出 PDF 报表");
    }
}</code></pre>

<p class="ep-file">5. ExcelReportFactory.java</p>

<pre class="ep-code"><code>public class ExcelReportFactory implements ReportFactory {

    public Report createReport() {
        return new ExcelReport();
    }
}</code></pre>

<p class="ep-file">6. PdfReportFactory.java</p>

<pre class="ep-code"><code>public class PdfReportFactory implements ReportFactory {

    public Report createReport() {
        return new PdfReport();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        ReportFactory f1 = new ExcelReportFactory();
        Report p1 = f1.createReport();
        p1.export();

        ReportFactory f2 = new PdfReportFactory();
        Report p2 = f2.createReport();
        p2.export();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：单一产品等级结构（只有报表）用工厂方法；若需成套导出「报表+图表」则改用抽象工厂。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
导出 Excel 报表
导出 PDF 报表
```

---

### 例题 13：手机工厂（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 13 · 标准版</span>工厂方法模式 —— 手机工厂</div>
<p><strong>【题目】</strong>某手机代工厂为苹果（<code>ApplePhone</code>）与华为（<code>HuaweiPhone</code>）生产手机。请仿照教材 <code>Ford/Benz</code> 汽车工厂，使用<strong>工厂方法模式</strong>给出 UML 图与完整 Java 代码（含 <code>Client</code>）。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PhoneFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp13-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp13-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Phone</text>
<text x="68" y="88" font-size="11" fill="#111111">+call() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">PhoneFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+factory() : Phone</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">ApplePhone</text>
<text x="32" y="206" font-size="10" fill="#111111">+call()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">AppleFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+factory()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">HuaweiPhone</text>
<text x="188" y="206" font-size="10" fill="#111111">+call()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">HuaweiFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+factory()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp13-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp13-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp13-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp13-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Phone.java</p>

<pre class="ep-code"><code>public interface Phone {
    void call();
}</code></pre>

<p class="ep-file">2. PhoneFactory.java</p>

<pre class="ep-code"><code>public interface PhoneFactory {
    Phone factory();
}</code></pre>

<p class="ep-file">3. ApplePhone.java</p>

<pre class="ep-code"><code>public class ApplePhone implements Phone {

    public void call() {
        System.out.println("使用 Apple 手机拨打电话");
    }
}</code></pre>

<p class="ep-file">4. HuaweiPhone.java</p>

<pre class="ep-code"><code>public class HuaweiPhone implements Phone {

    public void call() {
        System.out.println("使用 Huawei 手机拨打电话");
    }
}</code></pre>

<p class="ep-file">5. AppleFactory.java</p>

<pre class="ep-code"><code>public class AppleFactory implements PhoneFactory {

    public Phone factory() {
        return new ApplePhone();
    }
}</code></pre>

<p class="ep-file">6. HuaweiFactory.java</p>

<pre class="ep-code"><code>public class HuaweiFactory implements PhoneFactory {

    public Phone factory() {
        return new HuaweiPhone();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        PhoneFactory f1 = new AppleFactory();
        Phone p1 = f1.factory();
        p1.call();

        PhoneFactory f2 = new HuaweiFactory();
        Phone p2 = f2.factory();
        p2.call();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：直接复刻教材 <code>factory()</code> 命名习惯，在考场上顺手默写最不易拼错。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
使用 Apple 手机拨打电话
使用 Huawei 手机拨打电话
```

---

### 例题 14：空调制造厂（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 14 · 标准版</span>工厂方法模式 —— 空调制造厂</div>
<p><strong>【题目】</strong>某空调厂商提供格力（<code>GreeAC</code>）和美的（<code>MideaAC</code>）两个品牌的空调。请使用<strong>工厂方法模式</strong>设计并编写包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ACFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp14-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp14-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">AirConditioner</text>
<text x="68" y="88" font-size="11" fill="#111111">+cool() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ACFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+produceAC() : AirConditioner</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">GreeAC</text>
<text x="32" y="206" font-size="10" fill="#111111">+cool()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">GreeACFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+produceAC()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">MideaAC</text>
<text x="188" y="206" font-size="10" fill="#111111">+cool()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">MideaACFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+produceAC()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp14-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp14-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp14-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp14-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. AirConditioner.java</p>

<pre class="ep-code"><code>public interface AirConditioner {
    void cool();
}</code></pre>

<p class="ep-file">2. ACFactory.java</p>

<pre class="ep-code"><code>public interface ACFactory {
    AirConditioner produceAC();
}</code></pre>

<p class="ep-file">3. GreeAC.java</p>

<pre class="ep-code"><code>public class GreeAC implements AirConditioner {

    public void cool() {
        System.out.println("格力空调正在制冷");
    }
}</code></pre>

<p class="ep-file">4. MideaAC.java</p>

<pre class="ep-code"><code>public class MideaAC implements AirConditioner {

    public void cool() {
        System.out.println("美的空调正在制冷");
    }
}</code></pre>

<p class="ep-file">5. GreeACFactory.java</p>

<pre class="ep-code"><code>public class GreeACFactory implements ACFactory {

    public AirConditioner produceAC() {
        return new GreeAC();
    }
}</code></pre>

<p class="ep-file">6. MideaACFactory.java</p>

<pre class="ep-code"><code>public class MideaACFactory implements ACFactory {

    public AirConditioner produceAC() {
        return new MideaAC();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        ACFactory f1 = new GreeACFactory();
        AirConditioner p1 = f1.produceAC();
        p1.cool();

        ACFactory f2 = new MideaACFactory();
        AirConditioner p2 = f2.produceAC();
        p2.cool();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：2 品牌 × 1 产品等级 = 标准 7 文件结构，考试主考难度。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
格力空调正在制冷
美的空调正在制冷
```

---

### 例题 15：网络连接器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 15 · 标准版</span>工厂方法模式 —— 网络连接器</div>
<p><strong>【题目】</strong>某网络客户端支持 HTTP（<code>HttpConnection</code>）和 FTP（<code>FtpConnection</code>）两种连接协议。请使用<strong>工厂方法模式</strong>完成类设计与包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ConnectionFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp15-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp15-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Connection</text>
<text x="68" y="88" font-size="11" fill="#111111">+connect() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ConnectionFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+createConnection() : Connection</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="9.6" font-weight="700" fill="#111111">HttpConnection</text>
<text x="32" y="206" font-size="10" fill="#111111">+connect()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">HttpFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+createConnection()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">FtpConnection</text>
<text x="188" y="206" font-size="10" fill="#111111">+connect()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">FtpFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+createConnection()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp15-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp15-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp15-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp15-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Connection.java</p>

<pre class="ep-code"><code>public interface Connection {
    void connect();
}</code></pre>

<p class="ep-file">2. ConnectionFactory.java</p>

<pre class="ep-code"><code>public interface ConnectionFactory {
    Connection createConnection();
}</code></pre>

<p class="ep-file">3. HttpConnection.java</p>

<pre class="ep-code"><code>public class HttpConnection implements Connection {

    public void connect() {
        System.out.println("建立 HTTP 连接");
    }
}</code></pre>

<p class="ep-file">4. FtpConnection.java</p>

<pre class="ep-code"><code>public class FtpConnection implements Connection {

    public void connect() {
        System.out.println("建立 FTP 连接");
    }
}</code></pre>

<p class="ep-file">5. HttpFactory.java</p>

<pre class="ep-code"><code>public class HttpFactory implements ConnectionFactory {

    public Connection createConnection() {
        return new HttpConnection();
    }
}</code></pre>

<p class="ep-file">6. FtpFactory.java</p>

<pre class="ep-code"><code>public class FtpFactory implements ConnectionFactory {

    public Connection createConnection() {
        return new FtpConnection();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        ConnectionFactory f1 = new HttpFactory();
        Connection p1 = f1.createConnection();
        p1.connect();

        ConnectionFactory f2 = new FtpFactory();
        Connection p2 = f2.createConnection();
        p2.connect();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：客户端只面向 <code>ConnectionFactory</code> 与 <code>Connection</code> 接口编程。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
建立 HTTP 连接
建立 FTP 连接
```

---

### 例题 16：图形绘制器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 16 · 标准版</span>工厂方法模式 —— 图形绘制器</div>
<p><strong>【题目】</strong>某绘图程序支持绘制圆形（<code>Circle</code>）和矩形（<code>Rectangle</code>）。请使用<strong>工厂方法模式</strong>设计该程序，给出 UML 类图及包含 <code>Client</code> 的完整 Java 代码。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ShapeFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp16-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp16-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Shape</text>
<text x="68" y="88" font-size="11" fill="#111111">+draw() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ShapeFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+createShape() : Shape</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Circle</text>
<text x="32" y="206" font-size="10" fill="#111111">+draw()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">CircleFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+createShape()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Rectangle</text>
<text x="188" y="206" font-size="10" fill="#111111">+draw()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">RectangleFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+createShape()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp16-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp16-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp16-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp16-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Shape.java</p>

<pre class="ep-code"><code>public interface Shape {
    void draw();
}</code></pre>

<p class="ep-file">2. ShapeFactory.java</p>

<pre class="ep-code"><code>public interface ShapeFactory {
    Shape createShape();
}</code></pre>

<p class="ep-file">3. Circle.java</p>

<pre class="ep-code"><code>public class Circle implements Shape {

    public void draw() {
        System.out.println("绘制圆形");
    }
}</code></pre>

<p class="ep-file">4. Rectangle.java</p>

<pre class="ep-code"><code>public class Rectangle implements Shape {

    public void draw() {
        System.out.println("绘制矩形");
    }
}</code></pre>

<p class="ep-file">5. CircleFactory.java</p>

<pre class="ep-code"><code>public class CircleFactory implements ShapeFactory {

    public Shape createShape() {
        return new Circle();
    }
}</code></pre>

<p class="ep-file">6. RectangleFactory.java</p>

<pre class="ep-code"><code>public class RectangleFactory implements ShapeFactory {

    public Shape createShape() {
        return new Rectangle();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        ShapeFactory f1 = new CircleFactory();
        Shape p1 = f1.createShape();
        p1.draw();

        ShapeFactory f2 = new RectangleFactory();
        Shape p2 = f2.createShape();
        p2.draw();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：最简明的双工厂几何图形例题，适合闭卷 5 分钟速写热身。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
绘制圆形
绘制矩形
```

---

### 例题 17：图表生成器（标准版）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 17 · 标准版</span>工厂方法模式 —— 图表生成器</div>
<p><strong>【题目】</strong>某数据分析工具需生成柱状图（<code>BarChart</code>）和折线图（<code>LineChart</code>）。请使用<strong>工厂方法模式</strong>设计并编写包含 <code>Client</code> 的完整 Java 程序。</p>
<div class="ep-svg-box"><svg viewBox="0 0 696 296" width="696" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ChartFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp17-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp17-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="58" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="58" y1="58" x2="282" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="58" y1="70" x2="282" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="170" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Chart</text>
<text x="68" y="88" font-size="11" fill="#111111">+display() : void</text>
<rect x="414" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="58" x2="638" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="414" y1="70" x2="638" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="526" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="526" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">ChartFactory</text>
<text x="424" y="88" font-size="10.8" fill="#111111">+createChart() : Chart</text>
<rect x="24" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="160" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="92" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">BarChart</text>
<text x="32" y="206" font-size="10" fill="#111111">+display()</text>
<polyline points="92,158 92,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="380" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="185" x2="516" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="448" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">BarChartFactory</text>
<text x="388" y="208" font-size="9.8" fill="#111111">+createChart()</text>
<polyline points="448,158 448,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="180" y="158" width="136" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="180" y1="185" x2="316" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="248" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">LineChart</text>
<text x="188" y="206" font-size="10" fill="#111111">+display()</text>
<polyline points="248,158 248,128 170,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="536" y="158" width="136" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="536" y1="185" x2="672" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="604" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">LineChartFactory</text>
<text x="544" y="208" font-size="9.8" fill="#111111">+createChart()</text>
<polyline points="604,158 604,128 526,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="170" y1="128" x2="170" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp17-tri)"/>
<line x1="526" y1="128" x2="526" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp17-tri)"/>
<polyline points="448,224 448,242 92,242 92,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp17-dep)"/>
<polyline points="604,224 604,258 248,258 248,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp17-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Chart.java</p>

<pre class="ep-code"><code>public interface Chart {
    void display();
}</code></pre>

<p class="ep-file">2. ChartFactory.java</p>

<pre class="ep-code"><code>public interface ChartFactory {
    Chart createChart();
}</code></pre>

<p class="ep-file">3. BarChart.java</p>

<pre class="ep-code"><code>public class BarChart implements Chart {

    public void display() {
        System.out.println("显示柱状图");
    }
}</code></pre>

<p class="ep-file">4. LineChart.java</p>

<pre class="ep-code"><code>public class LineChart implements Chart {

    public void display() {
        System.out.println("显示折线图");
    }
}</code></pre>

<p class="ep-file">5. BarChartFactory.java</p>

<pre class="ep-code"><code>public class BarChartFactory implements ChartFactory {

    public Chart createChart() {
        return new BarChart();
    }
}</code></pre>

<p class="ep-file">6. LineChartFactory.java</p>

<pre class="ep-code"><code>public class LineChartFactory implements ChartFactory {

    public Chart createChart() {
        return new LineChart();
    }
}</code></pre>

<p class="ep-file">7. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        ChartFactory f1 = new BarChartFactory();
        Chart p1 = f1.createChart();
        p1.display();

        ChartFactory f2 = new LineChartFactory();
        Chart p2 = f2.createChart();
        p2.display();
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：将对象创建与显示逻辑分离，后续扩充饼图时对已有类零修改。
- **文件总数**：共 7 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
显示柱状图
显示折线图
```

---

## 变体实战题库（例题 18–22，共 5 题 · 进阶拔高）

> **难度定位**：覆盖 **3 工厂 / 4 工厂数组多态**、**避让 `Object.notify()`**、**抽象类 `extends`**、以及**抽象工厂内嵌业务方法调用工厂方法**五大高频考题变体。

---

### 例题 18：物流运输调度（3 工厂变体）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 18 · 变体实战</span>工厂方法模式 —— 物流运输调度（3 工厂变体）</div>
<p><strong>【题目】</strong>某智慧物流系统在原有基础上扩展至卡车（<code>Truck</code>）、轮船（<code>Ship</code>）和飞机（<code>Plane</code>）三种运输工具。请使用<strong>工厂方法模式</strong>实现 3 工厂变体，并在 <code>Client</code> 中通过工厂数组多态调度。</p>
<div class="ep-svg-box"><svg viewBox="0 0 956 318" width="760" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TransportFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp18-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp18-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="123" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="123" y1="58" x2="347" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="123" y1="70" x2="347" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="235" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="235" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Transport</text>
<text x="133" y="88" font-size="11" fill="#111111">+deliver() : void</text>
<rect x="609" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="609" y1="58" x2="833" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="609" y1="70" x2="833" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="721" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="721" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">TransportFactory</text>
<text x="619" y="88" font-size="10.8" fill="#111111">+createTransport() : Transport</text>
<rect x="24" y="158" width="130" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="154" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="89" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Truck</text>
<text x="32" y="206" font-size="10" fill="#111111">+deliver()</text>
<polyline points="89,158 89,128 235,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="510" y="158" width="130" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="510" y1="185" x2="640" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="575" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">TruckFactory</text>
<text x="518" y="208" font-size="9.8" fill="#111111">+createTransport()</text>
<polyline points="575,158 575,128 721,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="170" y="158" width="130" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="170" y1="185" x2="300" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="235" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Ship</text>
<text x="178" y="206" font-size="10" fill="#111111">+deliver()</text>
<polyline points="235,158 235,128 235,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="656" y="158" width="130" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="656" y1="185" x2="786" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="721" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">ShipFactory</text>
<text x="664" y="208" font-size="9.8" fill="#111111">+createTransport()</text>
<polyline points="721,158 721,128 721,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="316" y="158" width="130" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="316" y1="185" x2="446" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="381" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Plane</text>
<text x="324" y="206" font-size="10" fill="#111111">+deliver()</text>
<polyline points="381,158 381,128 235,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="802" y="158" width="130" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="802" y1="185" x2="932" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="867" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">PlaneFactory</text>
<text x="810" y="208" font-size="9.8" fill="#111111">+createTransport()</text>
<polyline points="867,158 867,128 721,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="235" y1="128" x2="235" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp18-tri)"/>
<line x1="721" y1="128" x2="721" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp18-tri)"/>
<polyline points="575,224 575,242 89,242 89,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp18-dep)"/>
<polyline points="721,224 721,258 235,258 235,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp18-dep)"/>
<polyline points="867,224 867,274 381,274 381,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp18-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Transport.java</p>

<pre class="ep-code"><code>public interface Transport {
    void deliver();
}</code></pre>

<p class="ep-file">2. TransportFactory.java</p>

<pre class="ep-code"><code>public interface TransportFactory {
    Transport createTransport();
}</code></pre>

<p class="ep-file">3. Truck.java</p>

<pre class="ep-code"><code>public class Truck implements Transport {

    public void deliver() {
        System.out.println("使用卡车公路运输");
    }
}</code></pre>

<p class="ep-file">4. Ship.java</p>

<pre class="ep-code"><code>public class Ship implements Transport {

    public void deliver() {
        System.out.println("使用轮船海上运输");
    }
}</code></pre>

<p class="ep-file">5. Plane.java</p>

<pre class="ep-code"><code>public class Plane implements Transport {

    public void deliver() {
        System.out.println("使用飞机航空运输");
    }
}</code></pre>

<p class="ep-file">6. TruckFactory.java</p>

<pre class="ep-code"><code>public class TruckFactory implements TransportFactory {

    public Transport createTransport() {
        return new Truck();
    }
}</code></pre>

<p class="ep-file">7. ShipFactory.java</p>

<pre class="ep-code"><code>public class ShipFactory implements TransportFactory {

    public Transport createTransport() {
        return new Ship();
    }
}</code></pre>

<p class="ep-file">8. PlaneFactory.java</p>

<pre class="ep-code"><code>public class PlaneFactory implements TransportFactory {

    public Transport createTransport() {
        return new Plane();
    }
}</code></pre>

<p class="ep-file">9. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        TransportFactory[] factories = new TransportFactory[] {
            new TruckFactory(),
            new ShipFactory(),
            new PlaneFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Transport item = factories[i].createTransport();
            item.deliver();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 1 · 3 工厂扩展</strong>：共 8 个文件，<code>Client</code> 用 <code>TransportFactory[]</code> 数组循环调用最简洁。
- **文件总数**：共 9 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
使用卡车公路运输
使用轮船海上运输
使用飞机航空运输
```

---

### 例题 19：多渠道告警推送（3 工厂变体 · 避让关键字）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 19 · 变体实战</span>工厂方法模式 —— 多渠道告警推送（3 工厂变体 · 避让关键字）</div>
<p><strong>【题目】</strong>某运维平台支持 App 推送（<code>AppPushNotifier</code>）、邮件推送（<code>EmailNotifier</code>）和微信推送（<code>WechatNotifier</code>）三种告警方式。请使用<strong>工厂方法模式</strong>完成 UML 图与完整 Java 代码（含 <code>Client</code>）。</p>
<div class="ep-svg-box"><svg viewBox="0 0 1046 318" width="760" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NotifierFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp19-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp19-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="146" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="146" y1="58" x2="370" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="146" y1="70" x2="370" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="258" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="258" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Notifier</text>
<text x="156" y="88" font-size="11" fill="#111111">+notifyUser() : void</text>
<rect x="676" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="676" y1="58" x2="900" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="676" y1="70" x2="900" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="788" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="788" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">NotifierFactory</text>
<text x="686" y="88" font-size="10.8" fill="#111111">+createNotifier() : Notifier</text>
<rect x="24" y="158" width="145" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="169" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="96" y="176" text-anchor="middle" font-size="9.6" font-weight="700" fill="#111111">AppPushNotifier</text>
<text x="32" y="206" font-size="10" fill="#111111">+notifyUser()</text>
<polyline points="96,158 96,128 258,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="555" y="158" width="145" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="555" y1="185" x2="700" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="628" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">AppPushFactory</text>
<text x="563" y="208" font-size="9.8" fill="#111111">+createNotifier()</text>
<polyline points="628,158 628,128 788,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="185" y="158" width="145" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="185" y1="185" x2="330" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="258" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">EmailNotifier</text>
<text x="193" y="206" font-size="10" fill="#111111">+notifyUser()</text>
<polyline points="258,158 258,128 258,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="716" y="158" width="145" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="716" y1="185" x2="861" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="788" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">EmailNotifyFactory</text>
<text x="724" y="208" font-size="9.8" fill="#111111">+createNotifier()</text>
<polyline points="788,158 788,128 788,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="346" y="158" width="145" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="346" y1="185" x2="491" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="418" y="176" text-anchor="middle" font-size="9.6" font-weight="700" fill="#111111">WechatNotifier</text>
<text x="354" y="206" font-size="10" fill="#111111">+notifyUser()</text>
<polyline points="418,158 418,128 258,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="877" y="158" width="145" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="877" y1="185" x2="1022" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="950" y="176" text-anchor="middle" font-size="8.3" font-weight="700" fill="#111111">WechatNotifyFactory</text>
<text x="885" y="208" font-size="9.8" fill="#111111">+createNotifier()</text>
<polyline points="950,158 950,128 788,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="258" y1="128" x2="258" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp19-tri)"/>
<line x1="788" y1="128" x2="788" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp19-tri)"/>
<polyline points="628,224 628,242 96,242 96,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp19-dep)"/>
<polyline points="788,224 788,258 258,258 258,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp19-dep)"/>
<polyline points="950,224 950,274 418,274 418,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp19-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Notifier.java</p>

<pre class="ep-code"><code>public interface Notifier {
    void notifyUser();
}</code></pre>

<p class="ep-file">2. NotifierFactory.java</p>

<pre class="ep-code"><code>public interface NotifierFactory {
    Notifier createNotifier();
}</code></pre>

<p class="ep-file">3. AppPushNotifier.java</p>

<pre class="ep-code"><code>public class AppPushNotifier implements Notifier {

    public void notifyUser() {
        System.out.println("发送 App 推送通知");
    }
}</code></pre>

<p class="ep-file">4. EmailNotifier.java</p>

<pre class="ep-code"><code>public class EmailNotifier implements Notifier {

    public void notifyUser() {
        System.out.println("发送邮件告警通知");
    }
}</code></pre>

<p class="ep-file">5. WechatNotifier.java</p>

<pre class="ep-code"><code>public class WechatNotifier implements Notifier {

    public void notifyUser() {
        System.out.println("发送微信告警通知");
    }
}</code></pre>

<p class="ep-file">6. AppPushFactory.java</p>

<pre class="ep-code"><code>public class AppPushFactory implements NotifierFactory {

    public Notifier createNotifier() {
        return new AppPushNotifier();
    }
}</code></pre>

<p class="ep-file">7. EmailNotifyFactory.java</p>

<pre class="ep-code"><code>public class EmailNotifyFactory implements NotifierFactory {

    public Notifier createNotifier() {
        return new EmailNotifier();
    }
}</code></pre>

<p class="ep-file">8. WechatNotifyFactory.java</p>

<pre class="ep-code"><code>public class WechatNotifyFactory implements NotifierFactory {

    public Notifier createNotifier() {
        return new WechatNotifier();
    }
}</code></pre>

<p class="ep-file">9. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        NotifierFactory[] factories = new NotifierFactory[] {
            new AppPushFactory(),
            new EmailNotifyFactory(),
            new WechatNotifyFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Notifier item = factories[i].createNotifier();
            item.notifyUser();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 2 · 避开 <code>Object.notify()</code></strong>：接口方法不可命名为 <code>notify()</code>（与 <code>java.lang.Object.notify()</code> <code>final</code> 方法冲突），此处改为 <code>notifyUser()</code>。
- **文件总数**：共 9 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
发送 App 推送通知
发送邮件告警通知
发送微信告警通知
```

---

### 例题 20：乐器生产线（4 工厂变体）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 20 · 变体实战</span>工厂方法模式 —— 乐器生产线（4 工厂变体）</div>
<p><strong>【题目】</strong>某音乐器材厂需同时管理钢琴（<code>Piano</code>）、吉他（<code>Guitar</code>）、小提琴（<code>Violin</code>）和架子鼓（<code>Drum</code>）四条生产线。请使用<strong>工厂方法模式</strong>实现 4 工厂变体并写出完整 Java 代码（含 <code>Client</code>）。</p>
<div class="ep-svg-box"><svg viewBox="0 0 1128 338" width="760" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="InstrumentFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp20-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp20-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="166" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="166" y1="58" x2="390" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="166" y1="70" x2="390" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="278" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="278" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">Instrument</text>
<text x="176" y="88" font-size="11" fill="#111111">+sound() : void</text>
<rect x="738" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="738" y1="58" x2="962" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="738" y1="70" x2="962" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="850" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;接口&raquo;</text>
<text x="850" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#111111">InstrumentFactory</text>
<text x="748" y="88" font-size="10.8" fill="#111111">+createInstrument() : Instrument</text>
<rect x="24" y="158" width="118" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="142" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="83" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Piano</text>
<text x="32" y="206" font-size="10" fill="#111111">+sound()</text>
<polyline points="83,158 83,128 278,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="596" y="158" width="118" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="596" y1="185" x2="714" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="655" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">PianoFactory</text>
<text x="604" y="208" font-size="9.8" fill="#111111">+createInstrument()</text>
<polyline points="655,158 655,128 850,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="154" y="158" width="118" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="154" y1="185" x2="272" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="213" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Guitar</text>
<text x="162" y="206" font-size="10" fill="#111111">+sound()</text>
<polyline points="213,158 213,128 278,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="726" y="158" width="118" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="726" y1="185" x2="844" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="785" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">GuitarFactory</text>
<text x="734" y="208" font-size="9.8" fill="#111111">+createInstrument()</text>
<polyline points="785,158 785,128 850,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="284" y="158" width="118" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="284" y1="185" x2="402" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="343" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Violin</text>
<text x="292" y="206" font-size="10" fill="#111111">+sound()</text>
<polyline points="343,158 343,128 278,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="856" y="158" width="118" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="856" y1="185" x2="974" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="915" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">ViolinFactory</text>
<text x="864" y="208" font-size="9.8" fill="#111111">+createInstrument()</text>
<polyline points="915,158 915,128 850,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="414" y="158" width="118" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="414" y1="185" x2="532" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="473" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Drum</text>
<text x="422" y="206" font-size="10" fill="#111111">+sound()</text>
<polyline points="473,158 473,128 278,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<rect x="986" y="158" width="118" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="986" y1="185" x2="1104" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="1045" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">DrumFactory</text>
<text x="994" y="208" font-size="9.8" fill="#111111">+createInstrument()</text>
<polyline points="1045,158 1045,128 850,128" fill="none" stroke="#111111" stroke-width="1.3" stroke-dasharray="6,4"/>
<line x1="278" y1="128" x2="278" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp20-tri)"/>
<line x1="850" y1="128" x2="850" y2="104" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fmp20-tri)"/>
<polyline points="655,224 655,242 83,242 83,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp20-dep)"/>
<polyline points="785,224 785,258 213,258 213,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp20-dep)"/>
<polyline points="915,224 915,274 343,274 343,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp20-dep)"/>
<polyline points="1045,224 1045,290 473,290 473,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp20-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Instrument.java</p>

<pre class="ep-code"><code>public interface Instrument {
    void sound();
}</code></pre>

<p class="ep-file">2. InstrumentFactory.java</p>

<pre class="ep-code"><code>public interface InstrumentFactory {
    Instrument createInstrument();
}</code></pre>

<p class="ep-file">3. Piano.java</p>

<pre class="ep-code"><code>public class Piano implements Instrument {

    public void sound() {
        System.out.println("弹奏钢琴发出清脆乐音");
    }
}</code></pre>

<p class="ep-file">4. Guitar.java</p>

<pre class="ep-code"><code>public class Guitar implements Instrument {

    public void sound() {
        System.out.println("拨动吉他发出和弦乐音");
    }
}</code></pre>

<p class="ep-file">5. Violin.java</p>

<pre class="ep-code"><code>public class Violin implements Instrument {

    public void sound() {
        System.out.println("拉动小提琴发出悠扬乐音");
    }
}</code></pre>

<p class="ep-file">6. Drum.java</p>

<pre class="ep-code"><code>public class Drum implements Instrument {

    public void sound() {
        System.out.println("敲击架子鼓发出节奏鼓点");
    }
}</code></pre>

<p class="ep-file">7. PianoFactory.java</p>

<pre class="ep-code"><code>public class PianoFactory implements InstrumentFactory {

    public Instrument createInstrument() {
        return new Piano();
    }
}</code></pre>

<p class="ep-file">8. GuitarFactory.java</p>

<pre class="ep-code"><code>public class GuitarFactory implements InstrumentFactory {

    public Instrument createInstrument() {
        return new Guitar();
    }
}</code></pre>

<p class="ep-file">9. ViolinFactory.java</p>

<pre class="ep-code"><code>public class ViolinFactory implements InstrumentFactory {

    public Instrument createInstrument() {
        return new Violin();
    }
}</code></pre>

<p class="ep-file">10. DrumFactory.java</p>

<pre class="ep-code"><code>public class DrumFactory implements InstrumentFactory {

    public Instrument createInstrument() {
        return new Drum();
    }
}</code></pre>

<p class="ep-file">11. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        InstrumentFactory[] factories = new InstrumentFactory[] {
            new PianoFactory(),
            new GuitarFactory(),
            new ViolinFactory(),
            new DrumFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            Instrument item = factories[i].createInstrument();
            item.sound();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 3 · 4 工厂满配</strong>：共 11 个文件（1 抽象产品 + 1 抽象工厂 + 4 具体产品 + 4 具体工厂 + 1 <code>Client</code>），与录音中提到的 3–4 工厂变体完全一致。
- **文件总数**：共 11 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
弹奏钢琴发出清脆乐音
拨动吉他发出和弦乐音
拉动小提琴发出悠扬乐音
敲击架子鼓发出节奏鼓点
```

---

### 例题 21：游戏角色创建（3 工厂 · 抽象类版）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 21 · 变体实战</span>工厂方法模式 —— 游戏角色创建（3 工厂 · 抽象类版）</div>
<p><strong>【题目】</strong>某 RPG 游戏需要创建战士（<code>Warrior</code>）、法师（<code>Mage</code>）和弓箭手（<code>Archer</code>）三类角色。要求<strong>抽象产品 <code>GameHero</code> 与抽象工厂 <code>HeroFactory</code> 均使用 <code>abstract class</code></strong>。请画出 UML 类图并编写包含 <code>Client</code> 的完整 Java 实现。</p>
<div class="ep-svg-box"><svg viewBox="0 0 956 318" width="760" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HeroFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp21-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp21-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="123" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="123" y1="58" x2="347" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="123" y1="70" x2="347" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="235" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;abstract&raquo;</text>
<text x="235" y="51" text-anchor="middle" font-size="12.5" font-weight="700" font-style="italic" fill="#111111">GameHero</text>
<text x="133" y="88" font-size="11" fill="#111111">+attack() : void</text>
<rect x="609" y="22" width="224" height="80" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="609" y1="58" x2="833" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="609" y1="70" x2="833" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="721" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;abstract&raquo;</text>
<text x="721" y="51" text-anchor="middle" font-size="12.5" font-weight="700" font-style="italic" fill="#111111">HeroFactory</text>
<text x="619" y="88" font-size="10.8" fill="#111111">+createHero() : GameHero</text>
<rect x="24" y="158" width="130" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="185" x2="154" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="89" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Warrior</text>
<text x="32" y="206" font-size="10" fill="#111111">+attack()</text>
<polyline points="89,158 89,128 235,128" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="510" y="158" width="130" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="510" y1="185" x2="640" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="575" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">WarriorFactory</text>
<text x="518" y="208" font-size="9.8" fill="#111111">+createHero()</text>
<polyline points="575,158 575,128 721,128" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="170" y="158" width="130" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="170" y1="185" x2="300" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="235" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Mage</text>
<text x="178" y="206" font-size="10" fill="#111111">+attack()</text>
<polyline points="235,158 235,128 235,128" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="656" y="158" width="130" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="656" y1="185" x2="786" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="721" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">MageFactory</text>
<text x="664" y="208" font-size="9.8" fill="#111111">+createHero()</text>
<polyline points="721,158 721,128 721,128" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="316" y="158" width="130" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="316" y1="185" x2="446" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="381" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">Archer</text>
<text x="324" y="206" font-size="10" fill="#111111">+attack()</text>
<polyline points="381,158 381,128 235,128" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="802" y="158" width="130" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="802" y1="185" x2="932" y2="185" stroke="#111111" stroke-width="1.2"/>
<text x="867" y="176" text-anchor="middle" font-size="10.6" font-weight="700" fill="#111111">ArcherFactory</text>
<text x="810" y="208" font-size="9.8" fill="#111111">+createHero()</text>
<polyline points="867,158 867,128 721,128" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="235" y1="128" x2="235" y2="104" stroke="#111111" stroke-width="1.4" marker-end="url(#fmp21-tri)"/>
<line x1="721" y1="128" x2="721" y2="104" stroke="#111111" stroke-width="1.4" marker-end="url(#fmp21-tri)"/>
<polyline points="575,224 575,242 89,242 89,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp21-dep)"/>
<polyline points="721,224 721,258 235,258 235,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp21-dep)"/>
<polyline points="867,224 867,274 381,274 381,220" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp21-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. GameHero.java</p>

<pre class="ep-code"><code>public abstract class GameHero {
    public abstract void attack();
}</code></pre>

<p class="ep-file">2. HeroFactory.java</p>

<pre class="ep-code"><code>public abstract class HeroFactory {
    public abstract GameHero createHero();
}</code></pre>

<p class="ep-file">3. Warrior.java</p>

<pre class="ep-code"><code>public class Warrior extends GameHero {

    public void attack() {
        System.out.println("战士挥剑近战攻击");
    }
}</code></pre>

<p class="ep-file">4. Mage.java</p>

<pre class="ep-code"><code>public class Mage extends GameHero {

    public void attack() {
        System.out.println("法师释放火球术攻击");
    }
}</code></pre>

<p class="ep-file">5. Archer.java</p>

<pre class="ep-code"><code>public class Archer extends GameHero {

    public void attack() {
        System.out.println("弓箭手拉弓远程射击");
    }
}</code></pre>

<p class="ep-file">6. WarriorFactory.java</p>

<pre class="ep-code"><code>public class WarriorFactory extends HeroFactory {

    public GameHero createHero() {
        return new Warrior();
    }
}</code></pre>

<p class="ep-file">7. MageFactory.java</p>

<pre class="ep-code"><code>public class MageFactory extends HeroFactory {

    public GameHero createHero() {
        return new Mage();
    }
}</code></pre>

<p class="ep-file">8. ArcherFactory.java</p>

<pre class="ep-code"><code>public class ArcherFactory extends HeroFactory {

    public GameHero createHero() {
        return new Archer();
    }
}</code></pre>

<p class="ep-file">9. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        HeroFactory[] factories = new HeroFactory[] {
            new WarriorFactory(),
            new MageFactory(),
            new ArcherFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            GameHero item = factories[i].createHero();
            item.attack();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 4 · 抽象类 <code>extends</code></strong>：UML 连线由接口版的虚线空心三角改为<strong>实线空心三角</strong>，Java 关键字由 <code>implements</code> 改为 <code>extends</code>。
- **文件总数**：共 9 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
战士挥剑近战攻击
法师释放火球术攻击
弓箭手拉弓远程射击
```

---

### 例题 22：汽车保险单（3 工厂 · 抽象类含业务方法）（变体实战）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题 22 · 变体实战</span>工厂方法模式 —— 汽车保险单（3 工厂 · 抽象类含业务方法）</div>
<p><strong>【题目】</strong>某保险公司系统需签发人身险（<code>BodyPolicy</code>）、碰撞险（<code>CollisionPolicy</code>）和综合险（<code>ComprehensivePolicy</code>）。要求抽象工厂 <code>PolicyFactory</code> 为<strong>抽象类</strong>，并提供业务方法 <code>processPolicy()</code> 在内部调用工厂方法 <code>createPolicy()</code> 完成签发与展示。请给出 UML 类图与完整 Java 代码（含 <code>Client</code>）。</p>
<div class="ep-svg-box"><svg viewBox="0 0 1232 318" width="760" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PolicyFactory 工厂方法模式 UML 类图">
<defs>
<marker id="fmp22-tri" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
<marker id="fmp22-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><polyline points="1,1 9,5 1,9" fill="none" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="192" y="22" width="224" height="96" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="192" y1="58" x2="416" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="192" y1="70" x2="416" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="304" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;abstract&raquo;</text>
<text x="304" y="51" text-anchor="middle" font-size="12.5" font-weight="700" font-style="italic" fill="#111111">Policy</text>
<text x="202" y="88" font-size="11" fill="#111111">+showPolicy() : void</text>
<rect x="816" y="22" width="224" height="96" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="816" y1="58" x2="1040" y2="58" stroke="#111111" stroke-width="1.2"/>
<line x1="816" y1="70" x2="1040" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="928" y="36" text-anchor="middle" font-size="10.5" fill="#111111">&laquo;abstract&raquo;</text>
<text x="928" y="51" text-anchor="middle" font-size="12.5" font-weight="700" font-style="italic" fill="#111111">PolicyFactory</text>
<text x="826" y="88" font-size="10.8" fill="#111111">+createPolicy() : Policy</text>
<text x="826" y="105" font-size="10.8" fill="#111111">+processPolicy() : void</text>
<rect x="24" y="172" width="176" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="24" y1="199" x2="200" y2="199" stroke="#111111" stroke-width="1.2"/>
<text x="112" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#111111">BodyPolicy</text>
<text x="32" y="220" font-size="10" fill="#111111">+showPolicy()</text>
<polyline points="112,172 112,144 304,144" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="648" y="172" width="176" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="648" y1="199" x2="824" y2="199" stroke="#111111" stroke-width="1.2"/>
<text x="736" y="190" text-anchor="middle" font-size="9.2" font-weight="700" fill="#111111">BodyPolicyFactory</text>
<text x="656" y="222" font-size="9.8" fill="#111111">+createPolicy()</text>
<polyline points="736,172 736,144 928,144" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="216" y="172" width="176" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="216" y1="199" x2="392" y2="199" stroke="#111111" stroke-width="1.2"/>
<text x="304" y="190" text-anchor="middle" font-size="9.6" font-weight="700" fill="#111111">CollisionPolicy</text>
<text x="224" y="220" font-size="10" fill="#111111">+showPolicy()</text>
<polyline points="304,172 304,144 304,144" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="840" y="172" width="176" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="840" y1="199" x2="1016" y2="199" stroke="#111111" stroke-width="1.2"/>
<text x="928" y="190" text-anchor="middle" font-size="8.3" font-weight="700" fill="#111111">CollisionPolicyFactory</text>
<text x="848" y="222" font-size="9.8" fill="#111111">+createPolicy()</text>
<polyline points="928,172 928,144 928,144" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="408" y="172" width="176" height="60" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="408" y1="199" x2="584" y2="199" stroke="#111111" stroke-width="1.2"/>
<text x="496" y="190" text-anchor="middle" font-size="8.7" font-weight="700" fill="#111111">ComprehensivePolicy</text>
<text x="416" y="220" font-size="10" fill="#111111">+showPolicy()</text>
<polyline points="496,172 496,144 304,144" fill="none" stroke="#111111" stroke-width="1.3"/>
<rect x="1032" y="172" width="176" height="66" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="1032" y1="199" x2="1208" y2="199" stroke="#111111" stroke-width="1.2"/>
<text x="1120" y="190" text-anchor="middle" font-size="8.3" font-weight="700" fill="#111111">ComprehensivePolicyFactory</text>
<text x="1040" y="222" font-size="9.8" fill="#111111">+createPolicy()</text>
<polyline points="1120,172 1120,144 928,144" fill="none" stroke="#111111" stroke-width="1.3"/>
<line x1="304" y1="144" x2="304" y2="120" stroke="#111111" stroke-width="1.4" marker-end="url(#fmp22-tri)"/>
<line x1="928" y1="144" x2="928" y2="120" stroke="#111111" stroke-width="1.4" marker-end="url(#fmp22-tri)"/>
<polyline points="736,238 736,256 112,256 112,234" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp22-dep)"/>
<polyline points="928,238 928,272 304,272 304,234" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp22-dep)"/>
<polyline points="1120,238 1120,288 496,288 496,234" fill="none" stroke="#111111" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#fmp22-dep)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Policy.java</p>

<pre class="ep-code"><code>public abstract class Policy {
    public abstract void showPolicy();
}</code></pre>

<p class="ep-file">2. PolicyFactory.java</p>

<pre class="ep-code"><code>public abstract class PolicyFactory {
    public abstract Policy createPolicy();

    public void processPolicy() {
        Policy item = createPolicy();
        item.showPolicy();
    }
}</code></pre>

<p class="ep-file">3. BodyPolicy.java</p>

<pre class="ep-code"><code>public class BodyPolicy extends Policy {

    public void showPolicy() {
        System.out.println("签发汽车人身保险单");
    }
}</code></pre>

<p class="ep-file">4. CollisionPolicy.java</p>

<pre class="ep-code"><code>public class CollisionPolicy extends Policy {

    public void showPolicy() {
        System.out.println("签发汽车碰撞保险单");
    }
}</code></pre>

<p class="ep-file">5. ComprehensivePolicy.java</p>

<pre class="ep-code"><code>public class ComprehensivePolicy extends Policy {

    public void showPolicy() {
        System.out.println("签发汽车综合保险单");
    }
}</code></pre>

<p class="ep-file">6. BodyPolicyFactory.java</p>

<pre class="ep-code"><code>public class BodyPolicyFactory extends PolicyFactory {

    public Policy createPolicy() {
        return new BodyPolicy();
    }
}</code></pre>

<p class="ep-file">7. CollisionPolicyFactory.java</p>

<pre class="ep-code"><code>public class CollisionPolicyFactory extends PolicyFactory {

    public Policy createPolicy() {
        return new CollisionPolicy();
    }
}</code></pre>

<p class="ep-file">8. ComprehensivePolicyFactory.java</p>

<pre class="ep-code"><code>public class ComprehensivePolicyFactory extends PolicyFactory {

    public Policy createPolicy() {
        return new ComprehensivePolicy();
    }
}</code></pre>

<p class="ep-file">9. Client.java</p>

<pre class="ep-code"><code>public class Client {

    public static void main(String[] args) {
        PolicyFactory[] factories = new PolicyFactory[] {
            new BodyPolicyFactory(),
            new CollisionPolicyFactory(),
            new ComprehensivePolicyFactory()
        };

        for (int i = 0; i &lt; factories.length; i++) {
            factories[i].processPolicy();
        }
    }
}</code></pre>

</div>

#### 解析

- **要点提示**：<strong>变体 5 · 工厂方法 + 模板方法融合</strong>：<code>Client</code> 直接调用 <code>factory.processPolicy()</code>，由抽象工厂内部统一调度 <code>createPolicy()</code> 与后续流程。
- **文件总数**：共 9 个（纯白底黑字零注释、省略 `package`，已含完整 `Client.java`）。

```text
签发汽车人身保险单
签发汽车碰撞保险单
签发汽车综合保险单
```
