---
title: 单例模式（Singleton）
order: 8
desc: 往年考过；原书图 8-13 / 图 8-14 单例类图（含 static 下划线规范）+ com.niufish.pattern.singleton 完整 Java 实现（Singleton / RegSingleton / RegSingletonChild / Client）
tags:
  - Java
  - 了解
---

> **考情提示**：**往年考过**（创建型模式，教材 8.3.3 节 P199–P201）。复习重点是掌握 UML 中 **static 成员加下划线** 的画法、私有构造方法、`synchronized` 懒汉式单例，以及 `com.niufish.pattern.singleton` 中登记式单例的完整结构。

## 一、模式概述与 3 个核心特点

- **定义**：保证一个类中只有一个实例存在，其他对象均共享同一个实例。
- **3 个特点**（教材 P200）：
  1. 单例类**只能有一个实例**；
  2. 单例类**必须自己创建**自己的唯一实例；
  3. 单例类**必须给所有其他对象提供**这一实例。
- **常见实现形式**：饿汉式、懒汉式、登记式（可继承）。
- **UML 语法考点**（教材 P200 原话）：**用下划线表示静态变量或者静态方法**。

## 二、原书 UML 类图（严格仿书）

<div class="arch-diagram-card">
<div class="arch-diagram-title">
<span>图 8-13 单例设计模式 &amp; 图 8-14 懒汉式单例设计模式（教材 P199–P200）</span>
<span class="arch-badge-muted">原书复刻</span>
</div>
<div class="arch-diagram-svg-wrap">
<svg viewBox="0 0 700 230" width="700" height="230" xmlns="http://www.w3.org/2000/svg" font-family="ui-sans-serif, system-ui, -apple-system, sans-serif">
<defs>
<marker id="sg-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
<path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#1e293b" stroke-width="1.4"/>
</marker>
</defs>
<text x="160" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">图 8-13 单例设计模式</text>
<rect x="45" y="42" width="230" height="106" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
<line x1="45" y1="74" x2="275" y2="74" stroke="#1e293b" stroke-width="1.2"/>
<line x1="45" y1="108" x2="275" y2="108" stroke="#1e293b" stroke-width="1.2"/>
<text x="160" y="63" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Singleton</text>
<text x="58" y="96" font-size="12.2" fill="#1e293b">-someAttribute : Singleton</text>
<text x="58" y="132" font-size="12.2" fill="#1e293b">+someMethod() : Singleton</text>
<polyline points="275,95 308,95 308,184 160,184 160,150" fill="none" stroke="#1e293b" stroke-width="1.4" marker-end="url(#sg-arr)"/>
<text x="234" y="200" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563eb">creates</text>
<line x1="345" y1="16" x2="345" y2="216" stroke="#e2e8f0" stroke-width="1.4" stroke-dasharray="4,4"/>
<text x="520" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">图 8-14 懒汉式单例设计模式</text>
<rect x="380" y="42" width="260" height="122" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
<line x1="380" y1="72" x2="640" y2="72" stroke="#1e293b" stroke-width="1.2"/>
<line x1="380" y1="104" x2="640" y2="104" stroke="#1e293b" stroke-width="1.2"/>
<text x="510" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">LazySingleton</text>
<text x="392" y="93" font-size="12" fill="#1e293b" text-decoration="underline">-minstance : LazySingleton = null</text>
<text x="392" y="127" font-size="12" fill="#1e293b">-LazySingleton()</text>
<text x="392" y="149" font-size="12" fill="#1e293b" text-decoration="underline">+getInstance() : LazySingleton</text>
<polyline points="640,103 674,103 674,194 510,194 510,166" fill="none" stroke="#1e293b" stroke-width="1.4" marker-end="url(#sg-arr)"/>
<text x="592" y="210" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563eb">creates</text>
</svg>
</div>
<div class="arch-diagram-note">注：图 8-14 中带下划线的字段与方法表示 static；原书图写 -minstance，教材 P200 代码写 private static LazySingleton m_instance = null;。</div>
</div>

## 三、规范 Java 实现（`com.niufish.pattern.singleton`）

```java title=Singleton.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.singleton
 * 
 * 文件名称 Singleton.java
 * 
 */
package com.niufish.pattern.singleton;

/**
 * 线程安全的单例
 * <p>
 * <a href="Singleton.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Singleton {
    
    /**
     * 持有的自己
     */
    private static Singleton _uniqueInstance = null;
    
    /**
     * 私有构造子，保证外界无法直接实例化
     */
    private Singleton(){
        System.out.println("Singleton initialized");
    }
    
    /**
     * 静态工厂方法，返回此类的唯一实例
     * @return 自己
     */
    synchronized public static Singleton getInstance(){
        if (_uniqueInstance==null){
            _uniqueInstance = new Singleton();
        }
        return _uniqueInstance;
    }
}
```

```java title=RegSingleton.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.singleton
 * 
 * 文件名称 RegSingleton.java
 * 
 */
package com.niufish.pattern.singleton;

import java.util.HashMap;

/**
 * 可继承单例，但是子类不能够使线程安全
 * <p>
 * <a href="RegSingleton.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class RegSingleton {
    
    /**
     * 所有实例化了的类
     */
    static private HashMap _registry = new HashMap();
    
    /**
     * 保护的构造子
     */
    protected RegSingleton(){ 
        System.out.println("RegSingleton initialized");
    }
    
    /**
     * 静态工厂方法，返回此类的唯一实例
     * @param name 要的那个类名字
     * @return 要的那个类
     */
    static public RegSingleton getInstance(String name){
        if (name==null){
            return new RegSingleton();
        }
        if (_registry.get(name)==null){
            try{
                _registry.put(name,Class.forName(name).newInstance());
            }catch(Exception e){
                e.printStackTrace();
            }
        }
        return (RegSingleton)_registry.get(name);
    }
    
}
```

```java title=RegSingletonChild.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.singleton
 * 
 * 文件名称 RegSingletonChild.java
 * 
 */
package com.niufish.pattern.singleton;

/**
 * 可继承单例的子类
 * <p>
 * <a href="RegSingletonChild.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class RegSingletonChild extends RegSingleton {
    
    public RegSingletonChild(){
        System.out.println("RegSingletonChild initialized");
    }
    
    /**
     * 静态工厂方法，返回此类的唯一实例
     * @return 自己
     */
    static public RegSingletonChild getInstance(){
        return (RegSingletonChild)RegSingleton.getInstance("com.niufish.pattern.singleton.RegSingletonChild");
    }
    
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.singleton
 * 
 * 文件名称 Client.java
 * 
 */
package com.niufish.pattern.singleton;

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
        Singleton s1 = Singleton.getInstance();
        line();
        RegSingleton s2 = RegSingleton.getInstance(null);
        line();
        RegSingletonChild s3 = RegSingletonChild.getInstance();
        line();
        RegSingletonChild s4 = RegSingletonChild.getInstance();
        line();
    }

    /**
     * 画条线
     */
    private static void line() {
        System.out.println("-------------------");
    }
}
```

## 四、运行输出与易错点提示

**预期控制台输出**：

```text
Singleton initialized
-------------------
RegSingleton initialized
-------------------
RegSingleton initialized
RegSingletonChild initialized
-------------------
-------------------
```

> **现代 JDK 提示**：`RegSingleton` 中的 `Class.forName(name).newInstance()` 在 Java 9+ 中已被标记弃用（现代写法应使用 `Class.forName(name).getDeclaredConstructor().newInstance()`），且 `HashMap` 在多线程下非线程安全。此处完整保留 `设计模式-案例代码` 原版实现。

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 构造方法私有</div>
<div class="score-item-desc">经典 `Singleton` 的构造方法必须为 `private`，阻止外部 `new Singleton()`。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 线程安全与 static</div>
<div class="score-item-desc">静态字段 `_uniqueInstance` 与静态工厂方法 `synchronized public static Singleton getInstance()`；类图中二者必须加下划线。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · 典型应用场景</div>
<div class="score-item-desc">数据库连接池、打印机管理、系统配置对象、线程池等需要全局唯一访问点的场合（课后习题 5）。</div>
</div>
</div>
