---
title: 状态模式（State）
order: 6
desc: 重点必掌握；原书图 8-21 状态结构图 + 图 8-22 验票门状态机 + com.niufish.pattern.state 完整 Java 实现（含 Client）
tags:
  - Java
  - 重点
---

> **考情提示**：**重点**（行为型模式，教材 8.5.4 节 P214–P217）。压轴题常与状态图/状态转换结合考查，务必掌握图 8-21（含原书菱形笔误说明）、图 8-22 地铁验票门状态机及 `com.niufish.pattern.state` 完整代码。

## 一、模式概述与核心角色

- **定义**：允许一个对象在其内部状态改变的时候改变其行为。把所研究对象的行为包装在不同的状态对象里，每一个状态对象都属于一个抽象状态类/接口的子类。
- **3 个核心角色**：
  1. `Context`（上下文/环境角色）：定义客户端需要的接口，并维持一个具体状态对象的实例，负责把请求委托给当前状态。
  2. `State`（抽象状态角色）：定义一个接口或抽象类，封装与 `Context` 特定状态相关的行为。
  3. `ConcreteState`（具体状态角色）：实现与 `Context` 某个状态相关的具体行为。

## 二、原书 UML 类图与状态机图（严格仿书）

<div class="arch-diagram-card">
<div class="arch-diagram-title">
<span>图 8-21 状态设计模式（教材 P214 原书结构图）</span>
<span class="arch-badge-key">含笔误说明</span>
</div>
<div class="arch-diagram-svg-wrap">
<svg viewBox="0 0 680 330" width="680" height="330" xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif">
<defs>
<marker id="st-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
</marker>
</defs>
<rect x="60" y="40" width="170" height="82" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="60" y1="70" x2="230" y2="70" stroke="#1e293b" stroke-width="1.2"/>
<line x1="60" y1="88" x2="230" y2="88" stroke="#1e293b" stroke-width="1.2"/>
<text x="145" y="60" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">State</text>
<text x="74" y="109" font-size="12.5" fill="#1e293b">+handle()</text>
<rect x="60" y="210" width="170" height="82" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="60" y1="240" x2="230" y2="240" stroke="#1e293b" stroke-width="1.2"/>
<line x1="60" y1="258" x2="230" y2="258" stroke="#1e293b" stroke-width="1.2"/>
<text x="145" y="230" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Context</text>
<text x="74" y="279" font-size="12.5" fill="#1e293b">+request()</text>
<polygon points="145,122 152,133 145,144 138,133" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>
<line x1="145" y1="144" x2="145" y2="210" stroke="#d97706" stroke-width="1.5"/>
<text x="158" y="166" font-size="10.8" fill="#b45309" font-weight="600">原书笔误：菱形画在 State 端</text>
<text x="158" y="182" font-size="10.5" fill="#64748b">（标准 UML 应在 Context 端）</text>
<rect x="430" y="26" width="180" height="74" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="430" y1="54" x2="610" y2="54" stroke="#1e293b" stroke-width="1.2"/>
<line x1="430" y1="69" x2="610" y2="69" stroke="#1e293b" stroke-width="1.2"/>
<text x="520" y="45" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">ConcreteStateA</text>
<text x="444" y="89" font-size="12.5" fill="#1e293b">+handle()</text>
<rect x="430" y="128" width="180" height="74" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="430" y1="156" x2="610" y2="156" stroke="#1e293b" stroke-width="1.2"/>
<line x1="430" y1="171" x2="610" y2="171" stroke="#1e293b" stroke-width="1.2"/>
<text x="520" y="147" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">ConcreteStateB</text>
<text x="444" y="191" font-size="12.5" fill="#1e293b">+handle()</text>
<rect x="430" y="230" width="180" height="74" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="430" y1="258" x2="610" y2="258" stroke="#1e293b" stroke-width="1.2"/>
<line x1="430" y1="273" x2="610" y2="273" stroke="#1e293b" stroke-width="1.2"/>
<text x="520" y="249" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">ConcreteStateC</text>
<text x="444" y="293" font-size="12.5" fill="#1e293b">+handle()</text>
<polyline points="430,63 340,63 340,81 232,81" fill="none" stroke="#1e293b" stroke-width="1.4" marker-end="url(#st-tri)"/>
<polyline points="430,165 340,165 340,81" fill="none" stroke="#1e293b" stroke-width="1.4"/>
<polyline points="430,267 340,267 340,81" fill="none" stroke="#1e293b" stroke-width="1.4"/>
</svg>
</div>
<div class="arch-diagram-note">原书印刷笔误说明：图 8-21 将空心菱形画在了 State 底部指向 Context 顶部；按标准 UML 聚合语义，Context 整体持有 State 部分，空心菱形应画在 <strong>Context 端</strong>。考试作图建议按标准 UML 画在 Context 端（或旁注说明）。</div>
</div>

<div class="arch-diagram-card">
<div class="arch-diagram-title">
<span>图 8-22 状态设计模式案例 —— 地铁进出站验票门状态图（教材 P215）</span>
<span class="arch-badge-muted">原书复刻</span>
</div>
<div class="arch-diagram-svg-wrap">
<svg viewBox="0 0 680 210" width="680" height="210" xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif">
<defs>
<marker id="st-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
<path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#1e293b" stroke-width="1.5"/>
</marker>
</defs>
<rect x="140" y="75" width="130" height="60" rx="18" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
<text x="205" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="#78350f">Locked</text>
<rect x="410" y="75" width="130" height="60" rx="18" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/>
<text x="475" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="#14532d">UnLocked</text>
<polyline points="270,92 408,92" fill="none" stroke="#1e293b" stroke-width="1.5" marker-end="url(#st-arr)"/>
<text x="340" y="82" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">coin / Unlock</text>
<polyline points="410,120 272,120" fill="none" stroke="#1e293b" stroke-width="1.5" marker-end="url(#st-arr)"/>
<text x="340" y="139" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">pass / Lock</text>
<polyline points="140,88 78,88 78,122 138,122" fill="none" stroke="#1e293b" stroke-width="1.5" marker-end="url(#st-arr)"/>
<text x="46" y="110" text-anchor="middle" font-size="12" font-weight="600" fill="#b45309">pass /</text>
<text x="46" y="126" text-anchor="middle" font-size="12" font-weight="600" fill="#b45309">Alarm</text>
<polyline points="540,88 602,88 602,122 542,122" fill="none" stroke="#1e293b" stroke-width="1.5" marker-end="url(#st-arr)"/>
<text x="638" y="110" text-anchor="middle" font-size="12" font-weight="600" fill="#15803d">coin /</text>
<text x="638" y="126" text-anchor="middle" font-size="12" font-weight="600" fill="#15803d">Refund</text>
</svg>
</div>
<div class="arch-diagram-note">说明：地铁验票门 TurnStile 仅含 Locked 与 UnLocked 两个状态，事件格式为「触发事件 / 执行动作」。</div>
</div>

## 三、规范 Java 实现（`com.niufish.pattern.state`）

```java title=State.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.state
 * 
 * 文件名称 State.java
 * 
 */
package com.niufish.pattern.state;

/**
 * 抽象状态角色
 * <p>
 * <a href="State.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface State {
    
    /**
     * 不同状态的相应接口<br />
     * 此处为呼吸的情况
     */
    void Handle();

}
```

```java title=ConcreteStateA.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.state
 * 
 * 文件名称 ConcreteStateA.java
 * 
 */
package com.niufish.pattern.state;

/**
 * 具体状态角色<br />
 * 此处为跑得状态
 * <p>
 * <a href="ConcreteStateA.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteStateA implements State {

    /**
     * @see com.niufish.pattern.state.State#Handle()
     */
    public void Handle() {
        System.out.println("气喘吁吁");
    }

}
```

```java title=ConcreteStateB.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.state
 * 
 * 文件名称 ConcreteStateB.java
 * 
 */
package com.niufish.pattern.state;

/**
 * 具体状态角色<br />
 * 此处为走得状态
 * <p>
 * <a href="ConcreteStateB.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteStateB implements State {

    /**
     * @see com.niufish.pattern.state.State#Handle()
     */
    public void Handle() {
        System.out.println("气定神闲");
    }

}
```

```java title=Context.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.state
 * 
 * 文件名称 Context.java
 * 
 */
package com.niufish.pattern.state;

/**
 * 环境角色
 * <p>
 * <a href="Context.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Context {
    
    /**
     * 持有的状态
     */
    private State _state;
    
    /**
     * 某些操作
     */
    public void request(){
        _state.Handle();
    }
    
    /**
     * 改变状态
     * @param state 状态
     */
    public void setState(State state){
        _state = state;
    }

}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.state
 * 
 * 文件名称 Client.java
 * 
 */
package com.niufish.pattern.state;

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
        Context c = new Context();
        c.setState(new ConcreteStateA());//开始跑
        c.request();
        c.setState(new ConcreteStateB());//开始走
        c.request();
    }
}
```

## 四、运行输出与教材案例对比

**预期控制台输出**：

```text
气喘吁吁
气定神闲
```

- **与教材 P215–P217 `TurnStile` 对照**：教材案例将 `State`、`Locked`、`Unlocked` 写成 `TurnStile` 的内部类，由 `TurnStile` 持有 `itsState`、`itsLockedState`、`itsUnlockedstate`；而 `com.niufish.pattern.state` 采用经典独立文件结构（接口 `State` + 实现类 `ConcreteStateA`/`B` + `Context` + `Client`），更符合考试答题的模块化规范。

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 状态委托</div>
<div class="score-item-desc">`Context` 持有 `private State _state;`，并在 `request()` 中调用 `_state.Handle()` 而非大量 `if-else`。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 状态切换</div>
<div class="score-item-desc">通过 `setState(State state)` 动态切换当前状态（或在具体状态内部触发切换）。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · 图 8-22 状态机</div>
<div class="score-item-desc">画验票门状态图时，4 条转移（`coin/Unlock`、`pass/Lock`、`pass/Alarm`、`coin/Refund`）一条不能少。</div>
</div>
</div>
