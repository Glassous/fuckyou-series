---
title: 03 · 代理模式（Proxy）
desc: 二级重点：纯享版白底黑字试卷（原书图 8-16 + 电话销售案例零注释完整 Java 实现）与下方解析及采分点
order: 3
tags: ["Java", "重点"]
---

## 例题：电话销售系统（教材图 8-16 · P202–P203）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">例题</span>代理模式 —— 电话销售系统（教材图 8-16，P202–P203）</div>
<p><strong>【题目】</strong>某手机厂商通过代理商进行电话销售（<code>PhoneSaler</code>）。真实销售商（<code>Saler</code>）负责完成核心的卖手机业务，而代理销售商（<code>ProxySaler</code>）在代理销售前后可以增加赠送礼品（<code>zengSong()</code>）等附加服务，并按需创建真实销售商实例（懒加载）。请画出代理模式 UML 类图，使用<strong>代理模式</strong>实现该系统，并给出完整 <code>Client.java</code> 测试类。</p>
<div class="ep-svg-box"><svg viewBox="0 0 560 280" width="520" height="260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="图 8-16 代理设计模式标准结构图">
<defs>
<marker id="px16-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#111111" stroke-width="1.4"/></marker>
</defs>
<rect x="195" y="20" width="170" height="82" fill="#f5f5f5" stroke="#111111" stroke-width="1.5"/>
<line x1="195" y1="56" x2="365" y2="56" stroke="#111111" stroke-width="1.2"/>
<line x1="195" y1="70" x2="365" y2="70" stroke="#111111" stroke-width="1.2"/>
<text x="280" y="36" text-anchor="middle" font-size="11" fill="#111111">&laquo;接口&raquo;</text>
<text x="280" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Subject</text>
<text x="208" y="88" font-size="12" fill="#111111">+someMethod()</text>
<rect x="48" y="160" width="170" height="72" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="48" y1="188" x2="218" y2="188" stroke="#111111" stroke-width="1.2"/>
<line x1="48" y1="202" x2="218" y2="202" stroke="#111111" stroke-width="1.2"/>
<text x="133" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">RealSubject</text>
<text x="60" y="220" font-size="12" fill="#111111">+someMethod()</text>
<rect x="342" y="160" width="170" height="72" fill="#ffffff" stroke="#111111" stroke-width="1.5"/>
<line x1="342" y1="188" x2="512" y2="188" stroke="#111111" stroke-width="1.2"/>
<line x1="342" y1="202" x2="512" y2="202" stroke="#111111" stroke-width="1.2"/>
<text x="427" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#111111">Proxy</text>
<text x="354" y="220" font-size="12" fill="#111111">+someMethod()</text>
<polyline points="133,160 133,132 280,132 280,104" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#px16-impl)"/>
<polyline points="427,160 427,132 280,132 280,104" fill="none" stroke="#111111" stroke-width="1.4" stroke-dasharray="6,4"/>
<polyline points="427,232 427,258 133,258 133,232" fill="none" stroke="#111111" stroke-width="1.4"/>
<text x="142" y="250" font-size="11.5" font-weight="600" fill="#111111">-realSubject</text>
</svg></div>
<div class="ep-ans-head">【标准答案（Java 完整实现）】</div>
<p class="ep-file">1. PhoneSaler.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.proxy;

public abstract class PhoneSaler {
    public abstract void salePhone();
}</code></pre>

<p class="ep-file">2. Saler.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.proxy;

public class Saler extends PhoneSaler {

    public void salePhone() {
        System.out.println("真实销售商：完成手机销售并收款");
    }
}</code></pre>

<p class="ep-file">3. ProxySaler.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.proxy;

public class ProxySaler extends PhoneSaler {

    private Saler _realSaler = null;

    public void zengSong() {
        System.out.println("代理销售商：购机前赠送精美配件大礼包");
    }

    public void salePhone() {
        zengSong();
        if (_realSaler == null) {
            _realSaler = new Saler();
        }
        _realSaler.salePhone();
    }
}</code></pre>

<p class="ep-file">4. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.proxy;

public class Client {

    public static void main(String[] args) {
        PhoneSaler ps = new ProxySaler();
        ps.salePhone();
    }
}</code></pre>

</div>

## 解析与采分点

- **考情定位**：结构型模式 · **P1 二级重点**（教材 P201–P204，图 8-16）。
- **核心定义**：为其他对象提供一种代理以控制对这个对象的访问，在客户端和目标对象之间起中介作用。
- **3 个角色对照**：
  - `Subject`（抽象主题）↔ `PhoneSaler`
  - `RealSubject`（真实主题）↔ `Saler`
  - `Proxy`（代理角色）↔ `ProxySaler`
- **原书细节与易错点**：
  - 原书图 8-16 为典型**倒三角布局**：`Proxy` 与 `RealSubject` 均实现共同抽象主题 `Subject`，底部实线表示 `Proxy` 持有 `-realSubject` 引用。
  - 教材 P203 电话销售案例采用抽象类 `PhoneSaler`（`extends`）而非接口（`implements`），两者在 Java 中均为合规的抽象主题写法；若按具体案例重绘类图，将虚线实现箭头改为实线继承箭头即可。
  - 私有字段 `_realSaler` 遵循下划线前缀规范，并在 `salePhone()` 中判空懒加载，体现代理模式对真实对象创建的控制能力。

### 预期控制台输出

```text
代理销售商：购机前赠送精美配件大礼包
真实销售商：完成手机销售并收款
```

### 4 个考试采分点

<div class="score-grid">
  <div class="score-item">
    <div class="score-item-head">采分点 1 · 共同抽象主题</div>
    <div class="score-item-desc"><code>Saler</code> 与 <code>ProxySaler</code> 必须同时继承抽象类 <code>PhoneSaler</code>（或实现共同接口 <code>Subject</code>）。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 2 · 代理持有真实引用</div>
    <div class="score-item-desc"><code>ProxySaler</code> 内部声明私有字段 <code>_realSaler</code>，在调用时按需判空懒初始化。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 3 · 附加控制与委托</div>
    <div class="score-item-desc">在 <code>salePhone()</code> 中先执行代理增强（<code>zengSong()</code>），再委托 <code>_realSaler.salePhone()</code>。</div>
  </div>
  <div class="score-item">
    <div class="score-item-head">采分点 4 · Client 面向抽象</div>
    <div class="score-item-desc"><code>PhoneSaler ps = new ProxySaler(); ps.salePhone();</code>，客户端不直接依赖 <code>Saler</code>。</div>
  </div>
</div>
