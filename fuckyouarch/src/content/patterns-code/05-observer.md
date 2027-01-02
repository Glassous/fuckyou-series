---
title: 观察者模式（Observer）
order: 5
desc: 去年已考 / 今年大概率不考；原书图 8-19 观察者结构图 + com.niufish.pattern.observer 完整 Java 实现（含 Client 与 JDK 弃用提示）
tags:
  - Java
  - 了解
---

> **考情提示**：**去年已考 / 今年大概率不考**（行为型模式，教材 8.5.2 节 P209–P212）。作为了解与保底复习，需能识别原书图 8-19、说出观察者与 MVC 的联系，并掌握 `com.niufish.pattern.observer` 规范代码。

## 一、模式概述与核心角色

- **定义**：定义了一对多的依赖关系，让多个观察者对象可以同时监听某一个主题对象。当这个主题对象状态发生变化时，会通知所有观察者对象，使它们能够自动更新。
- **常见别名**：发布/订阅（Publish/Subscribe）、模型/视图（Model/View）、源/监听器（Source/Listener）、从属者（Dependents）。
- **4 个核心角色**：
  1. `Subject`（抽象主题）：维护观察者集合，提供注册、删除和通知观察者的接口。
  2. `Observer`（抽象观察者）：为具体观察者定义接收通知的更新接口 `update()`。
  3. `ConcreteSubject`（具体主题）：存储具体状态，状态改变时向所有已注册观察者发送通知。
  4. `ConcreteObserver`（具体观察者）：实现更新接口，在收到通知后同步自身状态。

## 二、原书 UML 类图（严格仿书）

<div class="arch-diagram-card">
<div class="arch-diagram-title">
<span>图 8-19 观察者设计模式（教材 P209 原书结构图）</span>
<span class="arch-badge-muted">原书复刻</span>
</div>
<div class="arch-diagram-svg-wrap">
<svg viewBox="0 0 700 350" width="700" height="350" xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif">
<defs>
<marker id="obs-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
<path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
</marker>
</defs>
<rect x="40" y="30" width="210" height="106" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="40" y1="74" x2="250" y2="74" stroke="#1e293b" stroke-width="1.2"/>
<text x="145" y="49" text-anchor="middle" font-size="11.5" fill="#475569">&lt;&lt;接口&gt;&gt;</text>
<text x="145" y="67" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Subject</text>
<text x="54" y="92" font-size="12.5" fill="#1e293b">+register()</text>
<text x="54" y="109" font-size="12.5" fill="#1e293b">+clear()</text>
<text x="54" y="126" font-size="12.5" fill="#1e293b">+notifyObserver()</text>
<rect x="440" y="42" width="200" height="82" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="440" y1="86" x2="640" y2="86" stroke="#1e293b" stroke-width="1.2"/>
<text x="540" y="61" text-anchor="middle" font-size="11.5" fill="#475569">&lt;&lt;接口&gt;&gt;</text>
<text x="540" y="79" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Observer</text>
<text x="454" y="109" font-size="12.5" fill="#1e293b">+update()</text>
<rect x="30" y="195" width="230" height="122" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="30" y1="226" x2="260" y2="226" stroke="#1e293b" stroke-width="1.2"/>
<line x1="30" y1="252" x2="260" y2="252" stroke="#1e293b" stroke-width="1.2"/>
<text x="145" y="216" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">ConcreteSubject</text>
<text x="42" y="244" font-size="11.8" fill="#1e293b">-observerList : Vector&lt;Observer&gt;</text>
<text x="42" y="272" font-size="12.5" fill="#1e293b">+register()</text>
<text x="42" y="290" font-size="12.5" fill="#1e293b">+clear()</text>
<text x="42" y="308" font-size="12.5" fill="#1e293b">+notifyObserver()</text>
<rect x="440" y="212" width="200" height="82" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="440" y1="242" x2="640" y2="242" stroke="#1e293b" stroke-width="1.2"/>
<line x1="440" y1="260" x2="640" y2="260" stroke="#1e293b" stroke-width="1.2"/>
<text x="540" y="232" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">ConcreteObserver</text>
<text x="454" y="280" font-size="12.5" fill="#1e293b">+update()</text>
<line x1="145" y1="195" x2="145" y2="138" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#obs-tri)"/>
<line x1="540" y1="212" x2="540" y2="126" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#obs-tri)"/>
<polygon points="260,256 271,249 282,256 271,263" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
<polyline points="282,256 340,256 340,83 440,83" fill="none" stroke="#1e293b" stroke-width="1.4"/>
<text x="275" y="242" font-size="12" font-weight="600" fill="#1e293b">1</text>
<text x="406" y="76" font-size="12" font-weight="600" fill="#1e293b">0..*</text>
<text x="350" y="73" font-size="11.5" fill="#2563eb" font-weight="600">-observerList</text>
</svg>
</div>
<div class="arch-diagram-note">注：教材 P210 强调聚合关系从 ConcreteSubject 指向抽象接口 Observer（而非 ConcreteObserver），体现了依赖倒置原则（DIP）。</div>
</div>

## 三、规范 Java 实现（`com.niufish.pattern.observer`）

> **JDK 弃用提示**：案例代码复用了 JDK 自带的 `java.util.Observable` 与 `java.util.Observer`；二者在 **Java 9 中已标记为 `@Deprecated(since="9")`**（实际工程多改用 `PropertyChangeListener`、响应式流或自定义接口）。此处严格保持与 `设计模式-案例代码` 包结构及 API 完全一致。

```java title=ConcreteSubject.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.observer
 * 
 * 文件名称 ConcreteSubject.java
 * 
 */
package com.niufish.pattern.observer;

import java.util.Observable;

/**
 * 具体的被观察者
 * <p>
 * <a href="ConcreteSubject.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteSubject extends Observable {
    
    /**
     * 持有的数据
     */
    private String _data = "";
    
    /**
     * @return 持有的数据
     */
    public String getData() {
        return _data;
    }
    
    /**
     * 改值
     * @param data 新的值
     */
    public void setData(String data) {
        if (!this._data.equals(data)){
            this._data = data;
            setChanged();
        }
        notifyObservers();
    }
}
```

```java title=ConcreteObserver.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.observer
 * 
 * 文件名称 ConcreteObserver.java
 * 
 */
package com.niufish.pattern.observer;

import java.util.Observable;
import java.util.Observer;

/**
 * 具体观察者
 * <p>
 * <a href="ConcreteObserver.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ConcreteObserver implements Observer {
    
    /**
     * 和被监视的对象挂钩
     * @param cs
     */
    public ConcreteObserver(ConcreteSubject cs){
        cs.addObserver(this);
    }
    
    /**
     * 更新自己
     * @see java.util.Observer#update(java.util.Observable, java.lang.Object)
     */
    public void update(Observable o, Object arg) {
        System.out.println("Data has been changed to:"+((ConcreteSubject)o).getData());
    }

}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.observer
 * 
 * 文件名称 Client.java
 * 
 */
package com.niufish.pattern.observer;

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
        ConcreteSubject cs = new ConcreteSubject();
        ConcreteObserver co = new ConcreteObserver(cs);
        cs.setData("hello");
    }
}
```

## 四、运行输出与教材案例对照

**预期控制台输出**：

```text
Data has been changed to:hello
```

**教材 P210–P211 教务秘书示例要点（自定义接口方案对照）**：
- 若考题要求**不依赖 JDK `Observable` / `Observer`**，可按图 8-19 自行声明两个接口：
  - `Subject`：`register(Observer)`、`clear(Observer)`、`notifyObserver()`
  - `Observer`：`update()`
- 具体主题 `TeachingSecretary` 内部使用线程安全的 `private Vector<Observer> observerList = new Vector<Observer>();` 维护教工观察者列表。
- **与 MVC 架构模式的联系**（课后习题 6）：模型（Model）充当被观察者（Subject），视图（View）充当观察者（Observer），模型状态改变时自动广播通知所有关联视图刷新，实现模型与视图的解耦。

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 注册与通知</div>
<div class="score-item-desc">必须包含 `setChanged()` + `notifyObservers()`（或自定义 `notifyObserver()` 遍历集合调用 `update()`）。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 依赖倒置</div>
<div class="score-item-desc">类图中聚合箭头指向抽象 `Observer` 接口而非具体类 `ConcreteObserver`，多重性为 `1` 对 `0..*`。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · Client 完整入口</div>
<div class="score-item-desc">创建主题与观察者并建立挂钩关系，调用 `setData("hello")` 触发状态变更通知。</div>
</div>
</div>
