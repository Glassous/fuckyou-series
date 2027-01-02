---
title: 设计模式概念、MVC 与七大设计原则
order: 1
desc: P181–194：模式定义与 13 要素、模式三层次、MVC 架构模式、体系结构/模式/框架区别、七大软件设计原则
tags:
  - 重点
---

# 设计模式概念、MVC 与七大设计原则

> 对应教材：**第 8 章 8.1–8.2 节（P181–194）**｜对应课件：`ch08.txt` Slide 1–18

::: tip 章节定位
本章是**压轴 20 分 Java 设计模式编程题 / UML 类图题**的理论基础。本节聚焦核心概念与**七大设计原则**；各模式完整 Java 代码与严格仿书 UML 图请前往左侧 **「代码」→ Java 设计模式代码专题**。
:::

## 8.1 设计模式概述（P181–186）

### 1. 模式定义（Christopher Alexander，P181）

> “每一个模式描述了一个在我们身边一再发生的问题，它告诉我们这个问题的解的关键，以使得你能够多次利用这个解，而不需要再一次去求解它。”

### 2. 描述设计模式的 13 个要素（P185–186）

1. 模式名称｜2. 问题｜3. 解决方案｜4. 模式的别名｜5. 适用性｜6. 结构（类图/交互图）｜7. 参与者｜8. 合作｜9. 影响（含副作用与权衡 Tradeoff）｜10. 实现｜11. 示例｜12. 已知应用｜13. 相关模式

### 3. 三种不同层次的模式（P186）

| 层次 | 尺度与作用范围 | 典型代表 |
| :--- | :--- | :--- |
| **架构模式（Architectural Pattern）** | 系统高层次策略，涉及大尺度组件及整体性质，影响总体布局和框架性结构 | **MVC** |
| **设计模式（Design Pattern）** | 中等尺度的结构策略，定义子系统或组件的微观结构，不影响总体布局 | **GoF 23 种设计模式** |
| **成例（Idiom）/ 代码模式** | 较底层、与具体编程语言密切相关 | 双检锁（Double Check Locking） |

### 4. GoF 23 种设计模式三大类（P186）

- **创建型**：工厂方法（Factory Method）、抽象工厂（Abstract Factory）、原型（Prototype）、单例（Singleton）、建造（Builder）等。
- **结构型**：合成（Composite）、装饰（Decorator）、代理（Proxy）、享元（Flyweight）、门面（Facade）、桥梁（Bridge）、适配器（Adapter）等。
- **行为型**：模板方法（Template Method）、观察者（Observer）、迭代子（Iterator）、责任链（Chain of Responsibility）、备忘录（Memento）、命令（Command）、状态（State）、访问者（Visitor）、中介者（Mediator）、策略（Strategy）、解释器（Interpreter）等。

## 8.1.5 MVC 架构模式（P187–189，原书图 8-6）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>MVC 架构模式交互关系</span>
    <span class="arch-badge-key">原书图 8-6 P187</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 640 270" width="620" height="262" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MVC 架构模式交互关系图">
      <defs>
        <marker id="mvc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
        </marker>
      </defs>
      <rect x="220" y="24" width="200" height="60" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="320" y="49" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif">模型（Model）</text>
      <text x="320" y="69" text-anchor="middle" font-size="12" fill="#334155" font-family="system-ui, -apple-system, sans-serif">业务逻辑处理 · 状态持久化</text>
      <rect x="44" y="176" width="200" height="60" rx="8" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <text x="144" y="201" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">视图（View）</text>
      <text x="144" y="221" text-anchor="middle" font-size="12" fill="#475569" font-family="system-ui, -apple-system, sans-serif">数据可视化 · 用户界面</text>
      <rect x="396" y="176" width="200" height="60" rx="8" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <text x="496" y="201" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">控制器（Controller）</text>
      <text x="496" y="221" text-anchor="middle" font-size="12" fill="#475569" font-family="system-ui, -apple-system, sans-serif">控制数据流向 · 请求调度</text>
      <line x1="158" y1="175" x2="246" y2="87" stroke="#1e293b" stroke-width="1.6" marker-end="url(#mvc-arrow)"/>
      <text x="184" y="122" text-anchor="end" font-size="11.5" font-weight="600" fill="#334155" font-family="system-ui, -apple-system, sans-serif">查询模型状态</text>
      <line x1="274" y1="87" x2="186" y2="175" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#mvc-arrow)"/>
      <text x="242" y="142" text-anchor="start" font-size="11.5" font-weight="600" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif">反馈模型状态</text>
      <line x1="466" y1="175" x2="378" y2="87" stroke="#1e293b" stroke-width="1.6" marker-end="url(#mvc-arrow)"/>
      <text x="440" y="122" text-anchor="start" font-size="11.5" font-weight="600" fill="#334155" font-family="system-ui, -apple-system, sans-serif">调用模型 API</text>
      <line x1="246" y1="194" x2="393" y2="194" stroke="#1e293b" stroke-width="1.6" marker-end="url(#mvc-arrow)"/>
      <text x="320" y="186" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155" font-family="system-ui, -apple-system, sans-serif">发送用户请求</text>
      <line x1="393" y1="220" x2="246" y2="220" stroke="#1e293b" stroke-width="1.6" marker-end="url(#mvc-arrow)"/>
      <text x="320" y="238" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155" font-family="system-ui, -apple-system, sans-serif">选择对应视图</text>
    </svg>
  </div>
  <div class="arch-diagram-note">与设计模式的联系：视图可用合成（Composite）模式；模型↔视图可用观察者（Observer）模式；控制器选视图可用策略（Strategy）模式；模型可用中介者（Mediator）模式。</div>
</div>

## 8.1.6 软件体系结构、设计模式与框架的关系（P189–190）

- **建筑类比**：软件体系结构 ≈ 建筑风格（如巴洛克）；架构模式 ≈ 构建该风格的全局建设思路；设计模式 ≈ 搭建局部组件的建设思路；框架 ≈ 按一定设计模式搭好的**半成品**（有门框、窗框、大梁）。
- **框架 vs 设计模式三大区别**：

| 对比维度 | 设计模式 | 软件框架 |
| :--- | :--- | :--- |
| **应用领域** | 给出**单一设计问题**的解决方案 | 给出**整体应用体系结构** |
| **内容形态** | 单纯的设计（可被不同语言实现） | **设计和代码的混合体**（半成品） |
| **可移植性** | 与语言无关，更容易移植 | 受限于具体实现环境与语言 |

## 8.2 ★ 七大软件设计原则（P190–194）

> 高层理论 = **软件设计原则**；中层理论 = **设计模式**（对原则的具体化）。

| 原则 | 英文缩写 / 提出者 | 核心定义（原书口径） | 关键实现 / 典型体现 |
| :--- | :--- | :--- | :--- |
| **开闭原则** | **OCP**（Bertrand Meyer, 1988） | 一个软件实体应当**对扩展开放，对修改关闭**。 | 关键在于**抽象**；衍生 **EVP（可变性封装原则）**；**策略模式是对开闭原则的最佳体现**；继承层次一般不超过两层。 |
| **里氏代换原则** | **LSP**（Barbara Liskov, 1987） | 当一个子类的实例能够**替换任何其超类的实例**时，它们之间才具有继承的关系。 | 继承复用的基石；支持技术为**契约设计（DBC）**：子类方法用相等或更弱的前置条件、相等或更强的后置条件。 |
| **依赖倒置原则** | **DIP**（Robert C. Martin, 1996） | **要依赖于抽象，不要依赖于具体的实现。**（抽象不应依赖细节，细节应依赖抽象。） | 变量、参数、返回类型均声明为接口或抽象类；接口 + 抽象类缺省实现 = **缺省适配器模式**。 |
| **接口隔离原则** | **ISP** | 一个类对另外一个类的依赖是建立在**最小的接口**上。 | 多个专门接口优于单一胖接口。 |
| **组合/聚合复用原则** | **CARP** | 在新对象里面使用已有对象，通过**委托**达到复用已有功能的目的。 | **尽量使用组合/聚合/关联，少用继承**（如 `AeroCraft` 持有 `GlideBehavior`）。 |
| **迪米特法则** | **LoD / LKP**（Ian Holland, 1987） | 一个对象应当对其他对象有**尽可能少的了解**。 | ① 只与直接朋友通信；② 不要跟陌生人说话；③ 必要时通过第三者转发。 |
| **单一职责原则** | **SRP** | 就一个类而言，应该**仅有一个引起它变化的原因**。 | 避免原书图 8-8 的 `Employee` 胖类（同时混杂薪资、磁盘 I/O、XML 解析与报表显示）。 |
