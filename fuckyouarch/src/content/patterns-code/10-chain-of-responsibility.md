---
title: 责任链模式（Chain of Responsibility）
order: 10
desc: 原书图 8-20 责任链结构图（含自聚合环 1..0..1）+ com.niufish.pattern.chainOfResponsibility 完整 Java 实现（含 Client）
tags:
  - Java
  - 了解
---

> **考情提示**：**了解**（行为型模式，教材 8.5.3 节 P212–P214）。重点记住 **纯 vs 不纯责任链** 概念、图 8-20 中 `Handler` 的**自聚合环**（`1` → `0..1`），以及 `com.niufish.pattern.chainOfResponsibility` 完整代码。

## 一、模式概述与核心角色

- **定义**：为多个对象提供处理一个请求的机会，从而解耦发送方和接收方，该请求沿多个处理单元对象形成的链条进行传递直至某一个对象对其进行处理。
- **纯责任链 vs 不纯责任链**（教材 P212）：
  - **纯责任链**：每个处理者要么**自己完全处理**请求，要么**把请求传递给下一个**处理者（二选一）。
  - **不纯责任链**：每个处理者可以**处理一部分**请求，之后继续把请求发送给下一个处理单元。
- **2 个核心角色**：
  1. `Handler`（抽象处理者）：定义处理请求的接口，并持有下家处理者 `successor` 的引用（及 getter/setter）。
  2. `ConcreteHandler`（具体处理者）：决定自己处理请求，还是转发给下家处理者。

## 二、原书 UML 类图（严格仿书）

<div class="arch-diagram-card">
<div class="arch-diagram-title">
<span>图 8-20 责任链设计模式（教材 P213 原书结构图）</span>
<span class="arch-badge-muted">原书复刻</span>
</div>
<div class="arch-diagram-svg-wrap">
<svg viewBox="0 0 680 320" width="680" height="320" xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif">
<defs>
<marker id="cor-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
</marker>
</defs>
<rect x="40" y="96" width="185" height="106" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="40" y1="126" x2="225" y2="126" stroke="#1e293b" stroke-width="1.2"/>
<line x1="40" y1="168" x2="225" y2="168" stroke="#1e293b" stroke-width="1.2"/>
<text x="132" y="116" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Client</text>
<text x="52" y="146" font-size="12" fill="#1e293b">-handler1 : Handler</text>
<text x="52" y="161" font-size="12" fill="#1e293b">-handler2 : Handler</text>
<text x="52" y="190" font-size="12" fill="#1e293b">+update()</text>
<rect x="330" y="28" width="220" height="122" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="330" y1="58" x2="550" y2="58" stroke="#1e293b" stroke-width="1.2"/>
<line x1="330" y1="84" x2="550" y2="84" stroke="#1e293b" stroke-width="1.2"/>
<text x="440" y="48" text-anchor="middle" font-size="14" font-weight="700" font-style="italic" fill="#0f172a">Handler</text>
<text x="344" y="76" font-size="12" fill="#1e293b">#successor : Handler</text>
<text x="344" y="104" font-size="12" fill="#1e293b">+handleRequest()</text>
<text x="344" y="121" font-size="12" fill="#1e293b">+getHandler() : Handler</text>
<text x="344" y="138" font-size="12" fill="#1e293b">+setHandler()</text>
<rect x="330" y="206" width="220" height="96" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="330" y1="234" x2="550" y2="234" stroke="#1e293b" stroke-width="1.2"/>
<line x1="330" y1="246" x2="550" y2="246" stroke="#1e293b" stroke-width="1.2"/>
<text x="440" y="225" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">ConcreteHandler</text>
<text x="344" y="264" font-size="12" fill="#1e293b">+handleRequest()</text>
<text x="344" y="280" font-size="12" fill="#1e293b">+getHandler() : Handler</text>
<text x="344" y="295" font-size="12" fill="#1e293b">+setHandler()</text>
<line x1="440" y1="206" x2="440" y2="152" stroke="#1e293b" stroke-width="1.4" marker-end="url(#cor-tri)"/>
<polygon points="505,150 512,160 505,170 498,160" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
<polyline points="505,170 505,186 615,186 615,89 550,89" fill="none" stroke="#1e293b" stroke-width="1.4"/>
<text x="488" y="170" font-size="11.5" font-weight="600" fill="#1e293b">1</text>
<text x="560" y="81" font-size="11.5" font-weight="600" fill="#1e293b">0..1</text>
<text x="564" y="178" font-size="10.8" fill="#2563eb" font-weight="600">自聚合 successor</text>
</svg>
</div>
<div class="arch-diagram-note">注：严格还原原图 8-20——Client 与 Handler 之间未画连线（仅在 Client 属性栏列出 -handler1、-handler2）；Handler 底部以空心菱形自聚合回右侧，多重性 1 → 0..1。</div>
</div>

## 三、规范 Java 实现（`com.niufish.pattern.chainOfResponsibility`）

```java title=Handler.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.chainOfResponsibility
 * 
 * 文件名称 Handler.java
 * 
 */
package com.niufish.pattern.chainOfResponsibility;

/**
 * 抽象处理者角色
 * <p>
 * <a href="Handler.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public abstract class Handler {
    
    /**
     * 持有的下家
     */
    protected Handler _successor;
    
    /**
     * 调用此方法处理请求
     */
    public abstract void handleRequest();
    
    /**
     * 设置下家
     * @param successor 下家
     */
    public void setSuccessor(Handler successor){
        _successor = successor;
    }
    
    /**
     * 得到下家
     * @return 下家
     */
    public Handler getSuccessor(){
        return _successor;
    }
    
}
```

```java title=ConcreteHandler1.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.chainOfResponsibility
 * 
 * 文件名称 ConcreteHandler1.java
 * 
 */
package com.niufish.pattern.chainOfResponsibility;

/**
 * 具体处理者1
 * <p>
 * <a href="ConcreteHandler1.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteHandler1 extends Handler {

    /**
     * @see com.niufish.pattern.chainOfResponsibility.Handler#handleRequest()
     */
    public void handleRequest() {
        if (getSuccessor()!=null){
            System.out.println("ConcreteHandler1的下家是:"+getSuccessor());
            getSuccessor().handleRequest();
        }else{
            System.out.println("ConcreteHandler1结束了");
        }
    }
    
    public String toString(){
        return "ConcreteHandler1";
    }

}
```

```java title=ConcreteHandler2.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.chainOfResponsibility
 * 
 * 文件名称 ConcreteHandler2.java
 * 
 */
package com.niufish.pattern.chainOfResponsibility;

/**
 * 具体处理者2
 * <p>
 * <a href="ConcreteHandler2.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteHandler2 extends Handler {

    /**
     * @see com.niufish.pattern.chainOfResponsibility.Handler#handleRequest()
     */
    public void handleRequest() {
        if (getSuccessor()!=null){
            System.out.println("ConcreteHandler2的下家是:"+getSuccessor());
            getSuccessor().handleRequest();
        }else{
            System.out.println("ConcreteHandler2结束了");
        }
    }
    
    public String toString(){
        return "ConcreteHandler2";
    }
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.chainOfResponsibility
 * 
 * 文件名称 Client.java
 * 
 */
package com.niufish.pattern.chainOfResponsibility;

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
        Handler handler1 = new ConcreteHandler1();
        Handler handler2 = new ConcreteHandler2();
        handler1.setSuccessor(handler2);
        handler1.handleRequest();
    }
}
```

## 四、运行输出与答题采分点

**预期控制台输出**：

```text
ConcreteHandler1的下家是:ConcreteHandler2
ConcreteHandler2结束了
```

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 自聚合结构</div>
<div class="score-item-desc">`Handler` 持有 `protected Handler _successor;`，类图中自聚合环标注多重性 `1` 与 `0..1`。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 链式组装与转发</div>
<div class="score-item-desc">`Client` 通过 `handler1.setSuccessor(handler2)` 串起责任链；各具体处理者判断 `getSuccessor() != null` 后向下转发。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · 纯 vs 不纯责任链</div>
<div class="score-item-desc">纯责任链：要么全处理要么全转发；不纯责任链：处理一部分后继续传递给下家。</div>
</div>
</div>
