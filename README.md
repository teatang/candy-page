<div align="center">

**简体中文** | [English](./README.en.md)

# 🍬 糖果网页 (Candy Page)

**精选多风格网页模版集合 & AI 复刻提示词灵感平台**

[![License: MIT](https://img.shields.io/badge/License-MIT-pink.svg)](./LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883.svg)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8.svg)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-3.2-6e9f18.svg)](https://vitest.dev/)

</div>

---

## ✨ 项目简介

**糖果网页 (Candy Page)** 是一个集「网页模版实时交互预览」与「AI 复刻提示词（Prompt）库」于一体的创意灵感网站。你可以像挑选糖果一样，按**网页类型**和**适用行业**快速筛选不同美学流派的网页模版，在桌面端、平板与手机视口下直接体验真实组件交互，并一键复制结构化的 AI 提示词复刻同款风格。

---

## 🚀 核心特性

- **动效糖果首页**：集成鼠标追踪聚光灯、弥散漂浮背景、3D 悬浮实时组件轮播舞台与丝滑筛选过渡动画。
- **10 套原创交互模版**：每套模版均为独立可交互的 Vue 组件，基于 Tailwind CSS v4 容器查询（`@container`）实现原生响应式适配，完美兼容 **PC 桌面端、平板（768px）与手机（390px）** 实时视口切换及真实设备访问。
- **结构化 AI 复刻提示词**：内置设计哲学、可点击复制色板、字体排版、动效说明以及中英文双语完整 Prompt，一键复制即可投入 AI 编程工具使用。
- **多维筛选与收藏**：支持按网页分类（落地页、SaaS 平台、作品集、电商、杂志资讯、数据看板、创意实验）、适用行业与中英文关键词组合检索，并支持本地收藏持久化。
- **全局日夜模式 + i18n 双语**：整站与全部 10 套模版均原生支持**日间 / 夜间模式**切换（`html.dark` 驱动）与**简体中文 / English** 实时切换。
- **现代化工程规范**：基于 Vue 3 + TypeScript + Vue Router + Pinia + Tailwind CSS v4 + shadcn-vue（reka-ui）+ Vitest 单元测试，并附带详细的中文代码注释。

---

## 🎨 已收录的 10 套模版风格

| # | 模版名称 | 设计流派 | 网页分类 | 适用行业 |
| :-: | :--- | :--- | :--- | :--- |
| 01 | **赛博霓虹 AI 云平台** (`cyber-neon`) | 赛博朋克霓虹暗黑风 | SaaS 平台 | AI 与科技 |
| 02 | **瑞士包豪斯设计期刊** (`swiss-bauhaus`) | 国际主义网格风 | 杂志资讯 | 设计创意 |
| 03 | **极光毛玻璃便当盒引擎** (`glass-bento`) | 现代毛玻璃 Bento 风 | 产品落地页 | 开发者工具 |
| 04 | **新粗野波普游戏工坊** (`neo-brutalism`) | 新粗野主义波普风 | 创意作品集 | 游戏娱乐 |
| 05 | **静奢高定羊绒品牌馆** (`quiet-luxury`) | 静奢高定极简风 | 品牌电商 | 时尚奢品 |
| 06 | **千禧年 Y2K 复古视窗** (`y2k-vapor`) | Y2K 千禧复古风 | 创意实验 | 数字娱乐 |
| 07 | **森栖植物疗愈空间** (`organic-botanical`) | 有机自然治愈风 | 产品落地页 | 医疗健康 |
| 08 | **量子账本金融终端** (`fintech-terminal`) | 精密金融看板风 | 数据看板 | 金融科技 |
| 09 | **麦香与黄油手作烘焙** (`warm-artisan`) | 温暖手作工坊风 | 品牌电商 | 餐饮美食 |
| 10 | **KŌBŌ 空间建筑事务所** (`spatial-arch`) | 建筑蓝图极简风 | 创意作品集 | 建筑地产 |

---

## 🛠️ 技术栈

- **框架与语言**：Vue 3 (`<script setup>`) + TypeScript
- **路由与状态**：Vue Router 4 + Pinia 3
- **UI 与样式**：shadcn-vue (`reka-ui` + `class-variance-authority` + `tailwind-merge`) + Tailwind CSS v4 + `lucide-vue-next`
- **国际化**：`vue-i18n` v11（默认 `zh-CN`，支持切换 `en-US`）
- **测试框架**：Vitest + `@vue/test-utils` + `happy-dom`
- **包管理工具**：`pnpm`

---

## 📦 快速开始

```bash
# 1. 安装依赖
pnpm install

# 2. 启动本地开发服务器
pnpm dev

# 3. 执行全部 Vitest 单元测试
pnpm test

# 4. TypeScript 类型检查与生产构建
pnpm typecheck && pnpm build
```

---

## 📁 目录结构

```text
candy-page/
├── src/
│   ├── components/
│   │   ├── layout/          # 顶部导航、页脚、Toast 提示宿主
│   │   ├── templates/       # 模版画廊卡片、AI 提示词快捷弹窗
│   │   └── ui/              # shadcn-vue 基础组件 (Button, Badge, Card, Dialog, Input, Tabs)
│   ├── config/              # 站点全局配置（含作者联系邮箱）
│   ├── data/                # 10 套模版元数据与双语 AI 提示词注册表
│   ├── i18n/                # 中英文语言包与 vue-i18n 初始化
│   ├── lib/                 # cn() 样式合并与剪贴板工具
│   ├── router/              # Vue Router 路由表
│   ├── stores/              # Pinia 全局状态（主题、语言、模版筛选与收藏）
│   ├── styles/              # Tailwind CSS v4 与 shadcn 主题变量及动效
│   ├── templates/           # 10 套独立可交互网页模版 Vue 组件
│   ├── types/               # TypeScript 类型定义
│   └── views/               # 首页画廊、实时预览工作台、联系定制页面
├── LICENSE                  # MIT 开源协议
├── README.md                # 中文说明文档（默认）
└── README.en.md             # 英文说明文档
```

---

## 📬 联系与定制

如果需要更多的网页模版、定制品牌风格或专属 AI 提示词体系，欢迎联系我：

- **邮箱**：`534427931@qq.com`

---

## 📄 开源协议

本项目基于 [MIT License](./LICENSE) 开源发布。
