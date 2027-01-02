---
title: 策略模式（Strategy）
order: 9
desc: 原书 8.1.1 导论 AeroCraft / GlideBehavior 演进案例 + 图 8-5（注明原书箭头印刷笔误）+ com.niufish.pattern.strategy 完整 Java 实现（含 Client）
tags:
  - Java
  - 了解
---

> **考情提示**：**了解**（行为型模式）。教材未在 8.5 节单列小节，而是在 **8.1.1 设计模式案例（P182–P184）** 作为全章开篇引例讲解，并明确指出：**策略模式是对开闭原则（OCP）的最佳体现**（P191），同时体现了**组合/聚合复用原则（CARP）**（P194）。

## 一、原书 8.1.1 演进脉络与核心角色

教材从飞行模拟器案例（`AeroCraft` / `AeroBus` / `Fighter` / `Helicopter`）出发，经过 5 张图逐步演进到策略模式：

1. **图 8-1**：初始继承方案，`AeroCraft` 含 `+fly()`、`+display()`、`+glide()`，子类 `AeroBus`、`Fighter` 继承。
2. **图 8-2**：新增 `Helicopter`（不能滑行起飞，被迫将 `glide()` 覆盖为空方法体）。
3. **图 8-3**：引入 `<<接口>> GlideBehavior`（`+glide()`），由 `AeroBus`、`Fighter` 实现接口（导致滑行代码在各子类间重复）。
4. **图 8-4**：为 `GlideBehavior` 设计两个封装实现类：`GlideActionHappen`（具体定义 `glide()`）与 `GlideActionNothing`（`glide()` 置空）。
5. **图 8-5**：采用**委托机制**，让 `AeroCraft` 持有 `GlideBehavior` 接口引用，完成策略模式重构。

- **3 个核心角色映射**：
  - `Context`（上下文）：`AeroCraft` 及其子类 `AeroBus`、`Fighter`、`Helicopter`
  - `Strategy`（抽象策略）：`<<接口>> GlideBehavior`
  - `ConcreteStrategy`（具体策略）：`GlideActionHappen`、`GlideActionNothing`

## 二、原书 UML 类图（严格仿书）

<div class="arch-diagram-card">
<div class="arch-diagram-title">
<span>图 8-5 采用委托机制的设计方案（教材 P184 策略模式原书图）</span>
<span class="arch-badge-key">含笔误说明</span>
</div>
<div class="arch-diagram-svg-wrap">
<svg viewBox="0 0 720 420" width="720" height="420" xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif">
<defs>
<marker id="str-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
</marker>
<marker id="str-tri-warn" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
</marker>
</defs>
<rect x="240" y="18" width="210" height="94" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="240" y1="45" x2="450" y2="45" stroke="#1e293b" stroke-width="1.2"/>
<line x1="240" y1="71" x2="450" y2="71" stroke="#1e293b" stroke-width="1.2"/>
<text x="345" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">AeroCraft</text>
<text x="250" y="62" font-size="11.2" fill="#1e293b">-glideBehavior : GlideBehavior</text>
<text x="250" y="88" font-size="11.5" fill="#1e293b">+fly()</text>
<text x="250" y="104" font-size="11.5" fill="#1e293b">+display()</text>
<rect x="495" y="18" width="205" height="94" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="495" y1="45" x2="700" y2="45" stroke="#1e293b" stroke-width="1.2"/>
<line x1="495" y1="71" x2="700" y2="71" stroke="#1e293b" stroke-width="1.2"/>
<text x="597" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">AeroBus</text>
<text x="505" y="62" font-size="11.2" fill="#1e293b">-glideBehavior : GlideBehavior</text>
<text x="505" y="88" font-size="11.5" fill="#1e293b">+fly()</text>
<text x="505" y="104" font-size="11.5" fill="#1e293b">+display()</text>
<rect x="20" y="138" width="205" height="94" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="20" y1="165" x2="225" y2="165" stroke="#1e293b" stroke-width="1.2"/>
<line x1="20" y1="191" x2="225" y2="191" stroke="#1e293b" stroke-width="1.2"/>
<text x="122" y="156" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Helicopter</text>
<text x="30" y="182" font-size="11.2" fill="#1e293b">-glideBehavior : GlideBehavior</text>
<text x="30" y="208" font-size="11.5" fill="#1e293b">+fly()</text>
<text x="30" y="224" font-size="11.5" fill="#1e293b">+display()</text>
<rect x="495" y="138" width="205" height="94" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="495" y1="165" x2="700" y2="165" stroke="#1e293b" stroke-width="1.2"/>
<line x1="495" y1="191" x2="700" y2="191" stroke="#1e293b" stroke-width="1.2"/>
<text x="597" y="156" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Fighter</text>
<text x="505" y="182" font-size="11.2" fill="#1e293b">-glideBehavior : GlideBehavior</text>
<text x="505" y="208" font-size="11.5" fill="#1e293b">+fly()</text>
<text x="505" y="224" font-size="11.5" fill="#1e293b">+display()</text>
<rect x="255" y="218" width="180" height="74" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="255" y1="258" x2="435" y2="258" stroke="#1e293b" stroke-width="1.2"/>
<text x="345" y="235" text-anchor="middle" font-size="11" fill="#475569">&lt;&lt;接口&gt;&gt;</text>
<text x="345" y="252" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">GlideBehavior</text>
<text x="270" y="279" font-size="12" fill="#1e293b">+glide()</text>
<rect x="115" y="334" width="185" height="68" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="115" y1="362" x2="300" y2="362" stroke="#1e293b" stroke-width="1.2"/>
<text x="207" y="353" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">GlideActionHappen</text>
<text x="130" y="384" font-size="12" fill="#1e293b">+glide()</text>
<rect x="390" y="334" width="185" height="68" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="390" y1="362" x2="575" y2="362" stroke="#1e293b" stroke-width="1.2"/>
<text x="482" y="353" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">GlideActionNothing</text>
<text x="405" y="384" font-size="12" fill="#1e293b">+glide()</text>
<line x1="495" y1="65" x2="452" y2="65" stroke="#1e293b" stroke-width="1.4" marker-end="url(#str-tri)"/>
<polyline points="225,185 268,185 268,114" fill="none" stroke="#1e293b" stroke-width="1.4" marker-end="url(#str-tri)"/>
<polyline points="495,185 422,185 422,114" fill="none" stroke="#1e293b" stroke-width="1.4" marker-end="url(#str-tri)"/>
<line x1="345" y1="112" x2="345" y2="216" stroke="#d97706" stroke-width="1.6" marker-end="url(#str-tri-warn)"/>
<text x="353" y="156" font-size="10.4" font-weight="600" fill="#b45309">原书笔误</text>
<text x="353" y="170" font-size="10" fill="#64748b">实为委托/组合</text>
<polyline points="207,334 207,312 310,312 310,294" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#str-tri)"/>
<polyline points="482,334 482,312 380,312 380,294" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#str-tri)"/>
</svg>
</div>
<div class="arch-diagram-note">原书印刷笔误说明：图 8-5 在 AeroCraft 底部画了一个实线空心三角箭头连向 GlideBehavior；但教材 P183–P184 与 P194 正文均明确说明二者是<strong>委托 / 组合关系</strong>（AeroCraft 持有 GlideBehavior 成员变量），标准 UML 应画为聚合/组合或关联箭头。</div>
</div>

## 三、规范 Java 实现（`com.niufish.pattern.strategy`）

```java title=Strategy.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.strategy
 * 
 * 文件名称 Strategy.java
 * 
 */
package com.niufish.pattern.strategy;

/**
 * 给出具体策略类所需要的接口，这里也可以由抽象类
 * <p>
 * <a href="Strategy.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface Strategy {
    
    /**
     * 算法的接口
     */
    void algorithmInterface();
}
```

```java title=ConcreteStrategyA.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.strategy
 * 
 * 文件名称 ConcreteStrategyA.java
 * 
 */
package com.niufish.pattern.strategy;

/**
 * 具体策略角色A，包装相关的算法和行为
 * <p>
 * <a href="ConcreteStrategyA.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteStrategyA implements Strategy {

    /**
     * @see com.niufish.pattern.strategy.Strategy#algorithmInterface()
     */
    public void algorithmInterface() {
        System.out.println("ConcreteStrategyA");
    }

}
```

```java title=ConcreteStrategyB.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.strategy
 * 
 * 文件名称 ConcreteStrategyA.java
 * 
 */
package com.niufish.pattern.strategy;

/**
 * 具体策略角色B，包装相关的算法和行为
 * <p>
 * <a href="ConcreteStrategyB.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteStrategyB implements Strategy {

    /**
     * @see com.niufish.pattern.strategy.Strategy#algorithmInterface()
     */
    public void algorithmInterface() {
        System.out.println("ConcreteStrategyB");
    }

}
```

```java title=ConcreteStrategyC.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.strategy
 * 
 * 文件名称 ConcreteStrategyA.java
 * 
 */
package com.niufish.pattern.strategy;

/**
 * 具体策略角色C，包装相关的算法和行为
 * <p>
 * <a href="ConcreteStrategyC.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteStrategyC implements Strategy {

    /**
     * @see com.niufish.pattern.strategy.Strategy#algorithmInterface()
     */
    public void algorithmInterface() {
        System.out.println("ConcreteStrategyC");
    }

}
```

```java title=Context.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.strategy
 * 
 * 文件名称 Context.java
 * 
 */
package com.niufish.pattern.strategy;

/**
 * 环境角色，持有一个Strategy的引用
 * <p>
 * <a href="Context.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Context {
    
    /**
     * 持有的策略对象
     */
    private Strategy _strategy;
    
    /**
     * 用于初始化持有的对象
     * @param strategy 实例化的策略对象
     */
    public Context(Strategy strategy){
        _strategy = strategy;
    }
    
    /**
     * 设置持有的对象
     * @param _strategy 实例化的策略对象
     */
    public void setStrategy(Strategy _strategy) {
        this._strategy = _strategy;
    }

    /**
     * 策略方法
     */
    public void contextInterface(){
        _strategy.algorithmInterface();
    }
    
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.strategy
 * 
 * 文件名称 Client.java
 * 
 */
package com.niufish.pattern.strategy;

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
        ConcreteStrategyC csc = new ConcreteStrategyC();
        Context c = new Context(csc);
        c.contextInterface();
        c.setStrategy(new ConcreteStrategyB());
        c.contextInterface();
        c.setStrategy(new ConcreteStrategyA());
        c.contextInterface();
    }
}
```

## 四、运行输出与核心设计原则

**预期控制台输出**：

```text
ConcreteStrategyC
ConcreteStrategyB
ConcreteStrategyA
```

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 开闭原则（OCP）</div>
<div class="score-item-desc">新增算法只需新增一个实现 `Strategy` 的类，无需修改 `Context` 或已有策略类。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 组合/聚合复用（CARP）</div>
<div class="score-item-desc">将可变算法通过 `private Strategy _strategy;` 委托给独立对象，避免继承树膨胀和代码重复。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · 与状态模式对比</div>
<div class="score-item-desc">类图结构高度相似，但**策略模式**强调客户端主动切换可互换算法；**状态模式**强调状态随内部条件变化驱动行为改变。</div>
</div>
</div>
