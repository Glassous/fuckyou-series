---
title: Java 编码规范与 11 套实现总索引
desc: 纯享版白底黑字试卷排版说明、课程配套 com.niufish.pattern 核心编码规范、两段录音考情优先级总表与全部 11 套代码实现索引
order: 0
tags: ["超重要", "Java", "重点"]
---

> 本专题专为软件体系结构压轴 **20 分 Java 设计模式编程题** 打造。全专题采用**纯享版白底黑字试卷格式**：每道例题将**题目 + 原书黑白 UML 类图 + 零注释完整 Java 答案（含 `Client.java`）**连成一个独立打印纸整体，考前可直接对照默写；**通用结构图、运行输出、原书细节与采分点解析**统一放在试卷下方，做到「做题默写零干扰，复盘解析全覆盖」。

---

## 一、纯享版试卷规范与核心编码约束

本专题所有标准答案严格对齐课程配套 `设计模式-案例代码.zip`（`com.niufish.pattern`）的核心结构约定，并按考场手写要求精简为**零注释纯代码**：

| 规范项 | 统一要求 | 示例 |
|---|---|---|
| **1. 纯享试卷结构** | 题目 + 原书黑白 UML 图 + 零注释完整 Java 答案连成一体；解析统一置于下方 | 试卷内代码无 `/*`、`/**`、`//` 注释 |
| **2. 包名命名** | 保留 `com.niufish.pattern.<patternName>`（小驼峰） | `package com.niufish.pattern.factoryMethod;` |
| **3. 成员字段前缀** | 私有（`private`）与受保护（`protected`）成员字段统一加下划线前缀 `_` | `private Saler _realSaler = null;` |
| **4. 独立类组织** | 类图中的每个接口、抽象类、具体类均独立成块，类名与方法签名严格对齐类图 | `Car.java`、`FordFactory.java` |
| **5. 必含客户端入口** | 每道题、每个变体**必写完整 `Client.java`**，含 `public static void main(String[] args)` | `public class Client { ... }` |
| **6. 面向抽象编程** | `Client.java` 左侧变量声明必须写接口或抽象类类型，右侧才写具体实现类 | `CarFactory f = new FordFactory();` |

### 纯试卷零注释范例（考场默写格式）

<div class="exam-paper">
<div class="ep-title"><span class="ep-tag">格式范例</span>纯享版零注释 Java 作答模板（抽象接口 + 实现类 + Client）</div>
<div class="ep-ans-head">【标准答案（零注释范例）】</div>
<p class="ep-file">1. Product.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.demo;

public interface Product {
    void execute();
}</code></pre>

<p class="ep-file">2. ConcreteProduct.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.demo;

public class ConcreteProduct implements Product {

    private String _name;

    public ConcreteProduct(String name) {
        this._name = name;
    }

    public void execute() {
        System.out.println("执行产品：" + _name);
    }
}</code></pre>

<p class="ep-file">3. Client.java</p>

<pre class="ep-code"><code>package com.niufish.pattern.demo;

public class Client {

    public static void main(String[] args) {
        Product product = new ConcreteProduct("Demo");
        product.execute();
    }
}</code></pre>

</div>

:::tip 阅卷提醒：面向抽象编程
在 `Client.java` 中声明变量时，**左侧必须写接口或抽象类类型**（如 `CarFactory factory = new FordFactory();`、`Car car = factory.factory();`），右侧才写具体实现类。这是体现**依赖倒置原则（DIP）**和**开闭原则（OCP）**的核心采分点；同时试卷上无需花时间抄写冗长 Javadoc，把精力全部用在**类名、继承/实现关系、方法签名、下划线字段与完整 `Client.main`** 上。
:::

---

## 二、两段录音考情优先级总表

根据课程两段复习录音对压轴编程题的口风提示，按命中概率分为四档：

| 优先级 | 设计模式 | 类型 | 教材页码 / 原图 | 录音提示与备考策略 |
|---|---|---|---|---|
| **P0 · 头号压轴** | **工厂方法（Factory Method）** | 创建型 | P195–P197 / 图 8-9, 8-10 | 录音重点强调；必须会画原书图并手写 2 工厂标准版及 **3–4 工厂变体** |
| **P0 · 头号压轴** | **抽象工厂（Abstract Factory）** | 创建型 | P197–P199 / 图 8-11, 8-12 | **题干不给客户端代码！**必须把图上所有框、所有方法及 `Client.java` 全部写出来 |
| **P1 · 二级重点** | **代理模式（Proxy）** | 结构型 | P201–P204 / 图 8-16 | 经典结构型常考；掌握电话销售案例与 `_realSaler` 懒加载 |
| **P1 · 二级重点** | **模板方法（Template Method）** | 行为型 | P206–P209 / 图 8-18 | 区分模板方法、抽象方法、具体方法、钩子方法与 `final` 修饰 |
| **P1 · 二级重点** | **状态模式（State）** | 行为型 | P214–P217 / 图 8-21, 8-22 | 教材课后习题 7 明确要求补全程序入口与初始化 |
| **P2 · 查漏防冷门** | **责任链（Chain of Responsibility）** | 行为型 | P212–P214 / 图 8-20 | 掌握纯/不纯责任链与 `successor` 自聚合传递 |
| **P2 · 查漏防冷门** | **策略模式（Strategy）** | 行为型 | P182–P184 / 图 8-5 | 教材 8.1.1 导论案例；OCP 最佳体现 |
| **P3 · 去年已考** | **观察者（Observer）** | 行为型 | P209–P212 / 图 8-19 | 去年已考，理解结构与 `Observable`/`Observer` 通知机制即可 |
| **P3 · 往年考过** | **单例模式（Singleton）** | 创建型 | P199–P201 / 图 8-13, 8-14 | 往年考过；注意私有构造、静态实例与静态方法下划线 |
| **P3 · 大概率不考** | **适配器（Adapter）** | 结构型 | P204–P206 / 图 8-17 | 录音提示大概率不考；只需分清类适配器与对象适配器 |

---

## 三、全部 11 套实现快速跳转索引

| 序号 | 专题文档 | 对应包名 `com.niufish.pattern.*` | 核心案例 / 实际实现类 | 优先级 |
|---|---|---|---|---|
| 00 | [规范与总索引](/patterns-code/00-spec-and-index) | — | 纯享试卷规范 + 考情表 + 总索引 | 必读 |
| 01 | [工厂方法模式](/patterns-code/01-factory-method) | `.factoryMethod` | 汽车工厂 `Car`/`CarFactory`/`Ford`/`Benz` + **4 工厂变体**（`BMW`/`Audi`） | **P0** |
| 02 | [抽象工厂模式](/patterns-code/02-abstract-factory) | `.abstractFactory` | IT 企业产品族 `Enterprise`/`ToolKit`/`DB` + **3 工厂变体**（`Oracle`） | **P0** |
| 03 | [代理模式](/patterns-code/03-proxy) | `.proxy` | 电话销售 `PhoneSaler`/`Saler`/`ProxySaler`/`Client` | **P1** |
| 04 | [模板方法模式](/patterns-code/04-template-method) | `.templateMethod` | 相机拍照 `Template`/`SonyCamera`/`NikonCamera`/`Client` | **P1** |
| 05 | [观察者模式](/patterns-code/05-observer) | `.observer` | JDK `Observable`/`Observer`：`ConcreteSubject`/`ConcreteObserver`/`Client`（附教务秘书对照） | P3（去年已考） |
| 06 | [状态模式](/patterns-code/06-state) | `.state` | `State`/`ConcreteStateA`/`ConcreteStateB`/`Context`/`Client`（附地铁验票门状态机） | **P1** |
| 07 | [适配器模式](/patterns-code/07-adapter) | `.adapter.forClass` / `.adapter.forObject` | 类适配器 + 对象适配器两套 `Target`/`Adaptee`/`Adapter`/`Client`（附 CAD 案例对照） | P3（大概率不考） |
| 08 | [单例模式](/patterns-code/08-singleton) | `.singleton` | 线程安全懒汉式 `Singleton` + 登记式 `RegSingleton`/`RegSingletonChild`/`Client` | P3（往年考过） |
| 09 | [策略模式](/patterns-code/09-strategy) | `.strategy` | `Strategy`/`ConcreteStrategyA`～`C`/`Context`/`Client`（附 `AeroCraft` 演进对照） | P2 |
| 10 | [责任链模式](/patterns-code/10-chain-of-responsibility) | `.chainOfResponsibility` | `Handler`/`ConcreteHandler1`/`ConcreteHandler2`/`Client` 链式传递 | P2 |
