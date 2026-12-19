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
- **84 套原创多样式交互模版**：涵盖 **60 套多页面应用模版**（每套内置 4 个可浏览子网页）与 **24 套「单页长卷 (`one-page`)」模版**（每套仅设 1 个主路由，全部内容从上而下依次展示，共 264 个独立页面），并基于 Tailwind CSS v4 容器查询（`@container`）实现原生响应式适配，完美兼容 **PC 桌面端、平板（768px）与手机（390px）**。
- **6 大风格化模版动效体系**：为全部 84 套模版精准匹配「赛博脉冲 (`cyber`)」「瑞士秩序 (`swiss`)」「流体极光 (`aura`)」「静奢优雅 (`luxury`)」「终端极客 (`terminal`)」「波普弹跳 (`groove`)」入场与微交互动效（支持预览页一键开关、重播按钮与滚动显影，并遵循 `prefers-reduced-motion` 无障碍减弱动效）。
- **结构化工程级 AI 复刻提示词**：每套模版均自动生成五段式深度复刻 Prompt（含精确 Hex 色板令牌、字体排版、动效交互、子页面/单页纵向架构以及 `@container` 响应式与日夜双语要求），支持一键复制投入 AI 编程工具精准还原同款网站。
- **多维筛选、分页与收藏**：支持按网页分类（含「单页长卷」）、适用行业（含「求职简历」）与中英文关键词组合检索，画廊采用 **每页 9 套模版分页展示**，并支持本地收藏持久化。
- **全局日夜模式 + i18n 双语**：整站与全部 84 套模版均原生支持**日间 / 夜间模式**切换（`html.dark` 驱动）与**简体中文 / English** 实时切换。
- **现代化工程规范**：基于 Vue 3 + TypeScript + Vue Router + Pinia + Tailwind CSS v4 + shadcn-vue（reka-ui）+ Vitest 单元测试，并附带详细的中文代码注释。

---

## 🎨 已收录的 84 套模版风格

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
| 11 | **极光渐变 AI 写作助手** (`aurora-ai`) | 北极光流体玻璃风 | SaaS 平台 | AI 与科技 |
| 12 | **东京街头潮流杂志** (`tokyo-editorial`) | 原宿街头杂志风 | 杂志资讯 | 时尚奢品 |
| 13 | **北欧原木极简家居** (`nordic-furniture`) | 斯堪的纳维亚原木风 | 品牌电商 | 建筑地产 |
| 14 | **像素风互动编程学院** (`retro-pixel-edu`) | 复古 8-Bit RPG 教育风 | 创意实验 | 教育培训 |
| 15 | **胶片唱片与 Hi-Fi 音响** (`vinyl-hifi`) | 暖黑胶模拟音频风 | 品牌电商 | 数字娱乐 |
| 16 | **未来生物科技实验室** (`biotech-lab`) | 临床级洁净医疗科研风 | 产品落地页 | 医疗健康 |
| 17 | **未来纯电超跑品牌馆** (`solar-ev`) | 碳纤维空气动力学风 | 产品落地页 | 汽车出行 |
| 18 | **阿尔卑斯精品探险旅行** (`alpine-travel`) | 户外杂志等高线风 | 杂志资讯 | 旅行度假 |
| 19 | **去中心化流动性协议看板** (`web3-defi`) | 宇宙深空液态金属风 | 数据看板 | 金融科技 |
| 20 | **软萌 3D 黏土创意工坊** (`clay-3d-agency`) | 糖果 3D 膨胀黏土风 | 创意作品集 | 设计创意 |
| 21 | **极速现代开发者文档站** (`dev-docs-minimal`) | 极简技术文档阅读风 | SaaS 平台 | 开发者工具 |
| 22 | **京都宇治抹茶茶室** (`matcha-tea`) | 和风枯山水禅意风 | 品牌电商 | 餐饮美食 |
| 23 | **声波播客与独立电台** (`podcast-wave`) | 声纹律动暗紫风 | 创意实验 | 数字娱乐 |
| 24 | **职业电竞赛事与战队主页** (`esports-arena`) | 战术竞技荧光黄黑风 | 产品落地页 | 游戏娱乐 |
| 25 | **清爽企业协作 CRM 看板** (`saas-crm-clean`) | 线性极简 SaaS 白风 | 数据看板 | 开发者工具 |
| 26 | **电影导演个人作品集** (`film-director`) | 宽银幕暗房胶片风 | 创意作品集 | 设计创意 |
| 27 | **趣味儿童科学探索馆** (`kid-science-edu`) | 明快积木童趣风 | 产品落地页 | 教育培训 |
| 28 | **全屋智能中控面板** (`smart-home-iot`) | 温和家居中控风 | 数据看板 | AI 与科技 |
| 29 | **地中海悬崖精品度假村** (`boutique-hotel`) | 地中海日光蔚蓝风 | 品牌电商 | 旅行度假 |
| 30 | **第三波精品咖啡烘焙厂** (`craft-coffee-roast`) | 工业溯源牛皮纸风 | 杂志资讯 | 餐饮美食 |
| 31 | **极客全栈工程师求职名片** (`resume-engineer`) | IDE 代码语法简历风 | 创意作品集 | 求职简历 |
| 32 | **优雅产品设计师履历集** (`resume-designer`) | 杂志编辑部暖白履历风 | 创意作品集 | 求职简历 |
| 33 | **清新活力应届生求职主页** (`resume-graduate`) | 青春薄荷渐变求职风 | 产品落地页 | 求职简历 |
| 34 | **商业航天发射任务中心** (`space-aerospace`) | 航天遥测控制台风 | 数据看板 | AI 与科技 |
| 35 | **国际商事律所官网** (`law-firm-classic`) | 藏青鎏金权威商务风 | 产品落地页 | 法律合规 |
| 36 | **高燃拳击与体能俱乐部** (`fitness-club`) | 高能黑红运动脉冲风 | 产品落地页 | 体育运动 |
| 37 | **美式复古漫画出版社** (`comic-zine`) | 波普漫画分镜风 | 创意实验 | 数字娱乐 |
| 38 | **零信任网络安全态势中心** (`cyber-security-soc`) | 矩阵雷达威胁防御风 | 数据看板 | 开发者工具 |
| 39 | **巴黎沙龙小众香水工坊** (`perfume-atelier`) | 法式玻璃香氛诗意风 | 品牌电商 | 时尚奢品 |
| 40 | **温暖萌宠医疗与洗护中心** (`pet-clinic-care`) | 暖杏治愈萌宠风 | 产品落地页 | 医疗健康 |
| 41 | **深度科技创投通讯专栏** (`indie-newsletter`) | 清晰长文通讯风 | 杂志资讯 | 金融科技 |
| 42 | **黑白纪实摄影师画廊** (`photography-monochrome`) | 暗房银盐极简摄影风 | 创意作品集 | 设计创意 |
| 43 | **端到端加密云盘协作** (`cloud-storage-drive`) | 明快卡片文件管理风 | SaaS 平台 | 开发者工具 |
| 44 | **当代数字艺术双年展** (`museum-exhibition`) | 瑞士展览海报大字风 | 杂志资讯 | 设计创意 |
| 45 | **江户前板前怀石预约** (`sushi-omakase`) | 黑金漆器日式高定风 | 品牌电商 | 餐饮美食 |
| 46 | **多语言沉浸口语教练** (`language-tutor-app`) | 糖果活力语言学习风 | SaaS 平台 | 教育培训 |
| 47 | **都市天际线豪宅顾问** (`real-estate-luxury`) | 鎏金石材地产画册风 | 品牌电商 | 建筑地产 |
| 48 | **网页版合成器音乐工作站** (`synth-daw-web`) | 硬件模块化合成器风 | 创意实验 | 数字娱乐 |
| 49 | **国际城市马拉松赛事官网** (`marathon-event`) | 运动流线渐变活力风 | 产品落地页 | 体育运动 |
| 50 | **资深 AI 产品经理求职档案** (`resume-pm`) | 结构化卡片产品履历风 | 创意作品集 | 求职简历 |
| 51 | **城市超充网络运营看板** (`ev-charging-map`) | 能源网格调度终端风 | 数据看板 | 汽车出行 |
| 52 | **森林星空野奢露营地** (`glamping-camp`) | 篝火星空野奢度假风 | 品牌电商 | 旅行度假 |
| 53 | **开源组织与赞助者中心** (`open-source-sponsor`) | 极客开源社区风 | SaaS 平台 | 开发者工具 |
| 54 | **分布式架构师白皮书简历** (`resume-backend-arch`) | 技术架构蓝图网格风 | 创意作品集 | 求职简历 |
| 55 | **AI 与大模型全栈工程师主页** (`resume-ai-eng`) | 赛博实验室玻璃风 | 产品落地页 | 求职简历 |
| 56 | **跨平台移动与图形工程师名片** (`resume-mobile-eng`) | 苹果设备拟物 Bento 风 | 创意作品集 | 求职简历 |
| 57 | **极客终端命令行全栈简历** (`resume-cli-terminal`) | 极客 Zsh 终端简历风 | 创意作品集 | 求职简历 |
| 58 | **极客 Git 热力图全栈简历** (`resume-git-profile`) | Git 主页热力图风 | 创意作品集 | 求职简历 |
| 59 | **Neovim 分屏极客全栈简历** (`resume-neovim-buffer`) | Neovim TokyoNight 编辑器风 | 创意作品集 | 求职简历 |
| 60 | **API 文档规范极客全栈简历** (`resume-openapi-swagger`) | OpenAPI 交互文档风 | 创意作品集 | 求职简历 |
| 61 | **单页・手冲精品咖啡烘焙工坊** (`onepage-coffee-roastery`) | 单页咖啡烘焙手账风 | 单页长卷 | 餐饮美食 |
| 62 | **单页・极简效率清单桌面应用** (`onepage-indie-app`) | 单页原生软件发布风 | 单页长卷 | 开发者工具 |
| 63 | **单页・落日电子音乐节** (`onepage-music-festival`) | 单页霓虹声浪海报风 | 单页长卷 | 数字娱乐 |
| 64 | **单页・京都柴烧手作陶艺馆** (`onepage-ceramic-studio`) | 单页侘寂风物长卷 | 单页长卷 | 设计创意 |
| 65 | **单页・随身 AI 声学录音硬件** (`onepage-ai-hardware`) | 单页工业钛金硬件风 | 单页长卷 | AI 与科技 |
| 66 | **单页・午夜独立书店与黑胶阅读室** (`onepage-bookstore-cafe`) | 单页森绿黄铜书卷风 | 单页长卷 | 教育培训 |
| 67 | **单页・阿尔卑斯公路自行车俱乐部** (`onepage-cycling-club`) | 单页黄黑竞技路书风 | 单页长卷 | 体育运动 |
| 68 | **单页・零延迟边缘数据库发布页** (`onepage-saas-waitlist`) | 单页开发者基建发布风 | 单页长卷 | AI 与科技 |
| 69 | **单页・法式庄园婚礼电子请柬** (`onepage-wedding-invite`) | 单页奶油真丝请柬风 | 单页长卷 | 时尚奢品 |
| 70 | **单页・新宿深夜素食拉面屋台** (`onepage-vegan-ramen`) | 单页居酒屋暖帘风 | 单页长卷 | 餐饮美食 |
| 71 | **单页・极简艺术总监个人主页** (`onepage-creative-director`) | 单页美术馆画册风 | 单页长卷 | 设计创意 |
| 72 | **单页・设计工程双周谈播客官网** (`onepage-podcast-show`) | 单页暗夜音频电台风 | 单页长卷 | 数字娱乐 |
| 73 | **单页・北欧美学数字齿科诊所** (`onepage-dental-clinic`) | 单页洁净冰川医美风 | 单页长卷 | 医疗健康 |
| 74 | **单页・日内瓦独立制表周年典藏** (`onepage-classic-watch`) | 单页勃艮第鎏金时计风 | 单页长卷 | 时尚奢品 |
| 75 | **单页・全球 48 小时开源黑客松** (`onepage-hackathon`) | 单页荧光终端赛事风 | 单页长卷 | 游戏娱乐 |
| 76 | **单页・冰岛黑沙滩温泉秘境酒店** (`onepage-boutique-hotel`) | 单页北欧玄武岩度假风 | 单页长卷 | 旅行度假 |
| 77 | **单页・城市折叠电助力滑板车** (`onepage-ev-scooter`) | 单页碳纤维工业机械风 | 单页长卷 | 汽车出行 |
| 78 | **单页・原子化设计系统开源发布页** (`onepage-design-system`) | 单页开源设计令牌风 | 单页长卷 | 开发者工具 |
| 79 | **单页・全栈架构师一页式长卷简历** (`onepage-fullstack-scroll`) | 单页极客履历长卷风 | 单页长卷 | 求职简历 |
| 80 | **单页・深海珊瑚礁生态修复计划** (`onepage-nonprofit-ocean`) | 单页海洋生态叙事风 | 单页长卷 | 建筑地产 |
| 81 | **单页・Unix Man手册全栈简历** (`onepage-cli-manpage`) | 单页 POSIX 手册终端风 | 单页长卷 | 求职简历 |
| 82 | **单页・VS Code 代码大纲极客简历** (`onepage-vscode-scroll`) | 单页 IDE 源码缓冲区风 | 单页长卷 | 求职简历 |
| 83 | **单页・Htop 进程监控风全栈简历** (`onepage-htop-telemetry`) | 单页 TUI 遥测看板风 | 单页长卷 | 求职简历 |
| 84 | **单页・Tmux 多窗格全栈工作台简历** (`onepage-tmux-devtools`) | 单页 Tmux 终端分屏风 | 单页长卷 | 求职简历 |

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

# 5. 使用 release-it 发布新版本（支持先执行试运行校验）
pnpm release:dry
pnpm release
```

---

## 🚢 版本发布与 GitHub Pages 自动部署

- **版本发布 (`release-it`)**：配置文件位于 [`.release-it.json`](./.release-it.json)。执行 `pnpm release` 会自动先运行 `pnpm test`、`pnpm typecheck` 与 `pnpm build`，随后自动更新版本号、生成 `v*` Git Tag 并创建 GitHub Release（需配置 `GITHUB_TOKEN`）。
- **GitHub Actions 部署 Pages**：工作流位于 [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml)。推送代码至 `main` 分支或推送 `v*` 版本标签后，Actions 会自动执行测试、通过 `actions/configure-pages` 自动识别自定义域名（`/`）或仓库子路径（`/candy-page/`）进行构建（含 `404.html` SPA 路由回退）并发布至 GitHub Pages。
  - **首次启用提示**：请确保在 GitHub 仓库的 `Settings -> Pages -> Build and deployment -> Source` 中选择 **GitHub Actions**。
- **Docker 镜像构建与发布**：
  - 根目录已提供多阶段构建 [`Dockerfile`](./Dockerfile)、[`nginx.conf`](./nginx.conf) 与 [`docker-compose.yml`](./docker-compose.yml)，支持本地一键启动（默认映射 `8080` 端口）：
    ```bash
    docker compose up -d --build
    ```
  - GitHub Actions 工作流 [`.github/workflows/docker-publish.yml`](./.github/workflows/docker-publish.yml) 会在通过单元测试与类型检查后，自动构建 `linux/amd64` 与 `linux/arm64` 双架构镜像并推送至 GitHub Container Registry（`ghcr.io/teatang/candy-page`）。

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
├── .github/workflows/       # GitHub Actions (CI 检查、Pages 部署 & Docker 镜像发布)
├── .release-it.json         # release-it 自动化版本发布配置
├── Dockerfile               # 多阶段 Docker 构建文件 (Node 构建 + Nginx 托管)
├── docker-compose.yml       # Docker Compose 一键编排启动配置
├── nginx.conf               # Nginx SPA 路由回退与 Gzip 缓存配置
├── LICENSE                  # MIT 开源协议
├── README.md                # 中文说明文档（默认）
└── README.en.md             # 英文说明文档
```

---

## 📬 联系与定制

如果需要更多的网页模版、定制品牌风格或专属 AI 提示词体系，欢迎联系我：

- **邮箱**：`tea.tang1211@gmail.com`

---

## 📄 开源协议

本项目基于 [MIT License](./LICENSE) 开源发布。
