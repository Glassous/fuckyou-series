---
title: 02 · 抽象工厂模式（Abstract Factory）
desc: 头号压轴必考：原书图 8-11/8-12 IT 企业产品族标准版 + 3 工厂产品族变体 + 完整 Client.java 与 5 个采分点拆解
order: 2
tags: ["超重要", "Java", "重点"]
---

> **考情定位**：创建型模式 · **P0 头号压轴重点**（教材 P197–P199，图 8-11 / 图 8-12）。
> **核心定义**：提供一个创建一系列相关或相互依赖对象的接口，而无需指定它们具体的类。针对**多个产品等级结构（产品族）**。

:::warning 录音特别强调（极易丢分！）
**抽象工厂压轴题的题干通常不给客户端代码！**
考试作答时，**绝对不能只写接口和工厂类**，必须把类图上画出来的**每一个框（所有抽象产品、具体产品、抽象工厂、具体工厂）、每一个方法，以及自己补全的 `Client.java` 客户端类（含 `main` 方法）全部完整写出来！**
:::

---

## 一、原书标准结构图与示例图（严格还原教材）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>图 8-11 抽象工厂设计模式（标准结构图，P197）</span>
    <span class="arch-badge-super" style="padding:2px 8px;border-radius:999px;font-size:11px;border:1px solid;">必背结构</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 800 390" width="760" height="370" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="af-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
        <marker id="af-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <polyline points="1,1 9,5 1,9" fill="none" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
      </defs>
      <!-- Left top: AbstractProductA -->
      <rect x="135" y="20" width="160" height="58" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="135" y1="56" x2="295" y2="56" stroke="#1e293b" stroke-width="1.2"/>
      <text x="215" y="36" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="215" y="50" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">AbstractProductA</text>
      <!-- ConcreteProductA1 & A2 -->
      <rect x="48" y="120" width="150" height="44" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="123" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">ConcreteProductA1</text>
      <rect x="232" y="120" width="150" height="44" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="307" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">ConcreteProductA2</text>
      <!-- Realization A -->
      <polyline points="123,120 123,98 215,98 215,79" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af-impl)"/>
      <polyline points="307,120 307,98 215,98 215,79" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <!-- Left bottom: AbstractProductB -->
      <rect x="135" y="200" width="160" height="58" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="135" y1="236" x2="295" y2="236" stroke="#1e293b" stroke-width="1.2"/>
      <text x="215" y="216" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="215" y="230" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">AbstractProductB</text>
      <!-- ConcreteProductB1 & B2 -->
      <rect x="48" y="300" width="150" height="44" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="123" y="327" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">ConcreteProductB1</text>
      <rect x="232" y="300" width="150" height="44" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="307" y="327" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">ConcreteProductB2</text>
      <!-- Realization B -->
      <polyline points="123,300 123,278 215,278 215,259" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af-impl)"/>
      <polyline points="307,300 307,278 215,278 215,259" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <!-- Right top: AbstractFactory -->
      <rect x="515" y="20" width="185" height="96" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="515" y1="56" x2="700" y2="56" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="515" y1="68" x2="700" y2="68" stroke="#1e293b" stroke-width="1.2"/>
      <text x="607" y="36" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="607" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">AbstractFactory</text>
      <text x="527" y="88" font-size="12" fill="#0f172a">+createProductA()</text>
      <text x="527" y="106" font-size="12" fill="#0f172a">+createProductB()</text>
      <!-- ConcreteFactory1 & 2 -->
      <rect x="432" y="186" width="160" height="82" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="432" y1="214" x2="592" y2="214" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="432" y1="226" x2="592" y2="226" stroke="#1e293b" stroke-width="1.2"/>
      <text x="512" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">ConcreteFactory1</text>
      <text x="444" y="244" font-size="11.5" fill="#0f172a">+createProductA()</text>
      <text x="444" y="261" font-size="11.5" fill="#0f172a">+createProductB()</text>
      <rect x="616" y="186" width="160" height="82" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="616" y1="214" x2="776" y2="214" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="616" y1="226" x2="776" y2="226" stroke="#1e293b" stroke-width="1.2"/>
      <text x="696" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">ConcreteFactory2</text>
      <text x="628" y="244" font-size="11.5" fill="#0f172a">+createProductA()</text>
      <text x="628" y="261" font-size="11.5" fill="#0f172a">+createProductB()</text>
      <!-- Realization Factory -->
      <polyline points="512,186 512,150 607,150 607,118" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af-impl)"/>
      <polyline points="696,186 696,150 607,150 607,118" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <!-- Dependency: ConcreteFactory1 -> A1, B1 -->
      <polyline points="432,200 412,200 412,10 18,10 18,142 46,142" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af-dep)"/>
      <polyline points="18,142 18,322 46,322" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af-dep)"/>
      <!-- Dependency: ConcreteFactory2 -> A2, B2 -->
      <polyline points="696,268 696,368 307,368 307,346" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af-dep)"/>
      <polyline points="402,368 402,142 384,142" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af-dep)"/>
    </svg>
  </div>
  <div class="arch-diagram-note">左右分区：左侧两个产品等级结构（<code>A</code> / <code>B</code>）上下排列；右侧工厂等级结构。<code>Factory1</code> 创建 <code>A1+B1</code> 产品族，<code>Factory2</code> 创建 <code>A2+B2</code> 产品族。</div>
</div>

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>图 8-12 抽象工厂设计模式示例（IT 企业产品族，P198）</span>
    <span class="arch-badge-key" style="padding:2px 8px;border-radius:999px;font-size:11px;border:1px solid;">原书示例</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 800 390" width="760" height="370" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="af2-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
        <marker id="af2-dep" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto">
          <polyline points="1,1 9,5 1,9" fill="none" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
      </defs>
      <!-- Left top: ToolKit -->
      <rect x="135" y="20" width="160" height="58" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="135" y1="56" x2="295" y2="56" stroke="#1e293b" stroke-width="1.2"/>
      <text x="215" y="36" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="215" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ToolKit</text>
      <!-- VisualStudio & WebSphereStudio -->
      <rect x="48" y="120" width="150" height="44" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="123" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">VisualStudio</text>
      <rect x="232" y="120" width="150" height="44" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="307" y="147" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">WebSphereStudio</text>
      <!-- Realization ToolKit -->
      <polyline points="123,120 123,98 215,98 215,79" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af2-impl)"/>
      <polyline points="307,120 307,98 215,98 215,79" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <!-- Left bottom: DB -->
      <rect x="135" y="200" width="160" height="58" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="135" y1="236" x2="295" y2="236" stroke="#1e293b" stroke-width="1.2"/>
      <text x="215" y="216" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="215" y="230" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">DB</text>
      <!-- SQLServer & DB2 -->
      <rect x="48" y="300" width="150" height="44" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="123" y="327" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">SQLServer</text>
      <rect x="232" y="300" width="150" height="44" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <text x="307" y="327" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">DB2</text>
      <!-- Realization DB -->
      <polyline points="123,300 123,278 215,278 215,259" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af2-impl)"/>
      <polyline points="307,300 307,278 215,278 215,259" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <!-- Right top: Enterprise -->
      <rect x="505" y="20" width="210" height="96" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="505" y1="56" x2="715" y2="56" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="505" y1="68" x2="715" y2="68" stroke="#1e293b" stroke-width="1.2"/>
      <text x="610" y="36" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="610" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Enterprise</text>
      <text x="517" y="88" font-size="11.5" fill="#0f172a">+createToolKit() : ToolKit</text>
      <text x="517" y="106" font-size="11.5" fill="#0f172a">+createDB() : DB</text>
      <!-- Microsoft & IBM -->
      <rect x="424" y="186" width="175" height="82" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="424" y1="214" x2="599" y2="214" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="424" y1="226" x2="599" y2="226" stroke="#1e293b" stroke-width="1.2"/>
      <text x="511" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Microsoft</text>
      <text x="434" y="244" font-size="11" fill="#0f172a">+createToolKit() : ToolKit</text>
      <text x="434" y="261" font-size="11" fill="#0f172a">+createDB() : DB</text>
      <rect x="614" y="186" width="175" height="82" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="614" y1="214" x2="789" y2="214" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="614" y1="226" x2="789" y2="226" stroke="#1e293b" stroke-width="1.2"/>
      <text x="701" y="205" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">IBM</text>
      <text x="624" y="244" font-size="11" fill="#0f172a">+createToolKit() : ToolKit</text>
      <text x="624" y="261" font-size="11" fill="#0f172a">+createDB() : DB</text>
      <!-- Realization Enterprise -->
      <polyline points="511,186 511,150 610,150 610,118" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#af2-impl)"/>
      <polyline points="701,186 701,150 610,150 610,118" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <!-- Dependency: Microsoft -> VisualStudio, SQLServer -->
      <polyline points="424,200 408,200 408,10 18,10 18,142 46,142" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af2-dep)"/>
      <polyline points="18,142 18,322 46,322" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af2-dep)"/>
      <!-- Dependency: IBM -> WebSphereStudio, DB2 -->
      <polyline points="701,268 701,368 307,368 307,346" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af2-dep)"/>
      <polyline points="402,368 402,142 384,142" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#af2-dep)"/>
    </svg>
  </div>
  <div class="arch-diagram-note"><code>Microsoft</code> 配套生产 <code>VisualStudio + SQLServer</code>；<code>IBM</code> 配套生产 <code>WebSphereStudio + DB2</code>。</div>
</div>

---

## 二、原书案例题干

> 某软件研发平台需要为不同 IT 企业提供成套的开发工具集（`ToolKit`）与数据库（`DB`）产品族：其中微软（`Microsoft`）提供 `VisualStudio` 与 `SQLServer`；IBM 提供 `WebSphereStudio` 与 `DB2`。请使用**抽象工厂模式**画出 UML 类图，并按图给出包含**所有接口、具体产品、抽象工厂、具体工厂及 `Client` 客户端类**的完整 Java 代码实现。

---

## 三、完整标准版 Java 实现（`Enterprise` / `Microsoft` / `IBM`）

严格遵循 `com.niufish.pattern.abstractFactory` 编码规范：

```java title=ToolKit.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 ToolKit.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 抽象产品 A：开发工具集接口
 * <p>
 * <a href="ToolKit.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface ToolKit {

    /**
     * 获取工具集描述
     * @return 工具集名称
     */
    String getInfo();
}
```

```java title=DB.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 DB.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 抽象产品 B：数据库产品接口
 * <p>
 * <a href="DB.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface DB {

    /**
     * 获取数据库描述
     * @return 数据库名称
     */
    String getInfo();
}
```

```java title=VisualStudio.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 VisualStudio.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体产品 A1：微软开发工具 VisualStudio
 * <p>
 * <a href="VisualStudio.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class VisualStudio implements ToolKit {

    /**
     * @see com.niufish.pattern.abstractFactory.ToolKit#getInfo()
     */
    public String getInfo() {
        return "Microsoft VisualStudio";
    }

    public String toString() {
        return "VisualStudio";
    }
}
```

```java title=WebSphereStudio.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 WebSphereStudio.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体产品 A2：IBM 开发工具 WebSphereStudio
 * <p>
 * <a href="WebSphereStudio.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class WebSphereStudio implements ToolKit {

    /**
     * @see com.niufish.pattern.abstractFactory.ToolKit#getInfo()
     */
    public String getInfo() {
        return "IBM WebSphereStudio";
    }

    public String toString() {
        return "WebSphereStudio";
    }
}
```

```java title=SQLServer.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 SQLServer.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体产品 B1：微软数据库 SQLServer
 * <p>
 * <a href="SQLServer.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class SQLServer implements DB {

    /**
     * @see com.niufish.pattern.abstractFactory.DB#getInfo()
     */
    public String getInfo() {
        return "Microsoft SQLServer";
    }

    public String toString() {
        return "SQLServer";
    }
}
```

```java title=DB2.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 DB2.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体产品 B2：IBM 数据库 DB2
 * <p>
 * <a href="DB2.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class DB2 implements DB {

    /**
     * @see com.niufish.pattern.abstractFactory.DB#getInfo()
     */
    public String getInfo() {
        return "IBM DB2";
    }

    public String toString() {
        return "DB2";
    }
}
```

```java title=Enterprise.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 Enterprise.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 抽象工厂角色：IT 企业产品族工厂接口
 * <p>
 * <a href="Enterprise.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface Enterprise {

    /**
     * 创建开发工具集
     * @return 开发工具集对象
     */
    ToolKit createToolKit();

    /**
     * 创建数据库
     * @return 数据库对象
     */
    DB createDB();
}
```

```java title=Microsoft.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 Microsoft.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体工厂角色 1：微软工厂（生产 VisualStudio + SQLServer 产品族）
 * <p>
 * <a href="Microsoft.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Microsoft implements Enterprise {

    /**
     * @see com.niufish.pattern.abstractFactory.Enterprise#createToolKit()
     */
    public ToolKit createToolKit() {
        return new VisualStudio();
    }

    /**
     * @see com.niufish.pattern.abstractFactory.Enterprise#createDB()
     */
    public DB createDB() {
        return new SQLServer();
    }
}
```

```java title=IBM.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 IBM.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体工厂角色 2：IBM 工厂（生产 WebSphereStudio + DB2 产品族）
 * <p>
 * <a href="IBM.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class IBM implements Enterprise {

    /**
     * @see com.niufish.pattern.abstractFactory.Enterprise#createToolKit()
     */
    public ToolKit createToolKit() {
        return new WebSphereStudio();
    }

    /**
     * @see com.niufish.pattern.abstractFactory.Enterprise#createDB()
     */
    public DB createDB() {
        return new DB2();
    }
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 Client.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 客户端测试类（题干通常不提供，考试务必自行补全！）
 * <p>
 * <a href="Client.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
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
}
```

### 运行输出

```text
Microsoft VisualStudio + Microsoft SQLServer
IBM WebSphereStudio + IBM DB2
```

---

## 四、加练：3 工厂产品族变体实战（新增 `Oracle` 产品族）

抽象工厂**最擅长横向扩展新产品族**（新增厂商）。在原版 `Microsoft`、`IBM` 基础上新增第 3 个具体工厂 `Oracle`（生产 `JDeveloper` + `OracleDB`），原有代码完全无需修改：

```java title=JDeveloper.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 JDeveloper.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体产品 A3（扩展）：Oracle 开发工具 JDeveloper
 * <p>
 * <a href="JDeveloper.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class JDeveloper implements ToolKit {

    /**
     * @see com.niufish.pattern.abstractFactory.ToolKit#getInfo()
     */
    public String getInfo() {
        return "Oracle JDeveloper";
    }

    public String toString() {
        return "JDeveloper";
    }
}
```

```java title=OracleDB.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 OracleDB.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体产品 B3（扩展）：Oracle 数据库
 * <p>
 * <a href="OracleDB.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class OracleDB implements DB {

    /**
     * @see com.niufish.pattern.abstractFactory.DB#getInfo()
     */
    public String getInfo() {
        return "Oracle Database";
    }

    public String toString() {
        return "OracleDB";
    }
}
```

```java title=Oracle.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 Oracle.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 具体工厂角色 3（扩展）：Oracle 工厂（生产 JDeveloper + OracleDB 产品族）
 * <p>
 * <a href="Oracle.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Oracle implements Enterprise {

    /**
     * @see com.niufish.pattern.abstractFactory.Enterprise#createToolKit()
     */
    public ToolKit createToolKit() {
        return new JDeveloper();
    }

    /**
     * @see com.niufish.pattern.abstractFactory.Enterprise#createDB()
     */
    public DB createDB() {
        return new OracleDB();
    }
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.abstractFactory
 *
 * 文件名称 Client.java
 *
 */
package com.niufish.pattern.abstractFactory;

/**
 * 客户端测试类（3 工厂产品族变体实战）
 * <p>
 * <a href="Client.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Client {

    public static void main(String[] args) {
        Enterprise[] factories = new Enterprise[] {
            new Microsoft(),
            new IBM(),
            new Oracle()
        };

        for (int i = 0; i < factories.length; i++) {
            ToolKit toolKit = factories[i].createToolKit();
            DB db = factories[i].createDB();
            System.out.println("产品族 " + (i + 1) + ": " + toolKit.getInfo() + " + " + db.getInfo());
        }
    }
}
```

### 3 工厂变体运行输出

```text
产品族 1: Microsoft VisualStudio + Microsoft SQLServer
产品族 2: IBM WebSphereStudio + IBM DB2
产品族 3: Oracle JDeveloper + Oracle Database
```

:::tip 考点对比：工厂方法 vs 抽象工厂（P199）
- **工厂方法**针对**一个产品等级结构**，一个具体工厂只创建一个产品。
- **抽象工厂**面对**多个产品等级结构（产品族）**，一个具体工厂负责创建一整套配套产品。
- 抽象工厂增加**产品族**容易（符合 OCP），但增加**新产品等级**难（需修改抽象工厂及所有具体工厂接口）。
:::

---

## 五、5 个考试采分点拆解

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
