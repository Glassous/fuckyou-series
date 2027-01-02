---
title: 04 · 模板方法模式（Template Method）
desc: 二级重点：纯享版白底黑字试卷（原书图 8-18 + 相机拍照案例零注释完整 Java 实现）与下方解析及采分点
order: 4
tags: ["Java", "重点"]
---

## 例题：相机拍照系统（教材图 8-18 · P207–P208）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题</span>模板方法模式 —— 相机拍照系统（教材图 8-18，P207–P208）</div>
<p><strong>【题目】</strong>某拍照系统支持索尼（<code>SonyCamera</code>）与尼康（<code>NikonCamera</code>）两款相机。拍照的整体流程固定（先使用具体品牌相机拍照 <code>useCamera(type)</code>，再统一完成成像处理 <code>finishPhoto(type)</code>），但不同品牌的拍照操作细节不同。请画出模板方法模式 UML 类图，使用<strong>模板方法模式</strong>实现抽象类 <code>Template</code> 及其两个具体子类，并给出包含 <code>Client.java</code> 的完整 Java 代码。</p>
<div class="ep-svg-box"><svg viewBox="0 0 460 280" width="440" height="260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-18 模板方法设计模式标准结构图">
<defs>
<marker id="tm18-ext" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="105" y="18" width="250" height="106" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="105" y1="48" x2="355" y2="48" stroke="#111111" stroke-width="1.2"/>
<line x1="105" y1="60" x2="355" y2="60" stroke="#111111" stroke-width="1.2"/>
<text x="230" y="38" text-anchor="middle" font-size="13" font-weight="700" font-style="italic" fill="#111111">AbstractClass</text>
<text x="120" y="78" font-size="12" fill="#111111">+primitiveOperation1()</text>
<text x="120" y="96" font-size="12" fill="#111111">+primitiveOperation2()</text>
<text x="120" y="114" font-size="12" font-weight="700" fill="#111111">+templateMethod()</text>
<rect x="105" y="172" width="250" height="88" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="105" y1="200" x2="355" y2="200" stroke="#111111" stroke-width="1.2"/>
<line x1="105" y1="214" x2="355" y2="214" stroke="#111111" stroke-width="1.2"/>
<text x="230" y="191" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">ConcreteClass</text>
<text x="120" y="232" font-size="12" fill="#111111">+primitiveOperation1()</text>
<text x="120" y="250" font-size="12" fill="#111111">+primitiveOperation2()</text>
<line x1="230" y1="172" x2="230" y2="126" stroke="#111111" stroke-width="1.5" marker-end="url(#tm18-ext)"/>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. Template.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.templateMethod;

public abstract class Template {

    protected String _type;

    public Template(String type) {
        this._type = type;
    }

    protected abstract void useCamera(String type);

    public final void finishPhoto(String type) {
        System.out.println("使用 " + type + " 完成照片成像与保存");
    }

    public final void photo() {
        useCamera(_type);
        finishPhoto(_type);
    }
}</code></pre>

<p class="ep-file">2. SonyCamera.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.templateMethod;

public class SonyCamera extends Template {

    public SonyCamera(String type) {
        super(type);
    }

    protected void useCamera(String type) {
        System.out.println("Sony 相机 [" + type + "] 正在高速对焦并按下快门...");
    }
}</code></pre>

<p class="ep-file">3. NikonCamera.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.templateMethod;

public class NikonCamera extends Template {

    public NikonCamera(String type) {
        super(type);
    }

    protected void useCamera(String type) {
        System.out.println("Nikon 相机 [" + type + "] 正在光学取景并按下快门...");
    }
}</code></pre>

<p class="ep-file">4. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.templateMethod;

public class Client {

    public static void main(String[] args) {
        Template sony = new SonyCamera("Sony A7M4");
        sony.photo();

        Template nikon = new NikonCamera("Nikon Z8");
        nikon.photo();
    }
}</code></pre>

</div>

## 解析与采分点

- **考情定位**：行为型模式 · **P1 二级重点**（教材 P206–P209，图 8-18）。
- **核心定义**：定义一个操作中的算法的骨架，而将一些步骤延迟到子类中完成，使得子类可以不改变一个算法的结构即可重定义该算法的某些特定步骤（**好莱坞法则**：“别找我们，我们会去找你”）。
- **2 个角色对照**：
  - `AbstractClass`（抽象模板类，UML 中斜体类名）↔ `Template`
  - `ConcreteClass`（具体模板类）↔ `SonyCamera`、`NikonCamera`
- **抽象类中的 4 种方法与易错点**：
  - **模板方法**（`photo()`）：定义算法骨架，务必加 `final` 防止子类篡改执行顺序。
  - **抽象方法**（`useCamera(String type)`）：声明为 `protected abstract`，延迟到子类实现。
  - **具体方法**（`finishPhoto(String type)`）：所有子类共享的固定步骤，可加 `final` 防止误改。
  - **钩子方法（Hook Method）**：可选的默认空实现或返回布尔值的方法，允许子类按需挂接控制流程。
  - 注意 `protected String _type;` 成员字段遵循下划线前缀规范，具体子类构造方法须显式调用 `super(type)`。

### 预期控制台输出

```text
Sony 相机 [Sony A7M4] 正在高速对焦并按下快门...
使用 Sony A7M4 完成照片成像与保存
Nikon 相机 [Nikon Z8] 正在光学取景并按下快门...
使用 Nikon Z8 完成照片成像与保存
```

### 4 个考试采分点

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
