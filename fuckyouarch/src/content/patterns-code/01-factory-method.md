---
title: 01 · 工厂方法模式（Factory Method）
desc: 头号压轴必考：原书图 8-9/8-10 汽车工厂标准版 + 4 工厂变体实战 + 完整 Client.java 与 5 个采分点拆解
order: 1
tags: ["超重要", "Java", "重点"]
---

> **考情定位**：创建型模式 · **P0 头号压轴重点**（教材 P195–P197，图 8-9 / 图 8-10）。
> **核心定义**：定义一个用于创建对象的接口或者抽象类，让实现该接口的类或者抽象类的子类具体决定实例化哪一个产品类。针对**一个产品等级结构**。

---

## 一、原书标准结构图与示例图（严格还原教材）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>图 8-9 工厂方法设计模式（标准结构图，P195）</span>
    <span class="arch-badge-super" style="padding:2px 8px;border-radius:999px;font-size:11px;border:1px solid;">必背结构</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 600 280" width="560" height="260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="fm-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
        <marker id="fm-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <polyline points="1,1 9,5 1,9" fill="none" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
      </defs>
      <!-- Product interface -->
      <rect x="60" y="30" width="160" height="72" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="60" y1="68" x2="220" y2="68" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="60" y1="84" x2="220" y2="84" stroke="#1e293b" stroke-width="1.2"/>
      <text x="140" y="47" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="140" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Product</text>
      <!-- Creator interface -->
      <rect x="350" y="30" width="190" height="82" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="350" y1="68" x2="540" y2="68" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="350" y1="82" x2="540" y2="82" stroke="#1e293b" stroke-width="1.2"/>
      <text x="445" y="47" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="445" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Creator</text>
      <text x="362" y="100" font-size="12" fill="#0f172a">+FactoryMethod()</text>
      <!-- ConcreteProduct -->
      <rect x="60" y="185" width="160" height="62" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="60" y1="213" x2="220" y2="213" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="60" y1="229" x2="220" y2="229" stroke="#1e293b" stroke-width="1.2"/>
      <text x="140" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ConcreteProduct</text>
      <!-- ConcreteCreator -->
      <rect x="350" y="180" width="190" height="72" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="350" y1="208" x2="540" y2="208" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="350" y1="222" x2="540" y2="222" stroke="#1e293b" stroke-width="1.2"/>
      <text x="445" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ConcreteCreator</text>
      <text x="362" y="240" font-size="12" fill="#0f172a">+FactoryMethod()</text>
      <!-- Implements lines -->
      <line x1="140" y1="185" x2="140" y2="103" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm-impl)"/>
      <line x1="445" y1="180" x2="445" y2="113" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm-impl)"/>
      <!-- Dependency line -->
      <line x1="350" y1="216" x2="222" y2="216" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm-dep)"/>
    </svg>
  </div>
  <div class="arch-diagram-note">2×2 网格布局：虚线空心三角表示<strong>实现</strong>接口，虚线开口箭头表示<strong>依赖（创建）</strong>具体产品</div>
</div>

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>图 8-10 工厂方法设计模式示例（汽车工厂，P196）</span>
    <span class="arch-badge-key" style="padding:2px 8px;border-radius:999px;font-size:11px;border:1px solid;">原书示例</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 760 350" width="720" height="330" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="fm2-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
        <marker id="fm2-arrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <polyline points="1,1 9,5 1,9" fill="none" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
      </defs>
      <!-- Top row: Car -->
      <rect x="40" y="34" width="140" height="72" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="40" y1="70" x2="180" y2="70" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="40" y1="86" x2="180" y2="86" stroke="#1e293b" stroke-width="1.2"/>
      <text x="110" y="50" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="110" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Car</text>
      <!-- Top row: Client -->
      <rect x="260" y="20" width="230" height="118" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
      <line x1="260" y1="48" x2="490" y2="48" stroke="#d97706" stroke-width="1.2"/>
      <line x1="260" y1="112" x2="490" y2="112" stroke="#d97706" stroke-width="1.2"/>
      <text x="375" y="39" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Client</text>
      <text x="272" y="65" font-size="11.5" fill="#1e293b">-ford : Car</text>
      <text x="272" y="80" font-size="11.5" fill="#1e293b">-benz : Car</text>
      <text x="272" y="95" font-size="11.5" fill="#1e293b">-fordFactory : CarFactory</text>
      <text x="272" y="108" font-size="11.5" fill="#1e293b">-benzFactory : CarFactory</text>
      <text x="272" y="129" font-size="11.5" fill="#0f172a">+main() : void</text>
      <!-- Top row: CarFactory -->
      <rect x="560" y="30" width="165" height="82" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="560" y1="68" x2="725" y2="68" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="560" y1="82" x2="725" y2="82" stroke="#1e293b" stroke-width="1.2"/>
      <text x="642" y="47" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="642" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">CarFactory</text>
      <text x="572" y="100" font-size="12" fill="#0f172a">+Factory() : Car</text>
      <!-- Associations from Client -->
      <line x1="260" y1="70" x2="182" y2="70" stroke="#1e293b" stroke-width="1.4" marker-end="url(#fm2-arrow)"/>
      <line x1="490" y1="70" x2="558" y2="70" stroke="#1e293b" stroke-width="1.4" marker-end="url(#fm2-arrow)"/>
      <!-- Bottom row: Benz, Ford, FordFactory, BenzFactory -->
      <rect x="24" y="210" width="120" height="58" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="24" y1="238" x2="144" y2="238" stroke="#1e293b" stroke-width="1.2"/>
      <text x="84" y="229" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Benz</text>
      <rect x="176" y="210" width="120" height="58" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="176" y1="238" x2="296" y2="238" stroke="#1e293b" stroke-width="1.2"/>
      <text x="236" y="229" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Ford</text>
      <rect x="415" y="205" width="145" height="68" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="415" y1="232" x2="560" y2="232" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="415" y1="245" x2="560" y2="245" stroke="#1e293b" stroke-width="1.2"/>
      <text x="487" y="223" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">FordFactory</text>
      <text x="427" y="263" font-size="11.5" fill="#0f172a">+Factory() : Car</text>
      <rect x="590" y="205" width="145" height="68" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="590" y1="232" x2="735" y2="232" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="590" y1="245" x2="735" y2="245" stroke="#1e293b" stroke-width="1.2"/>
      <text x="662" y="223" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">BenzFactory</text>
      <text x="602" y="263" font-size="11.5" fill="#0f172a">+Factory() : Car</text>
      <!-- Realization lines -->
      <polyline points="84,210 84,158 110,158 110,108" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm2-impl)"/>
      <polyline points="236,210 236,158 110,158 110,108" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <polyline points="487,205 487,158 642,158 642,114" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm2-impl)"/>
      <polyline points="662,205 662,158 642,158 642,114" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <!-- Dependency polylines at bottom -->
      <polyline points="487,273 487,298 236,298 236,270" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm2-arrow)"/>
      <polyline points="662,273 662,324 84,324 84,270" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#fm2-arrow)"/>
    </svg>
  </div>
  <div class="arch-diagram-note">注：教材图 8-10 中工厂方法写作大写 <code>+Factory() : Car</code>，P196 代码中写作小写 <code>factory()</code>，答题时接口与实现类保持大小写一致即可。</div>
</div>

---

## 二、原书案例题干

> 某汽车制造系统需要生产不同品牌的汽车（如福特 `Ford`、奔驰 `Benz`）。请使用**工厂方法模式**设计该系统，使得新增汽车品牌时无需修改原有工厂代码和客户端核心调度逻辑，只需扩展对应的具体产品类与具体工厂类，符合开闭原则（OCP）。请画出 UML 类图并给出包含 `Client` 客户端类的完整 Java 实现。

---

## 三、完整标准版 Java 实现（2 个工厂：`Ford` / `Benz`）

严格遵循 `com.niufish.pattern.factoryMethod` 编码规范，每个角色独立一个类文件：

```java title=Car.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 Car.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 抽象产品角色：工厂方法模式所创建的汽车对象的共同接口
 * <p>
 * <a href="Car.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface Car {

    /**
     * 展示汽车品牌信息或驾驶行为
     */
    void drive();
}
```

```java title=CarFactory.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 CarFactory.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 抽象工厂角色：任何在模式中创建的汽车工厂类必须实现这个接口
 * <p>
 * <a href="CarFactory.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface CarFactory {

    /**
     * 工厂方法
     * @return 抽象的汽车产品
     */
    Car factory();
}
```

```java title=Ford.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 Ford.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 具体产品角色：福特汽车
 * <p>
 * <a href="Ford.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Ford implements Car {

    public Ford() {
        System.out.println("生产一辆 Ford 汽车");
    }

    /**
     * @see com.niufish.pattern.factoryMethod.Car#drive()
     */
    public void drive() {
        System.out.println("驾驶 Ford 汽车行驶中...");
    }
}
```

```java title=Benz.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 Benz.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 具体产品角色：奔驰汽车
 * <p>
 * <a href="Benz.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Benz implements Car {

    public Benz() {
        System.out.println("生产一辆 Benz 汽车");
    }

    /**
     * @see com.niufish.pattern.factoryMethod.Car#drive()
     */
    public void drive() {
        System.out.println("驾驶 Benz 汽车行驶中...");
    }
}
```

```java title=FordFactory.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 FordFactory.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 具体工厂角色：福特汽车工厂
 * <p>
 * <a href="FordFactory.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class FordFactory implements CarFactory {

    /**
     * @see com.niufish.pattern.factoryMethod.CarFactory#factory()
     */
    public Car factory() {
        return new Ford();
    }
}
```

```java title=BenzFactory.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 BenzFactory.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 具体工厂角色：奔驰汽车工厂
 * <p>
 * <a href="BenzFactory.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class BenzFactory implements CarFactory {

    /**
     * @see com.niufish.pattern.factoryMethod.CarFactory#factory()
     */
    public Car factory() {
        return new Benz();
    }
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 Client.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 客户端测试类
 * <p>
 * <a href="Client.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Client {

    public static void main(String[] args) {
        CarFactory fordFactory = new FordFactory();
        Car ford = fordFactory.factory();
        ford.drive();

        CarFactory benzFactory = new BenzFactory();
        Car benz = benzFactory.factory();
        benz.drive();
    }
}
```

### 运行输出

```text
生产一辆 Ford 汽车
驾驶 Ford 汽车行驶中...
生产一辆 Benz 汽车
驾驶 Benz 汽车行驶中...
```

---

## 四、加练：3–4 工厂变体实战（扩展 `BMW` 与 `Audi`，共 4 个具体工厂）

考试变体常要求在原有 2 个品牌基础上扩展到 **3–4 个具体工厂**。注意观察：**`Car`、`CarFactory`、`Ford`、`Benz`、`FordFactory`、`BenzFactory` 一行不用改**，只需新增以下类并在 `Client.java` 中通过抽象接口调用即可：

```java title=BMW.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 BMW.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 具体产品角色（扩展）：宝马汽车
 * <p>
 * <a href="BMW.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class BMW implements Car {

    public BMW() {
        System.out.println("生产一辆 BMW 汽车");
    }

    /**
     * @see com.niufish.pattern.factoryMethod.Car#drive()
     */
    public void drive() {
        System.out.println("驾驶 BMW 汽车行驶中...");
    }
}
```

```java title=BMWFactory.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 BMWFactory.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 具体工厂角色（扩展）：宝马汽车工厂
 * <p>
 * <a href="BMWFactory.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class BMWFactory implements CarFactory {

    /**
     * @see com.niufish.pattern.factoryMethod.CarFactory#factory()
     */
    public Car factory() {
        return new BMW();
    }
}
```

```java title=Audi.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 Audi.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 具体产品角色（扩展）：奥迪汽车
 * <p>
 * <a href="Audi.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Audi implements Car {

    public Audi() {
        System.out.println("生产一辆 Audi 汽车");
    }

    /**
     * @see com.niufish.pattern.factoryMethod.Car#drive()
     */
    public void drive() {
        System.out.println("驾驶 Audi 汽车行驶中...");
    }
}
```

```java title=AudiFactory.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 AudiFactory.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 具体工厂角色（扩展）：奥迪汽车工厂
 * <p>
 * <a href="AudiFactory.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class AudiFactory implements CarFactory {

    /**
     * @see com.niufish.pattern.factoryMethod.CarFactory#factory()
     */
    public Car factory() {
        return new Audi();
    }
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.factoryMethod
 *
 * 文件名称 Client.java
 *
 */
package com.niufish.pattern.factoryMethod;

/**
 * 客户端测试类（4 工厂变体实战）
 * <p>
 * <a href="Client.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Client {

    public static void main(String[] args) {
        CarFactory[] factories = new CarFactory[] {
            new FordFactory(),
            new BenzFactory(),
            new BMWFactory(),
            new AudiFactory()
        };

        for (int i = 0; i < factories.length; i++) {
            Car car = factories[i].factory();
            car.drive();
        }
    }
}
```

### 4 工厂变体运行输出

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

---

## 五、5 个考试采分点拆解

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
