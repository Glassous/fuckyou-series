---
title: 04 · 模板方法模式（Template Method）
desc: 二级重点：原书图 8-18 结构图 + 相机拍照案例（Template/SonyCamera/NikonCamera）+ 完整 Client.java
order: 4
tags: ["Java", "重点"]
---

> **考情定位**：行为型模式 · **P1 二级重点**（教材 P206–P209，图 8-18）。
> **核心定义**：定义一个操作中的算法的骨架，而将一些步骤延迟到子类中完成，使得子类可以不改变一个算法的结构即可重定义该算法的某些特定步骤（**好莱坞法则**：“别找我们，我们会去找你”）。
> **2 个角色**：`AbstractClass`（抽象模板类）、`ConcreteClass`（具体模板类）。

---

## 一、原书标准结构图（严格还原教材）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>图 8-18 模板方法设计模式（标准结构图，P207）</span>
    <span class="arch-badge-key" style="padding:2px 8px;border-radius:999px;font-size:11px;border:1px solid;">继承复用</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 460 280" width="440" height="260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="tm-ext" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
      </defs>
      <!-- Top: AbstractClass -->
      <rect x="105" y="18" width="250" height="106" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="105" y1="48" x2="355" y2="48" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="105" y1="60" x2="355" y2="60" stroke="#1e293b" stroke-width="1.2"/>
      <text x="230" y="38" text-anchor="middle" font-size="13" font-weight="700" font-style="italic" fill="#0f172a">AbstractClass</text>
      <text x="120" y="78" font-size="12" fill="#0f172a">+primitiveOperation1()</text>
      <text x="120" y="96" font-size="12" fill="#0f172a">+primitiveOperation2()</text>
      <text x="120" y="114" font-size="12" font-weight="700" fill="#1d4ed8">+templateMethod()</text>
      <!-- Bottom: ConcreteClass -->
      <rect x="105" y="172" width="250" height="88" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="105" y1="200" x2="355" y2="200" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="105" y1="214" x2="355" y2="214" stroke="#1e293b" stroke-width="1.2"/>
      <text x="230" y="191" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ConcreteClass</text>
      <text x="120" y="232" font-size="12" fill="#0f172a">+primitiveOperation1()</text>
      <text x="120" y="250" font-size="12" fill="#0f172a">+primitiveOperation2()</text>
      <!-- Inheritance line -->
      <line x1="230" y1="172" x2="230" y2="126" stroke="#1e293b" stroke-width="1.5" marker-end="url(#tm-ext)"/>
    </svg>
  </div>
  <div class="arch-diagram-note">实线空心三角表示<strong>继承</strong>；抽象类中有 4 种方法：<strong>模板方法</strong>（常为 <code>final</code>）、<strong>抽象方法</strong>、<strong>具体方法</strong>、<strong>钩子方法</strong>。</div>
</div>

---

## 二、原书案例题干（相机拍照，P208）

> 某拍照系统支持索尼（`SonyCamera`）与尼康（`NikonCamera`）两款相机。拍照的整体流程固定（先使用具体品牌相机拍照 `useCamera(type)`，再统一完成成像处理 `finishPhoto(type)`），但不同品牌的拍照操作细节不同。请使用**模板方法模式**实现抽象类 `Template` 及其两个具体子类，并给出包含 `Client.java` 的完整 Java 代码。

---

## 三、规范 Java 完整实现（`com.niufish.pattern.templateMethod`）

```java title=Template.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.templateMethod
 *
 * 文件名称 Template.java
 *
 */
package com.niufish.pattern.templateMethod;

/**
 * 抽象模板角色：定义相机拍照算法骨架
 * <p>
 * <a href="Template.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public abstract class Template {

    /**
     * 相机型号字段
     */
    protected String _type;

    /**
     * 构造方法，初始化相机型号
     * @param type 相机型号
     */
    public Template(String type) {
        this._type = type;
    }

    /**
     * 抽象方法：使用具体相机拍照，延迟到子类实现
     * @param type 相机型号
     */
    protected abstract void useCamera(String type);

    /**
     * 具体方法：统一的完成拍照收尾逻辑，禁止子类重写
     * @param type 相机型号
     */
    public final void finishPhoto(String type) {
        System.out.println("使用 " + type + " 完成照片成像与保存");
    }

    /**
     * 模板方法：给出拍照逻辑的固定骨架，用 final 防止子类篡改流程
     */
    public final void photo() {
        useCamera(_type);
        finishPhoto(_type);
    }
}
```

```java title=SonyCamera.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.templateMethod
 *
 * 文件名称 SonyCamera.java
 *
 */
package com.niufish.pattern.templateMethod;

/**
 * 具体模板角色：索尼相机
 * <p>
 * <a href="SonyCamera.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class SonyCamera extends Template {

    /**
     * 构造方法
     * @param type 相机型号
     */
    public SonyCamera(String type) {
        super(type);
    }

    /**
     * @see com.niufish.pattern.templateMethod.Template#useCamera(java.lang.String)
     */
    protected void useCamera(String type) {
        System.out.println("Sony 相机 [" + type + "] 正在高速对焦并按下快门...");
    }
}
```

```java title=NikonCamera.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.templateMethod
 *
 * 文件名称 NikonCamera.java
 *
 */
package com.niufish.pattern.templateMethod;

/**
 * 具体模板角色：尼康相机
 * <p>
 * <a href="NikonCamera.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class NikonCamera extends Template {

    /**
     * 构造方法
     * @param type 相机型号
     */
    public NikonCamera(String type) {
        super(type);
    }

    /**
     * @see com.niufish.pattern.templateMethod.Template#useCamera(java.lang.String)
     */
    protected void useCamera(String type) {
        System.out.println("Nikon 相机 [" + type + "] 正在光学取景并按下快门...");
    }
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.templateMethod
 *
 * 文件名称 Client.java
 *
 */
package com.niufish.pattern.templateMethod;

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
        Template sony = new SonyCamera("Sony A7M4");
        sony.photo();

        Template nikon = new NikonCamera("Nikon Z8");
        nikon.photo();
    }
}
```

### 运行输出

```text
Sony 相机 [Sony A7M4] 正在高速对焦并按下快门...
使用 Sony A7M4 完成照片成像与保存
Nikon 相机 [Nikon Z8] 正在光学取景并按下快门...
使用 Nikon Z8 完成照片成像与保存
```

---

## 四、考试采分点

<div class="score-grid">
  <div class="score-item">
    <div class="score-item-head">采分点 1 · final 模板方法</div>
    <div class="score-item-desc"><code>public final void photo()</code> 定义固定调用骨架，防止子类重写改变算法流程。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 2 · 抽象步骤方法</div>
    <div class="score-item-desc"><code>protected abstract void useCamera(String type);</code> 将可变步骤延迟到子类实现。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 3 · 具体子类实现</div>
    <div class="score-item-desc"><code>SonyCamera</code> 与 <code>NikonCamera</code> 继承 <code>Template</code>，调用 <code>super(type)</code> 并实现抽象方法。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 4 · Client 面向抽象</div>
    <div class="score-item-desc">用 <code>Template</code> 父类引用接收子类对象并统一调用模板方法 <code>photo()</code>。</div>
  </div>
</div>
