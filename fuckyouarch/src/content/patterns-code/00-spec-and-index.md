---
title: Java 编码规范与 11 套实现总索引
desc: 对齐课程《设计模式-案例代码.zip》的统一编码规范、两段录音考情优先级总表与全部 11 套代码实现快速跳转索引
order: 0
tags: ["超重要", "Java", "重点"]
---

> 本专题专为软件体系结构压轴 **20 分 Java 设计模式编程题** 打造。全部代码严格遵守课程配套 `设计模式-案例代码.zip`（`com.niufish.pattern`）编码规范，每道题与每个变体均配齐**教材原书级 UML 类图**、**独立类 Java 源码**、**完整 `Client.java` 客户端主类**、**运行输出**与**阅卷采分点**。

---

## 一、`设计模式-案例代码.zip` 统一编码规范

考试手写或上机作答 Java 设计模式代码时，保持结构清晰、命名规范、注释完整能大幅提升阅卷印象分。本专题所有代码严格遵守以下 **6 条规范**：

| 规范项 | 统一要求 | 示例 |
|---|---|---|
| **1. 包名命名** | `com.niufish.pattern.<patternName>`（小驼峰） | `com.niufish.pattern.factoryMethod` |
| **2. 文件头注释** | 标明 `项目名称 Pattern`、`包名称`、`文件名称` | 见下方模板 |
| **3. 类/接口 Javadoc** | 角色说明 + `<a href="Xxx.java.html">` + `@author` + `@version` | `@author Kingfish` / `@version 1.0` |
| **4. 方法 Javadoc** | 抽象方法写清用途/`@param`/`@return`；重写方法用 `@see` 指回父接口/父类 | `@see com.niufish.pattern.proxy.Subject#request()` |
| **5. 成员字段命名** | 私有（`private`）与受保护（`protected`）成员字段统一加下划线前缀 `_` | `private RealSubject _realSubject;` |
| **6. 客户端入口** | 每道题、每个变体**必写完整 `Client.java`**，含 `public static void main(String[] args)` 且**面向抽象编程** | `CarFactory f = new FordFactory();` |

### 标准文件模板（考试默写参考）

```java title=TemplateSpec.java
/*
 * 项目名称 Pattern
 * 包名称   com.niufish.pattern.<patternName>
 *
 * 文件名称 ClassName.java
 *
 */
package com.niufish.pattern.<patternName>;

/**
 * 角色说明（如：抽象工厂，任何在模式中创建的工厂类必须实现这个接口）
 * <p>
 * <a href="ClassName.java.html"><i>View Source</i></a>
 * </p>
 * @author  Kingfish
 * @version 1.0
 */
public interface ClassName {

    /**
     * 方法职责说明
     * @return 返回值说明
     */
    ReturnType methodName();
}
```

:::tip 阅卷提醒：面向抽象编程
在 `Client.java` 中声明变量时，**左侧必须写接口或抽象类类型**（如 `CarFactory factory = new FordFactory();`、`Car car = factory.factory();`），右侧才写具体实现类。这是体现**依赖倒置原则（DIP）**和**开闭原则（OCP）**的核心采分点。
:::

---

## 二、两段录音考情优先级总表

根据课程两段复习录音对压轴编程题的口风提示，按命中概率分为四档：

| 优先级 | 设计模式 | 类型 | 教材页码 / 原图 | 录音提示与备考策略 |
|---|---|---|---|---|
| **P0 · 头号压轴** | **工厂方法（Factory Method）** | 创建型 | P195–P197 / 图 8-9, 8-10 | 录音重点强调；必须会画原书图并手写 2 工厂标准版及 **3–4 工厂变体** |
| **P0 · 头号压轴** | **抽象工厂（Abstract Factory）** | 创建型 | P197–P199 / 图 8-11, 8-12 | **题干不给客户端代码！**必须把图上所有框、所有方法及 `Client.java` 全部写出来 |
| **P1 · 二级重点** | **代理模式（Proxy）** | 结构型 | P201–P204 / 图 8-16 | 经典结构型常考；掌握电话销售案例与 `_realSubject` 懒加载 |
| **P1 · 二级重点** | **模板方法（Template Method）** | 行为型 | P206–P209 / 图 8-18 | 区分模板方法、抽象方法、具体方法、钩子方法与 `final` 修饰 |
| **P1 · 二级重点** | **状态模式（State）** | 行为型 | P214–P217 / 图 8-21, 8-22 | 教材课后习题 7 明确要求补全程序入口与初始化 |
| **P2 · 查漏防冷门** | **责任链（Chain of Responsibility）** | 行为型 | P212–P214 / 图 8-20 | 掌握纯/不纯责任链与 `successor` 自聚合传递 |
| **P2 · 查漏防冷门** | **策略模式（Strategy）** | 行为型 | P182–P184 / 图 8-5 | 教材 8.1.1 导论案例；OCP 最佳体现 |
| **P3 · 去年已考** | **观察者（Observer）** | 行为型 | P209–P212 / 图 8-19 | 去年已考，理解结构与 `Vector<Observer>` 通知机制即可 |
| **P3 · 往年考过** | **单例模式（Singleton）** | 创建型 | P199–P201 / 图 8-13, 8-14 | 往年考过；注意私有构造、静态实例与静态方法下划线 |
| **P3 · 大概率不考** | **适配器（Adapter）** | 结构型 | P204–P206 / 图 8-17 | 录音提示大概率不考；只需分清类适配器与对象适配器 |

---

## 三、全部 11 套实现快速跳转索引

| 序号 | 专题文档 | 对应包名 `com.niufish.pattern.*` | 核心案例 / 变体 | 优先级 |
|---|---|---|---|---|
| 00 | [规范与总索引](/patterns-code/00-spec-and-index) | — | 编码规范 + 考情表 + 索引 | 必读 |
| 01 | [工厂方法模式](/patterns-code/01-factory-method) | `.factoryMethod` | `Car`/`CarFactory` 标准版 + **4 工厂变体** | **P0** |
| 02 | [抽象工厂模式](/patterns-code/02-abstract-factory) | `.abstractFactory` | `Enterprise`/`ToolKit`/`DB` 标准版 + **3 工厂变体** | **P0** |
| 03 | [代理模式](/patterns-code/03-proxy) | `.proxy` | 电话销售 `PhoneSaler`/`Saler`/`ProxySaler` | **P1** |
| 04 | [模板方法模式](/patterns-code/04-template-method) | `.templateMethod` | 相机拍照 `Template`/`SonyCamera`/`NikonCamera` | **P1** |
| 05 | [观察者模式](/patterns-code/05-observer) | `.observer` | 教务秘书通知 `Subject`/`Observer`/`TeachingSecretary` | P3（去年已考） |
| 06 | [状态模式](/patterns-code/06-state) | `.state` | 地铁验票门 `TurnStile`/`State`/`Locked`/`Unlocked` | **P1** |
| 07 | [适配器模式](/patterns-code/07-adapter) | `.adapter` | CAD 编辑器 `Shape`/`TextViewer`/`TextShape` | P3（大概率不考） |
| 08 | [单例模式](/patterns-code/08-singleton) | `.singleton` | 懒汉式 `LazySingleton`（含 `synchronized`） | P3（往年考过） |
| 09 | [策略模式](/patterns-code/09-strategy) | `.strategy` | 飞行模拟器 `AeroCraft`/`GlideBehavior` | P2 |
| 10 | [责任链模式](/patterns-code/10-chain-of-responsibility) | `.chainOfResponsibility` | `Handler`/`ConcreteHandler` 链式传递 | P2 |
