---
title: Web 服务体系结构与协议栈
order: 1
desc: P104–115：原书图 5-1 Web 服务三角模型、3 角色 3 操作、静态/动态绑定、完整 5 步骤、图 5-2 协议栈与核心技术
tags:
  - 超重要
  - 重点
---

# Web 服务体系结构与协议栈

> 对应教材：**第 5 章 5.1–5.2 节（P104–116）**｜对应课件：`ch05.txt` Slide 3–52

::: warning 考场必背防错提醒
原书 **图 5-1 Web 服务三角模型（P107）** 极易在画图题或简答题中写反角色位置与箭头方向！务必牢记：
- **顶角**：`服务注册中心`
- **左下角**：`服务请求者`
- **右下角**：`服务提供者`
- **三条边箭头全部单向**：`服务请求者 → 服务注册中心`（查找 / WSDL、UDDI）、`服务提供者 → 服务注册中心`（发布 / WSDL、UDDI）、`服务请求者 → 服务提供者`（绑定 / SOAP）。
:::

## 5.1 Web 服务概述（P104–106）

- **定义**：由 **W3C** 提出；是分布式的、松散耦合的、跨平台跨语言的计算框架，目标为消除语言、平台、协议和数据结构差异。
- **4 类类型**：面向商务的、面向消费者的（B2C 改造）、面向设备的（手持/家电）、面向系统的。
- **核心优点**：良好的封装性、松散耦合性、高度集成性、穿越性（SOAP 可穿防火墙）、自描述与发现性、协议通用性、跨平台与语言独立性、协约规范性、开放性、良好的维护性与伸缩性。

## 5.2 ★ Web 服务体系结构模型（原书图 5-1，P107–108）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>Web 服务体系结构模型（三角模型）</span>
    <span class="arch-badge-super">原书图 5-1 P107</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 720 340" width="700" height="330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Web 服务体系结构三角模型">
      <defs>
        <marker id="ws-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
        </marker>
        <marker id="ws-arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <polygon points="240,68 262,38 358,38 380,68 358,98 262,98" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="310" y="73" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif">服务注册中心</text>
      <polygon points="75,260 97,230 193,230 215,260 193,290 97,290" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <text x="145" y="265" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">服务请求者</text>
      <polygon points="405,260 427,230 523,230 545,260 523,290 427,290" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
      <text x="475" y="265" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">服务提供者</text>
      <ellipse cx="595" cy="68" rx="68" ry="26" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="595" y="73" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400e" font-family="system-ui, -apple-system, sans-serif">服务描述</text>
      <line x1="527" y1="68" x2="383" y2="68" stroke="#1e293b" stroke-width="1.8" marker-end="url(#ws-arrow)"/>
      <ellipse cx="595" cy="170" rx="54" ry="24" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/>
      <text x="595" y="175" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400e" font-family="system-ui, -apple-system, sans-serif">服务</text>
      <path d="M 541,170 L 475,170 L 475,227" fill="none" stroke="#1e293b" stroke-width="1.8" marker-end="url(#ws-arrow)"/>
      <line x1="168" y1="229" x2="262" y2="100" stroke="#2563eb" stroke-width="2.1" marker-end="url(#ws-arrow-blue)"/>
      <text x="176" y="152" text-anchor="end" font-size="14" font-weight="700" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif">查找</text>
      <text x="176" y="170" text-anchor="end" font-size="11.5" fill="#64748b" font-family="system-ui, -apple-system, sans-serif">(Find)</text>
      <text x="234" y="168" text-anchor="start" font-size="12" font-weight="600" fill="#2563eb" font-family="ui-monospace, SFMono-Regular, monospace">WSDL / UDDI</text>
      <line x1="452" y1="229" x2="358" y2="100" stroke="#2563eb" stroke-width="2.1" marker-end="url(#ws-arrow-blue)"/>
      <text x="444" y="152" text-anchor="start" font-size="14" font-weight="700" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif">发布</text>
      <text x="444" y="170" text-anchor="start" font-size="11.5" fill="#64748b" font-family="system-ui, -apple-system, sans-serif">(Publish)</text>
      <text x="386" y="168" text-anchor="end" font-size="12" font-weight="600" fill="#2563eb" font-family="ui-monospace, SFMono-Regular, monospace">WSDL / UDDI</text>
      <line x1="217" y1="260" x2="402" y2="260" stroke="#1e293b" stroke-width="2.1" marker-end="url(#ws-arrow)"/>
      <text x="310" y="248" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif">绑定 (Bind)</text>
      <text x="310" y="280" text-anchor="middle" font-size="12.5" font-weight="700" fill="#2563eb" font-family="ui-monospace, SFMono-Regular, monospace">SOAP</text>
      <text x="310" y="318" text-anchor="middle" font-size="12" fill="#64748b" font-family="system-ui, -apple-system, sans-serif">模型三大特性：简单 · 动态 · 开放</text>
    </svg>
  </div>
  <div class="arch-diagram-note">逻辑划分下，一个 Web 服务既可充当服务提供者，也可作为服务请求者，或二者兼有（如银行利息计算服务调用利率查询服务）。</div>
</div>

### 1. 三种角色与三种操作（P107）

| 类别 | 名称 | 核心职责 / 含义 |
| :--- | :--- | :--- |
| **角色** | **服务请求者** | 实现服务的查找与调用；向注册中心查询后与提供者绑定并调用。 |
| **角色** | **服务注册中心** | 集中存储服务描述信息，起到中介作用。 |
| **角色** | **服务提供者** | 服务拥有者，提供可通过网络访问的软件模块（Web 服务实现），发布服务描述并响应请求。 |
| **操作** | **查找服务（Find）** | 请求者从本地或服务注册中心搜索符合条件的 Web 服务描述。 |
| **操作** | **发布服务（Publish）** | 提供者将含网络位置、传输协议、消息格式等交互信息的服务描述发布到注册中心。 |
| **操作** | **绑定服务（Bind）** | 请求者根据服务描述信息调用服务实现模块。 |

### 2. ★ 静态绑定 vs 动态绑定（P107 原话核验）

| 绑定方式 | 发生时机 | 获取服务信息途径 |
| :--- | :--- | :--- |
| **静态绑定** | 在**开发应用程序时** | 编程人员查询相关服务描述获得接口信息；**不一定要从服务注册中心获取**，也可通过 **FTP、URL、EMAIL** 等方式获取。 |
| **动态绑定** | 在**运行过程中** | 服务请求者直接从**服务注册中心**获得 Web 服务信息，并动态调用相关功能。 |

### 3. ★ 完整的 Web 服务实现 5 个步骤（P107–108）

1. **发布**：服务提供者设计实现 Web 服务，用 **WSDL** 描述服务信息，提交到服务注册中心对外发布（遵循 **UDDI** 协议）。
2. **查询**：服务请求者向服务注册中心提交特定服务请求（用 **WSDL** 描述），注册中心查询服务描述信息寻找满足要求的服务（遵循 **UDDI** 协议）。
3. **返回结果**：若找到符合条件的 Web 服务，注册中心返回用 **WSDL** 书写的服务描述信息，继续步骤（4）；否则返回无相关服务的提示信息，结束。
4. **绑定与调用**：服务请求者根据服务描述信息与服务提供者绑定，将服务调用请求封装在 **SOAP** 协议中，实现 Web 服务调用。
5. **执行与响应**：服务提供者执行相应 Web 服务，将操作结果封装在 **SOAP** 协议中，返回给服务请求者。

## 5.3 ★ Web 服务协议栈（原书图 5-2，P108）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>Web 服务协议栈结构（自底向上 7 层 + 3 条横切竖柱）</span>
    <span class="arch-badge-key">原书图 5-2 P108</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 680 330" width="660" height="320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Web 服务协议栈结构">
      <rect x="40" y="24" width="420" height="38" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
      <text x="190" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif">Web 服务流组合层</text>
      <text x="380" y="48" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1d4ed8" font-family="ui-monospace, SFMono-Regular, monospace">WSFL / BPEL</text>
      <rect x="40" y="66" width="420" height="38" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
      <text x="190" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif">Web 服务查找层</text>
      <text x="380" y="90" text-anchor="middle" font-size="12.5" font-weight="600" fill="#2563eb" font-family="ui-monospace, SFMono-Regular, monospace">UDDI</text>
      <rect x="40" y="108" width="420" height="38" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
      <text x="190" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif">Web 服务发布层</text>
      <text x="380" y="132" text-anchor="middle" font-size="12.5" font-weight="600" fill="#2563eb" font-family="ui-monospace, SFMono-Regular, monospace">UDDI</text>
      <rect x="40" y="150" width="420" height="38" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
      <text x="190" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif">Web 服务描述层</text>
      <text x="380" y="174" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155" font-family="ui-monospace, SFMono-Regular, monospace">WSDL</text>
      <rect x="40" y="192" width="420" height="38" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
      <text x="190" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif">消息传递层</text>
      <text x="380" y="216" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155" font-family="ui-monospace, SFMono-Regular, monospace">SOAP</text>
      <rect x="40" y="234" width="420" height="38" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
      <text x="190" y="258" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif">数据表现层</text>
      <text x="380" y="258" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155" font-family="ui-monospace, SFMono-Regular, monospace">XML</text>
      <rect x="40" y="276" width="420" height="38" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/>
      <text x="190" y="300" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">网络传输层</text>
      <text x="380" y="300" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a" font-family="ui-monospace, SFMono-Regular, monospace">HTTP / SMTP / FTP</text>
      <line x1="295" y1="24" x2="295" y2="314" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3"/>
      <rect x="480" y="24" width="52" height="290" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="506" y="155" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e" font-family="system-ui, -apple-system, sans-serif">安</text>
      <text x="506" y="185" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e" font-family="system-ui, -apple-system, sans-serif">全</text>
      <rect x="540" y="24" width="52" height="290" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="566" y="155" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e" font-family="system-ui, -apple-system, sans-serif">可</text>
      <text x="566" y="185" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e" font-family="system-ui, -apple-system, sans-serif">靠</text>
      <rect x="600" y="24" width="52" height="290" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="626" y="155" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e" font-family="system-ui, -apple-system, sans-serif">事</text>
      <text x="626" y="185" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e" font-family="system-ui, -apple-system, sans-serif">务</text>
    </svg>
  </div>
  <div class="arch-diagram-note">左侧自底向上为 7 层协议栈；右侧为贯通各层的 3 个横切属性（安全、可靠、事务）。</div>
</div>

## 5.4 Web 服务实现核心技术（P109–116）

1. **XML**：3 个关键要素——模式 **Schema**、可扩展样式语言 **XSL**、可扩展链接语言 **XLL**。
2. **SOAP（简单对象访问协议）**：`SOAP = RPC + HTTP + XML`。包含 4 部分：
   - **SOAP 信封**（Header + Body）
   - **SOAP 编码规则**
   - **SOAP RPC 表示**
   - **SOAP 绑定**
3. **WSDL（Web 服务描述语言）**：分为**抽象定义**（`<types>`、`<message>`、`<portType>`）和**具体说明**两部分。
4. **UDDI（统一描述、发现和集成协议）**：
   - 5 种基本数据结构：`businessEntity`、`businessService`、`bindingTemplate`、`tModelInstanceInfo`、`tModel`；
   - 2 个附加信息：`publisherAssertion`、`operationalInfo`；
   - **WSDL 与 UDDI 对应关系**：服务接口 ↔ `tModel`；`service` ↔ `businessService`；`port` ↔ `bindingTemplate`。
5. **WSFL**（IBM，含流模型和全局模型）与 **BPEL**（结合 IBM 的 WSFL 与 Microsoft 的 XLANG）。

### 异构服务集成思路与开发平台（P114–116）

- **异构服务集成思路**：对不同平台的应用接口封装为 Web 服务 → 定义 WSDL → 转为 UDDI 发布 → 客户端生成本地代理对象调用；内部实现改变只要接口不变则系统无需调整。
- **3 大开发平台**：
  - Microsoft **Visual Studio.NET**（.NET Framework：CLR、统一编程类库、ASP.NET）
  - **IBM Web Service**（J2EE、Web Service Toolkit、Apache SOAP）
  - **Sun ONE**（Java 核心：JAXM、JAXP、JAXR、JAX-RPC）
