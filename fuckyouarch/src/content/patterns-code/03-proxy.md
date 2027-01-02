---
title: 03 · 代理模式（Proxy）
desc: 二级重点：原书图 8-16 结构图 + 电话销售案例（PhoneSaler/Saler/ProxySaler）+ 完整 Client.java
order: 3
tags: ["Java", "重点"]
---

> **考情定位**：结构型模式 · **P1 二级重点**（教材 P201–P204，图 8-16）。
> **核心定义**：为其他对象提供一种代理以控制对这个对象的访问，在客户端和目标对象之间起中介作用。
> **3 个角色**：`Subject`（抽象主题）、`RealSubject`（真实主题）、`Proxy`（代理角色）。

---

## 一、原书标准结构图（严格还原教材）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>图 8-16 代理设计模式（标准结构图，P202）</span>
    <span class="arch-badge-key" style="padding:2px 8px;border-radius:999px;font-size:11px;border:1px solid;">倒三角布局</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 560 280" width="520" height="260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
      <defs>
        <marker id="px-impl" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
          <polygon points="0,1 11,6 0,11" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
        </marker>
      </defs>
      <!-- Top center: Subject -->
      <rect x="195" y="20" width="170" height="82" fill="#f8fafc" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="195" y1="56" x2="365" y2="56" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="195" y1="70" x2="365" y2="70" stroke="#1e293b" stroke-width="1.2"/>
      <text x="280" y="36" text-anchor="middle" font-size="11" fill="#475569">&laquo;接口&raquo;</text>
      <text x="280" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Subject</text>
      <text x="208" y="88" font-size="12" fill="#0f172a">+someMethod()</text>
      <!-- Bottom left: RealSubject -->
      <rect x="48" y="160" width="170" height="72" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="48" y1="188" x2="218" y2="188" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="48" y1="202" x2="218" y2="202" stroke="#1e293b" stroke-width="1.2"/>
      <text x="133" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">RealSubject</text>
      <text x="60" y="220" font-size="12" fill="#0f172a">+someMethod()</text>
      <!-- Bottom right: Proxy -->
      <rect x="342" y="160" width="170" height="72" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
      <line x1="342" y1="188" x2="512" y2="188" stroke="#1e293b" stroke-width="1.2"/>
      <line x1="342" y1="202" x2="512" y2="202" stroke="#1e293b" stroke-width="1.2"/>
      <text x="427" y="179" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Proxy</text>
      <text x="354" y="220" font-size="12" fill="#0f172a">+someMethod()</text>
      <!-- Realization lines -->
      <polyline points="133,160 133,132 280,132 280,104" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4" marker-end="url(#px-impl)"/>
      <polyline points="427,160 427,132 280,132 280,104" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="6,4"/>
      <!-- Bottom association line (Proxy -> RealSubject) -->
      <polyline points="427,232 427,258 133,258 133,232" fill="none" stroke="#1e293b" stroke-width="1.4"/>
      <text x="142" y="250" font-size="11.5" font-weight="600" fill="#334155">-realSubject</text>
    </svg>
  </div>
  <div class="arch-diagram-note">原书细节：<code>Proxy</code> 与 <code>RealSubject</code> 均实现 <code>Subject</code>；底部实线表示 <code>Proxy</code> 持有 <code>-realSubject</code> 引用。</div>
</div>

---

## 二、原书案例题干（电话销售系统，P203）

> 某手机厂商通过代理商进行电话销售（`PhoneSaler`）。真实销售商（`Saler`）负责完成核心的卖手机业务，而代理销售商（`ProxySaler`）在代理销售前后可以增加赠送礼品（`zengSong()`）等附加服务，并按需创建真实销售商实例（懒加载）。请使用**代理模式**实现该系统，并给出完整 `Client.java` 测试类。

---

## 三、规范 Java 完整实现（`com.niufish.pattern.proxy`）

```java title=PhoneSaler.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.proxy
 *
 * 文件名称 PhoneSaler.java
 *
 */
package com.niufish.pattern.proxy;

/**
 * 抽象主题角色：电话销售抽象类
 * <p>
 * <a href="PhoneSaler.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public abstract class PhoneSaler {

    /**
     * 销售手机的抽象方法
     */
    public abstract void salePhone();
}
```

```java title=Saler.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.proxy
 *
 * 文件名称 Saler.java
 *
 */
package com.niufish.pattern.proxy;

/**
 * 真实主题角色：真正负责卖手机的销售商
 * <p>
 * <a href="Saler.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class Saler extends PhoneSaler {

    /**
     * @see com.niufish.pattern.proxy.PhoneSaler#salePhone()
     */
    public void salePhone() {
        System.out.println("真实销售商：完成手机销售并收款");
    }
}
```

```java title=ProxySaler.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.proxy
 *
 * 文件名称 ProxySaler.java
 *
 */
package com.niufish.pattern.proxy;

/**
 * 代理角色：电话销售代理商
 * <p>
 * <a href="ProxySaler.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public class ProxySaler extends PhoneSaler {

    /**
     * 持有的真实销售商引用（懒加载）
     */
    private Saler _realSaler = null;

    /**
     * 代理商附加服务：购机赠送礼品
     */
    public void zengSong() {
        System.out.println("代理销售商：购机前赠送精美配件大礼包");
    }

    /**
     * @see com.niufish.pattern.proxy.PhoneSaler#salePhone()
     */
    public void salePhone() {
        zengSong();
        if (_realSaler == null) {
            _realSaler = new Saler();
        }
        _realSaler.salePhone();
    }
}
```

```java title=Client.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.proxy
 *
 * 文件名称 Client.java
 *
 */
package com.niufish.pattern.proxy;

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
        PhoneSaler ps = new ProxySaler();
        ps.salePhone();
    }
}
```

### 运行输出

```text
代理销售商：购机前赠送精美配件大礼包
真实销售商：完成手机销售并收款
```

---

## 四、考试采分点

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
