---
title: 08 · 单例模式（Singleton）
order: 8
desc: 往年考过；纯享版白底黑字试卷（原书图 8-13 / 图 8-14 单例类图 + 零注释 com.niufish.pattern.singleton 完整 Java 实现）与下方解析
tags:
  - Java
  - 了解
---

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题</span>单例模式（Singleton）—— 教材图 8-13 / 图 8-14 与完整 Java 实现</div>
<p><strong>【题目】</strong>下图为教材图 8-13 单例设计模式与图 8-14 懒汉式单例设计模式的 UML 类图（带下划线成员表示 <code>static</code>）。请使用 Java 编写完整的可运行程序（包名 <code>com.niufish.pattern.singleton</code>），实现：① 线程安全的懒汉式单例类 <code>Singleton</code>（私有构造方法 + <code>synchronized</code> 静态工厂方法 <code>getInstance()</code>）；② 可继承的登记式单例类 <code>RegSingleton</code> 及其子类 <code>RegSingletonChild</code>；③ 客户端测试类 <code>Client</code>（依次验证上述单例的实例化与复用效果）。</p>
<div class="ep-svg-box"><svg viewBox="0 0 700 230" width="700" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-13 单例设计模式与图 8-14 懒汉式单例设计模式">
<defs>
<marker id="sg-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
<path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#111111" stroke-width="1.4"/>
</marker>
</defs>
<text x="160" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">图 8-13 单例设计模式</text>
<rect x="45" y="42" width="230" height="106" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="45" y1="74" x2="275" y2="74" stroke="#111111" stroke-width="1.2"/>
<line x1="45" y1="108" x2="275" y2="108" stroke="#111111" stroke-width="1.2"/>
<text x="160" y="63" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">Singleton</text>
<text x="58" y="96" font-size="12.2" fill="#111111">-someAttribute : Singleton</text>
<text x="58" y="132" font-size="12.2" fill="#111111">+someMethod() : Singleton</text>
<polyline points="275,95 308,95 308,184 160,184 160,150" fill="none" stroke="#111111" stroke-width="1.4" marker-end="url(#sg-arr)"/>
<text x="234" y="200" text-anchor="middle" font-size="11.5" font-weight="600" fill="#111111">creates</text>
<line x1="345" y1="16" x2="345" y2="216" stroke="#111111" stroke-width="1" stroke-dasharray="4,4"/>
<text x="520" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">图 8-14 懒汉式单例设计模式</text>
<rect x="380" y="42" width="260" height="122" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="380" y1="72" x2="640" y2="72" stroke="#111111" stroke-width="1.2"/>
<line x1="380" y1="104" x2="640" y2="104" stroke="#111111" stroke-width="1.2"/>
<text x="510" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="#111111">LazySingleton</text>
<text x="392" y="93" font-size="12" fill="#111111" text-decoration="underline">-minstance : LazySingleton = null</text>
<text x="392" y="127" font-size="12" fill="#111111">-LazySingleton()</text>
<text x="392" y="149" font-size="12" fill="#111111" text-decoration="underline">+getInstance() : LazySingleton</text>
<polyline points="640,103 674,103 674,194 510,194 510,166" fill="none" stroke="#111111" stroke-width="1.4" marker-end="url(#sg-arr)"/>
<text x="592" y="210" text-anchor="middle" font-size="11.5" font-weight="600" fill="#111111">creates</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Singleton.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.singleton;

public class Singleton {

    private static Singleton _uniqueInstance = null;

    private Singleton() {
        System.out.println("Singleton initialized");
    }

    synchronized public static Singleton getInstance() {
        if (_uniqueInstance == null) {
            _uniqueInstance = new Singleton();
        }
        return _uniqueInstance;
    }
}</code></pre>

<p class="ep-file">2. RegSingleton.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.singleton;

import java.util.HashMap;

public class RegSingleton {

    static private HashMap _registry = new HashMap();

    protected RegSingleton() {
        System.out.println("RegSingleton initialized");
    }

    static public RegSingleton getInstance(String name) {
        if (name == null) {
            return new RegSingleton();
        }
        if (_registry.get(name) == null) {
            try {
                _registry.put(name, Class.forName(name).newInstance());
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
        return (RegSingleton) _registry.get(name);
    }

}</code></pre>

<p class="ep-file">3. RegSingletonChild.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.singleton;

public class RegSingletonChild extends RegSingleton {

    public RegSingletonChild() {
        System.out.println("RegSingletonChild initialized");
    }

    static public RegSingletonChild getInstance() {
        return (RegSingletonChild) RegSingleton.getInstance("com.niufish.pattern.singleton.RegSingletonChild");
    }

}</code></pre>

<p class="ep-file">4. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.singleton;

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

    private static void line() {
        System.out.println("-------------------");
    }
}</code></pre>

</div>

## 解析

> **考情提示**：**往年考过**（创建型模式，教材 8.3.3 节 P199–P201）。复习重点是掌握 UML 中 **`static` 成员加下划线**的画法、私有构造方法、`synchronized` 懒汉式单例，以及 `com.niufish.pattern.singleton` 中登记式单例的完整结构。

### 模式核心定义与 3 个特点

- **定义**：保证一个类中只有一个实例存在，其他对象均共享同一个实例。
- **3 个特点**（教材 P200）：
  1. 单例类**只能有一个实例**；
  2. 单例类**必须自己创建**自己的唯一实例；
  3. 单例类**必须给所有其他对象提供**这一实例。
- **常见实现形式**：饿汉式、懒汉式、登记式（可继承）。
- **UML 语法考点**（教材 P200 原话）：**用下划线表示静态变量或者静态方法**。另外注意：图 8-14 中写 `-minstance`，而教材 P200 正文代码示例写 `private static LazySingleton m_instance = null;`。

### 预期控制台输出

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

- 第四次调用 `RegSingletonChild.getInstance()` 时，`_registry` 已缓存该类实例，不再重复执行构造方法，因此两根分隔线之间无新的初始化输出。

### 现代 JDK 弃用与线程安全提示

> **现代 JDK 提示**：`RegSingleton` 中的 `Class.forName(name).newInstance()` 在 **Java 9+** 中已被标记弃用（现代写法应使用 `Class.forName(name).getDeclaredConstructor().newInstance()`），且 `HashMap` 在多线程下非线程安全、子类公开构造方法也无法阻止外部直接 `new`。此处严格保留 `设计模式-案例代码` 原版实现。

### 答题采分点

<div class="score-grid">
<div class="score-item">
<div class="score-item-head">采分点 1 · 构造方法私有</div>
<div class="score-item-desc">经典 <code>Singleton</code> 的构造方法必须为 <code>private</code>，阻止外部直接 <code>new Singleton()</code>。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 2 · 线程安全与 static</div>
<div class="score-item-desc">静态字段 <code>_uniqueInstance</code> 与静态工厂方法 <code>synchronized public static Singleton getInstance()</code>；UML 类图中二者必须加下划线。</div>
</div>
<div class="score-item">
<div class="score-item-head">采分点 3 · 典型应用场景</div>
<div class="score-item-desc">数据库连接池、打印机管理、系统配置对象、线程池等需要全局唯一访问点的场合（课后习题 5）。</div>
</div>
</div>
