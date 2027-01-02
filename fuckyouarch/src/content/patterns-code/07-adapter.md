---
title: 适配器模式（Adapter）
order: 7
desc: 大概率不考；原书图 8-17 对象适配器 + 类适配器对照图 + 类适配器与对象适配器两套完整 Java 实现（含 Client）与 CAD 案例对比
tags:
  - Java
  - 了解
---

> **考情提示**：**大概率不考**（结构型模式，教材 8.4.2 节 P204–P206）。本篇完整提供 **类适配器**（`forClass`）与 **对象适配器**（`forObject`）两套规范实现，以及原书图 8-17 与 CAD 案例对比。

## 一、模式概述与核心角色

- **定义**：把一个类的接口变换成客户端所期望的另一种接口，从而使原本因接口不匹配而无法在一起工作的两个类可以正常通信。
- **别名**：包装器（Wrapper）。
- **3 个核心角色**：
  1. `Target`（目标角色）：客户端所期望得到的接口（或类）。
  2. `Adaptee`（源/适配者角色）：已存在的、需要被适配的类。
  3. `Adapter`（适配器角色）：**只能以类的形式体现**，负责将 `Adaptee` 接口转换为 `Target` 接口。

## 二、原书 UML 类图与类适配器对照图

<div class="arch-diagram-card">
<div class="arch-diagram-title">
<span>图 8-17 适配器设计模式 —— 对象适配器（教材 P204 原书结构图）</span>
<span class="arch-badge-muted">原书复刻</span>
</div>
<div class="arch-diagram-svg-wrap">
<svg viewBox="0 0 680 310" width="680" height="310" xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif">
<defs>
<marker id="adp-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
</marker>
<marker id="adp-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
<path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#1e293b" stroke-width="1.4"/>
</marker>
</defs>
<rect x="60" y="30" width="190" height="82" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="60" y1="74" x2="250" y2="74" stroke="#1e293b" stroke-width="1.2"/>
<text x="155" y="49" text-anchor="middle" font-size="11.5" fill="#475569">&lt;&lt;接口&gt;&gt;</text>
<text x="155" y="67" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Target</text>
<text x="74" y="96" font-size="12.5" fill="#1e293b">+someMethod()</text>
<rect x="430" y="36" width="170" height="70" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="430" y1="68" x2="600" y2="68" stroke="#1e293b" stroke-width="1.2"/>
<line x1="430" y1="86" x2="600" y2="86" stroke="#1e293b" stroke-width="1.2"/>
<text x="515" y="57" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Client</text>
<rect x="60" y="170" width="190" height="96" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="60" y1="198" x2="250" y2="198" stroke="#1e293b" stroke-width="1.2"/>
<line x1="60" y1="212" x2="250" y2="212" stroke="#1e293b" stroke-width="1.2"/>
<text x="155" y="189" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Adapter</text>
<text x="74" y="230" font-size="12" fill="#1e293b">+someMethod()</text>
<text x="74" y="246" font-size="12" fill="#1e293b">+otherMethod1()</text>
<text x="74" y="261" font-size="12" fill="#1e293b">+otherMethod2()</text>
<rect x="430" y="178" width="170" height="80" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="430" y1="208" x2="600" y2="208" stroke="#1e293b" stroke-width="1.2"/>
<line x1="430" y1="224" x2="600" y2="224" stroke="#1e293b" stroke-width="1.2"/>
<text x="515" y="198" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Adaptee</text>
<text x="444" y="245" font-size="12.5" fill="#1e293b">+adapteeMethod()</text>
<line x1="430" y1="71" x2="252" y2="71" stroke="#1e293b" stroke-width="1.4" marker-end="url(#adp-arr)"/>
<line x1="155" y1="170" x2="155" y2="114" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#adp-tri)"/>
<polyline points="155,266 155,292 515,292 515,258" fill="none" stroke="#1e293b" stroke-width="1.4"/>
<text x="524" y="279" font-size="11.5" font-weight="600" fill="#2563eb">-adaptee</text>
</svg>
</div>
<div class="arch-diagram-note">注：原图 8-17 底部以无箭头实线连接 Adapter 与 Adaptee，并在 Adaptee 端标注角色名 -adaptee，表示对象适配器持有源对象引用。</div>
</div>

<div class="arch-diagram-card">
<div class="arch-diagram-title">
<span>补充对照图：类适配器（基于继承 + 实现接口）</span>
<span class="arch-badge-java">Java 对照</span>
</div>
<div class="arch-diagram-svg-wrap">
<svg viewBox="0 0 640 245" width="640" height="245" xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif">
<defs>
<marker id="adpc-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
</marker>
</defs>
<rect x="65" y="26" width="185" height="78" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="65" y1="68" x2="250" y2="68" stroke="#1e293b" stroke-width="1.2"/>
<text x="157" y="45" text-anchor="middle" font-size="11.5" fill="#475569">&lt;&lt;接口&gt;&gt;</text>
<text x="157" y="61" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Target</text>
<text x="80" y="90" font-size="12.5" fill="#1e293b">+request()</text>
<rect x="390" y="26" width="185" height="78" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="390" y1="54" x2="575" y2="54" stroke="#1e293b" stroke-width="1.2"/>
<line x1="390" y1="68" x2="575" y2="68" stroke="#1e293b" stroke-width="1.2"/>
<text x="482" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Adaptee</text>
<text x="405" y="90" font-size="12.5" fill="#1e293b">+specificRequest()</text>
<rect x="215" y="148" width="210" height="78" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="215" y1="176" x2="425" y2="176" stroke="#1e293b" stroke-width="1.2"/>
<line x1="215" y1="190" x2="425" y2="190" stroke="#1e293b" stroke-width="1.2"/>
<text x="320" y="167" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Adapter</text>
<text x="230" y="212" font-size="12.5" fill="#1e293b">+request()</text>
<polyline points="270,148 270,126 157,126 157,106" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#adpc-tri)"/>
<polyline points="370,148 370,126 482,126 482,106" fill="none" stroke="#1e293b" stroke-width="1.4" marker-end="url(#adpc-tri)"/>
<text x="172" y="120" font-size="10.8" fill="#475569">implements</text>
<text x="415" y="120" font-size="10.8" fill="#475569">extends</text>
</svg>
</div>
<div class="arch-diagram-note">说明：Java 不支持多继承，因此类适配器通过 extends Adaptee（实线空心三角）同时 implements Target（虚线空心三角）实现。</div>
</div>

## 三、套一：类适配器（`com.niufish.pattern.adapter.forClass`）

```java title=Target.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.adapter.forClass
 * 
 * 文件名称 Target.java
 * 
 */
package com.niufish.pattern.adapter.forClass;

/**
 * 目标角色，这就是所期待得到的接口。
 * <p>
 * <a href="Target.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface Target {
    
    /**
     * 需要的方法
     */
    void request();

}
```

```java title=Adaptee.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.adapter.forClass
 * 
 * 文件名称 Adaptee.java
 * 
 */
package com.niufish.pattern.adapter.forClass;

/**
 * 待适配角色，现有需要适配的接口
 * <p>
 * <a href="Adaptee.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Adaptee {
    
    /**
     * 待适配的方法
     */
    public void specificRequest(){
        System.out.println("Adaptee work");
    }

}
```

```java title=Adapter.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.adapter.forClass
 * 
 * 文件名称 Adapter.java
 * 
 */
package com.niufish.pattern.adapter.forClass;

/**
 * 适配器角色，此模式的核心。
 * <p>
 * <a href="Adapter.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Adapter extends Adaptee implements Target {

    /**
     * 适配后的方法
     * @see com.niufish.pattern.adapter.forClass.Target#request()
     */
    public void request() {
        this.specificRequest();
    }

}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.adapter.forClass
 * 
 * 文件名称 Client.java
 * 
 */
package com.niufish.pattern.adapter.forClass;

/**
 * 测试类
 * <p>
 * <a href="Client.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Client {

    public static void main(String[] args) {
        Target t = new Adapter();
        t.request();
    }
}
```

## 四、套二：对象适配器（`com.niufish.pattern.adapter.forObject`）

> **包复用说明**：参考案例代码中 `forObject` 直接 `import` 复用了 `com.niufish.pattern.adapter.forClass` 包下的 `Adaptee` 与 `Target`，因此仅需提供 `Adapter.java` 与 `Client.java`。

```java title=Adapter.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.adapter.forObject
 * 
 * 文件名称 Adapter.java
 * 
 */
package com.niufish.pattern.adapter.forObject;

import com.niufish.pattern.adapter.forClass.Adaptee;
import com.niufish.pattern.adapter.forClass.Target;

/**
 * 适配器角色，与类适配器有所区别
 * <p>
 * <a href="Adapter.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Adapter implements Target {
    
    /**
     * 持有的待适配对象
     */
    private Adaptee _adaptee;
    
    /**
     * 初始化持有的适配对象
     * @param adaptee 适配对象
     */
    public Adapter(Adaptee adaptee){
        _adaptee = adaptee;
    }
    
    /**
     * @see com.niufish.pattern.adapter.forClass.Target#request()
     */
    public void request() {
        _adaptee.specificRequest();
    }

}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.adapter.forObject
 * 
 * 文件名称 Client.java
 * 
 */
package com.niufish.pattern.adapter.forObject;

import com.niufish.pattern.adapter.forClass.Adaptee;
import com.niufish.pattern.adapter.forClass.Target;

/**
 * 测试类
 * <p>
 * <a href="Client.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Client {

    public static void main(String[] args) {
        Target t = new Adapter(new Adaptee());
        t.request();
    }
}
```

**两套实现预期控制台输出均为**：

```text
Adaptee work
```

## 五、类适配器 vs 对象适配器 & CAD 案例对比

| 对比维度 | 类适配器模式 | 对象适配器模式 |
| :--- | :--- | :--- |
| 实现机制 | 基于**继承**（Java 中 `extends Adaptee implements Target`） | 基于**组合/委托**（`implements Target`，内部持有 `_adaptee`） |
| 适用范围 | 只能应用于 `Adaptee` 本身，**不能**应用于其子类 | 可应用于 `Adaptee` 及其**所有子类** |
| 静态/动态 | 建立时即静态与 `Adaptee` 关联 | 动态委托关联 |
| 重写能力 | 可重写 `Adaptee` 的方法 | 通过引用委派，不易重写 `Adaptee` 方法 |
| 客户端可见性 | 客户端代码对 `Adaptee` 可见 | 客户端与 `Adaptee` 解耦，仅 `Adapter` 持有引用 |
| UML 连线 | `Adapter` 实线空心三角继承 `Adaptee` + 虚线空心三角实现 `Target` | 即**图 8-17**：`Adapter` 实现 `Target` 并关联 `-adaptee` |

**教材 P205–P206 CAD 绘图编辑器案例映射**：
- `Target` → `public interface Shape { public void draw(); }`
- `Adaptee` → `public class TextViewer { public void display() ... }`
- `Adapter` → `public class TextShape implements Shape`（对象适配器方案：内部持有 `private TextViewer adaptee;`，通过构造方法注入并在 `displayText()` 中委派调用 `adaptee.display()`）。
