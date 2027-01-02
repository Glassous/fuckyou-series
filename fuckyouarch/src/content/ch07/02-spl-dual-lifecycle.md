---
title: 双生命周期模型与产品线实践
order: 2
desc: P173–180：原书图 7-7 双生命周期模型 SVG 还原、P177 成功创建产品线须注意的 4 个问题、N 生命周期、组织结构、测试、优缺点与习题
tags:
  - 超重要
  - 重点
---

# 双生命周期模型与产品线实践

> 对应教材：**第 7 章 7.6–7.11 节（P173–180）**｜对应课件：`ch07.txt`

## 7.6 软件产品线的建立（四种方式对比，P173–174）

| 创建方式 | 核心做法 | 优点 | 缺点 |
| :--- | :--- | :--- | :--- |
| **（1）产品进化为产品线** | 裁剪、扩充、泛化现有方案设计 PLA，逐步将特定系统构件转化为产品线构件 | 实施风险比较小 | 核心资源创建的周期和投资太大 |
| **（2）软件产品线替代现有产品集** | 停止现有项目开发，集中建设全新平台 | 周期和投资较进化方法少 | 需求变化导致初期投资报废风险增大；首产品面世推后 |
| **（3）全新软件产品线的进化** | 进入新领域时同步推进应用需求与核心资源建设 | 先期投资少、风险小、首产品面世早、修正代价小 | 已有核心资源可能影响新需求分析，加大成本 |
| **（4）全新的软件产品线开发** | 预先获取全部需求，建完核心资源再开发首个项目 | 建成后应用开发速度极快、成本大大降低 | 领域需求建模难做到全面准确，导致基础设施不适应 |

## 7.7 ★ 软件产品线的双生命周期模型（原书图 7-7，P174–175）

<div class="arch-diagram-card">
  <div class="arch-diagram-title">
    <span>软件产品线的双生命周期模型</span>
    <span class="arch-badge-super">原书图 7-7 P174</span>
  </div>
  <div class="arch-diagram-svg-wrap">
    <svg viewBox="0 0 760 320" width="740" height="312" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="软件产品线的双生命周期模型">
      <defs>
        <marker id="spl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
        </marker>
        <marker id="spl-arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <rect x="118" y="24" width="490" height="106" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
      <text x="136" y="46" font-size="14" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">领域工程</text>
      <text x="20" y="88" font-size="13" font-weight="600" fill="#334155" font-family="system-ui, -apple-system, sans-serif">领域需求</text>
      <line x1="82" y1="84" x2="146" y2="84" stroke="#1e293b" stroke-width="1.8" marker-end="url(#spl-arrow)"/>
      <rect x="150" y="60" width="114" height="48" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="207" y="89" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif">领域分析</text>
      <line x1="264" y1="84" x2="302" y2="84" stroke="#1e293b" stroke-width="1.8" marker-end="url(#spl-arrow)"/>
      <rect x="306" y="60" width="114" height="48" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="363" y="89" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif">领域设计</text>
      <line x1="420" y1="84" x2="458" y2="84" stroke="#1e293b" stroke-width="1.8" marker-end="url(#spl-arrow)"/>
      <rect x="462" y="60" width="114" height="48" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="519" y="89" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e3a8a" font-family="system-ui, -apple-system, sans-serif">领域实现</text>
      <rect x="156" y="182" width="490" height="110" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
      <text x="174" y="204" font-size="14" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">应用工程</text>
      <text x="56" y="248" font-size="13" font-weight="600" fill="#334155" font-family="system-ui, -apple-system, sans-serif">应用需求</text>
      <line x1="118" y1="244" x2="184" y2="244" stroke="#1e293b" stroke-width="1.8" marker-end="url(#spl-arrow)"/>
      <rect x="188" y="220" width="118" height="48" rx="5" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
      <text x="247" y="249" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">应用需求分析</text>
      <line x1="306" y1="244" x2="342" y2="244" stroke="#1e293b" stroke-width="1.8" marker-end="url(#spl-arrow)"/>
      <rect x="346" y="220" width="118" height="48" rx="5" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
      <text x="405" y="249" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">应用系统设计</text>
      <line x1="464" y1="244" x2="500" y2="244" stroke="#1e293b" stroke-width="1.8" marker-end="url(#spl-arrow)"/>
      <rect x="504" y="220" width="118" height="48" rx="5" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
      <text x="563" y="249" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">应用系统实现</text>
      <line x1="622" y1="244" x2="674" y2="244" stroke="#1e293b" stroke-width="1.8" marker-end="url(#spl-arrow)"/>
      <text x="712" y="248" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif">应用系统</text>
      <line x1="224" y1="108" x2="224" y2="217" stroke="#2563eb" stroke-width="1.9" marker-end="url(#spl-arrow-blue)"/>
      <text x="232" y="160" font-size="12" font-weight="700" fill="#1d4ed8" font-family="system-ui, -apple-system, sans-serif">领域需求模型</text>
      <line x1="382" y1="108" x2="382" y2="217" stroke="#2563eb" stroke-width="1.9" marker-end="url(#spl-arrow-blue)"/>
      <text x="390" y="160" font-size="12" font-weight="700" fill="#1d4ed8" font-family="system-ui, -apple-system, sans-serif">领域体系结构</text>
      <line x1="540" y1="108" x2="540" y2="217" stroke="#2563eb" stroke-width="1.9" marker-end="url(#spl-arrow-blue)"/>
      <text x="548" y="160" font-size="12" font-weight="700" fill="#1d4ed8" font-family="system-ui, -apple-system, sans-serif">领域构件</text>
      <path d="M 646,204 L 680,204 L 680,76 L 611,76" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4" marker-end="url(#spl-arrow)"/>
      <text x="688" y="140" font-size="11.5" font-weight="600" fill="#475569" font-family="system-ui, -apple-system, sans-serif">反馈</text>
      <text x="688" y="156" font-size="11.5" font-weight="600" fill="#475569" font-family="system-ui, -apple-system, sans-serif">演化</text>
    </svg>
  </div>
  <div class="arch-diagram-note">注：原书图 7-7 位于 P174；产品线领域工程指导应用工程实施，应用工程结果反哺领域工程促进核心资源完善。</div>
</div>

### 1. 各阶段核心说明（P174–175）

- **领域工程**（针对特定领域创建可共享的核心资源）：
  - **领域分析**：识别、收集、组织并描述领域共性需求，建立领域模型（常用对象、功能和动态模型）。
  - **领域设计**：根据领域模型设计产品线体系结构和基础设施，兼顾非功能性需求与规划实现需求。
  - **领域实现**：依据领域设计开发核心资源（产品线体系结构、软件构件和连接件等）。
- **应用工程**（在领域工程基础上开发具体项目）：
  - **应用需求分析**：参照领域需求模型，将实际应用需求划分为**领域公共需求**和**应用特殊需求**。
  - **应用系统设计**：参考领域体系结构，设计应用系统整体框架。
  - **应用系统实现**：复用领域资源实现公共需求，用定制构件实现特殊需求（**自动装配过程**，而非传统“数据结构 + 算法”人工编程）。
- **反馈与泛化**：新定制构件若具有领域可重用特性，则需进行**泛化处理**后加入核心资源库。

### 2. ★ 成功创建一条软件产品线须注意的 4 个问题（原书 P177，一字不差摘录）

> 经过长时间的探索和积累，人们在不断地总结软件产品线的实践经验。要想创建一条成功的软件产品线，需要注意以下几个问题。
> （1）必须具备丰富的领域经验。
> （2）积累软件开发的有效的基础设施和基础资源。
> （3）必须设计合理的产品线体系结构。
> （4）必须建立一套完善的产品线管理机制。

::: tip 页码勘误提示
部分课堂记录将该段标为 P176；经核验扫描原书，**图 7-7** 位于 **P174**，“成功创建一条软件产品线须注意的 4 个问题”位于 **P177**（7.7.2 节末尾）。
:::

### 3. 补充模型：青鸟软件生产线与 N 生命周期模型（P175–177）

- **青鸟软件生产线（图 7-8）**：国内代表性生产线。**3 个车间**（应用架构生产车间、软件构件生产车间、应用集成组装车间）+ **2 个库**（应用架构库、软件构件库）+ **支撑底座**（标准与规范、质量保证）。
- **N 生命周期模型（图 7-9）**：用于描述多企业、多领域、多产品线开发；纵向 N 层（典型 4 层：**产品线工程 → 企业工程 → …… → 领域工程 → 应用工程**），层间用**双向箭头（⇕）**表示相互迭代的控制与演化。

## 7.8 软件产品线的组织结构（P177–178）

1. **有独立核心资源组的结构（图 7-10，适用 50–100 人大型企业）**：
   - 顶层为**产品线管理者**，下辖**体系结构组**、**配置管理组**、**核心资源组**、**软件项目组 1…n**。
   - **优点**：精力集中于核心资源设计与开发，基础设施更通用。
   - **缺点**：易迷失于追求高度抽象与高重用率，忽视应用工程实际需求，抑制反馈。
2. **不设立独立核心资源组的结构**：核心资源开发由各软件项目组完成并设专人监管，适合小型组织过渡。
- **SEI 划分的 4 个组织部分**：市场分析人员、核心资源组、软件项目组、产品线管理者。

## 7.9 软件产品线测试（P178）

以**核心资源**为主要测试对象，**关键在于重用测试用例**：

- **构件测试**：**重点验证构件的可变点**（面对数量大、信息屏蔽、演化快、松散耦合等难点）。
- **架构测试**：检验 PLA 设计合理性（阅读校验说明书 + 原型系统测试评价）。
- 工具举例：赫尔辛基大学的 **RITA**。

## 7.10 优缺点与面临的问题（P179–180）

- **8 大优点**：① 降低开发费用；② 缩短上市时间；③ 灵活的人员配备；④ 更高的可预测性；⑤ 更高的质量；⑥ **减低维护成本**；⑦ 减少系统设计复杂度；⑧ 便于估计开发成本。
- **9 大问题（7.11）**：设计/演化方法难找；前期投资大、回报周期长、风险大；遗留系统迁移难；缺乏策略化重用模型；领域/技术变更可能导致产品线更新或抛弃；多项目收益与风险难权衡；通用性可能降低质量；实践经验不足；可能需要调整组织结构和政策。

## 本章习题（P180，原题全文）

1. 什么是软件产品线？
2. 试述软件产品线的三大基本活动及其之间的相互关系。
3. 试述软件产品线的领域工程和应用工程及其二者之间的关系。
4. 试述软件产品线创建的四种方式。
5. 画图说明软件产品线的双生命周期模型。
6. 试述具有独立核心资源组的产品线组织结构。
7. 试述软件产品线的优点。
