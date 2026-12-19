import { markRaw } from 'vue'
import type { WebTemplate } from '@/types/template'
import CyberNeonTemplate from '@/templates/CyberNeonTemplate.vue'
import SwissBauhausTemplate from '@/templates/SwissBauhausTemplate.vue'
import GlassBentoTemplate from '@/templates/GlassBentoTemplate.vue'
import NeoBrutalismTemplate from '@/templates/NeoBrutalismTemplate.vue'
import QuietLuxuryTemplate from '@/templates/QuietLuxuryTemplate.vue'
import Y2kVaporTemplate from '@/templates/Y2kVaporTemplate.vue'
import OrganicBotanicalTemplate from '@/templates/OrganicBotanicalTemplate.vue'
import FintechTerminalTemplate from '@/templates/FintechTerminalTemplate.vue'
import WarmArtisanTemplate from '@/templates/WarmArtisanTemplate.vue'
import SpatialArchTemplate from '@/templates/SpatialArchTemplate.vue'
import { EXTRA_TEMPLATES } from '@/data/extraTemplates'
import { EXTRA_TEMPLATES_PART2 } from '@/data/extraTemplatesPart2'
import { ONE_PAGE_TEMPLATES } from '@/data/onePageTemplates'
import { enrichTemplatesPrompts } from '@/data/promptBuilder'

/**
 * 糖果网页 (Candy Page) 核心模版注册表
 * 包含 84 套不同设计流派、跨行业及单页长卷网页模版及其完整双语 AI 复刻提示词
 */
const BASE_TEMPLATES: WebTemplate[] = [
  {
    id: 'cyber-neon',
    name: {
      zh: '赛博霓虹 AI 云平台',
      en: 'Cyberpunk Neon AI Cloud',
    },
    styleName: {
      zh: '赛博霓虹暗黑风',
      en: 'Cyberpunk Neon HUD',
    },
    description: {
      zh: '结合深空暗黑底色、电子青与品红霓虹光晕及 HUD 集群遥测交互的硬核 AI SaaS 模版。',
      en: 'High-contrast cyber dark void with electric cyan/magenta glow and interactive GPU cluster HUD.',
    },
    category: 'saas',
    industry: 'ai-tech',
    tags: {
      zh: ['霓虹光效', 'HUD面板', 'AI算力', '暗黑美学'],
      en: ['Neon Glow', 'HUD Panel', 'AI Compute', 'Dark Sci-Fi'],
    },
    pages: [
      { id: 'home', label: { zh: '矩阵首页', en: 'Matrix Home' } },
      { id: 'nodes', label: { zh: '节点拓扑', en: 'GPU Nodes' } },
      { id: 'pricing', label: { zh: '算力定价', en: 'Pricing' } },
      { id: 'docs', label: { zh: 'API 文档', en: 'API Docs' } },
    ],
    accentGradient: 'from-cyan-500 via-indigo-500 to-fuchsia-500',
    accentColor: '#22D3EE',
    recommendedTheme: 'dark',
    component: markRaw(CyberNeonTemplate),
    prompt: {
      designPhilosophy: {
        zh: '以深邃夜空作为画布，利用细密网格线与高饱和度的电子青、品红荧光建立科技纵深感，通过等宽字体与实时状态灯强化极客与算力调度氛围。',
        en: 'Use a deep cosmic dark canvas paired with fine coordinate gridlines and electric cyan/magenta neon halos. Monospace telemetry badges create a crisp futuristic infrastructure vibe.',
      },
      colorPalette: ['#060714', '#22D3EE', '#D946EF', '#10B981', '#0F172A'],
      typography: {
        zh: '标题使用无衬线粗体（Inter / 思源黑体）搭配渐变填充；数据指标与标签全部采用等宽字体（JetBrains Mono）保持对齐感。',
        en: 'Extra-bold geometric sans-serif for gradient headlines; JetBrains Mono for status tags, cluster nodes, and tabular metrics.',
      },
      motionAndEffects: {
        zh: '半透明毛玻璃容器 + 霓虹外发光阴影（box-shadow），节点切换按钮和超频开关带即时状态反馈。',
        en: 'Backdrop-blurred HUD cards with subtle cyan outer glow shadows, interactive region switcher, and live overclock toggle.',
      },
      fullPrompt: {
        zh: `请为我设计一个「赛博朋克霓虹风格」的分布式 AI 算力平台 SaaS 网页：
1. 配色方案：夜间模式采用深空黑 (#060714) 背景，搭配电子青 (#22D3EE) 与霓虹品红 (#D946EF) 弥散光晕及 36px 细网格背景；日间模式切换为极浅冷灰底色搭配高对比青紫渐变。
2. 首页与 HUD：顶部导航含品牌标识、4 个子页面标签与实时延迟状态绿灯；主体 7:5 分栏，左侧展示渐变大标题、副文案和带发光阴影的 CTA 按钮；右侧为毛玻璃 HUD 集群监控卡片（支持东京/法兰克福/硅谷切换与超频开关），底部附全球骨干网生态伙伴条。
3. 其余子页面：节点拓扑页（按区域过滤 6 张 GPU 显存与温度进度条卡片）、算力定价页（月付/年付切换 + GPU 卡数滑块估算器 + 3 档定价卡）、API 文档页（左侧端点选择 + 右侧 cURL 代码与 200 OK JSON 响应面板）。`,
        en: `Design a Cyberpunk Neon AI Cloud SaaS multi-page website:
1. Palette: Deep void background (#060714) with 36px coordinate gridlines, blurred cyan (#22D3EE) & magenta (#D946EF) radial glows; crisp icy slate palette for Day mode.
2. Home & HUD: Top header with pulsing latency status pill; 7:5 split hero with gradient typography on the left and a glassmorphic HUD telemetry card on the right (Tokyo/Frankfurt/Silicon region tabs + Turbo Overclock toggle), plus a global fiber backbone partner strip.
3. Sub-Pages: GPU Nodes page (regional filter + 6 H200/B200 utilization & thermal progress cards), Pricing page (monthly/annual switch + GPU count slider + 3 tiers), and API Docs page (endpoint selector + cURL snippet & live JSON response box).`,
      },
    },
  },
  {
    id: 'swiss-bauhaus',
    name: {
      zh: '瑞士包豪斯设计期刊',
      en: 'Swiss Bauhaus Editorial',
    },
    styleName: {
      zh: '国际主义网格风',
      en: 'Swiss International Grid',
    },
    description: {
      zh: '严格遵循包豪斯几何分割、粗实线边框与朱红色视觉锚点的数字杂志与创意专栏模版。',
      en: 'Strict geometric grid lines, bold asymmetric typography, and vermilion red focal accents.',
    },
    category: 'editorial',
    industry: 'design',
    tags: {
      zh: ['包豪斯', '不对称网格', '大字排版', '朱红撞色'],
      en: ['Bauhaus', 'Swiss Grid', 'Bold Type', 'Vermilion'],
    },
    pages: [
      { id: 'issue', label: { zh: '本期封面', en: 'Cover Issue' } },
      { id: 'articles', label: { zh: '深度专访', en: 'Essays' } },
      { id: 'archive', label: { zh: '过刊档案', en: 'Archive' } },
      { id: 'about', label: { zh: '订阅编辑部', en: 'Subscribe' } },
    ],
    accentGradient: 'from-rose-600 via-red-500 to-amber-500',
    accentColor: '#E63946',
    recommendedTheme: 'light',
    component: markRaw(SwissBauhausTemplate),
    prompt: {
      designPhilosophy: {
        zh: '致敬瑞士国际主义平面设计：摒弃多余圆角与阴影，依靠 2px 实体分割线、几何色块（圆、方、弧）和强烈字号反差构建理性而富有张力的版面秩序。',
        en: 'Homage to Swiss International Style: zero drop shadows or soft blurs. Relies on crisp 2px structural borders, primitive Bauhaus shapes, and dramatic typographic scale contrast.',
      },
      colorPalette: ['#F4F1EA', '#111111', '#E63946', '#121212'],
      typography: {
        zh: '超大号紧密字距无衬线黑体标题，配合全大写宽字距（tracking-widest）的目录编号与刊号标签。',
        en: 'Tightly tracked heavy sans-serif display headlines contrasted with wide-tracked uppercase metadata and oversized numerical indices.',
      },
      motionAndEffects: {
        zh: '右侧目录索引支持点击高亮切换为朱红色整块反白状态，按钮采用硬朗的微上移反馈。',
        en: 'Interactive right-hand article index switches active rows to full-bleed vermilion red highlights with crisp hover transitions.',
      },
      fullPrompt: {
        zh: `请设计一个「瑞士国际主义 / 包豪斯风格」的数字设计杂志网页：
1. 配色与材质：日间采用复古纸张米白 (#F4F1EA) 配纯黑 (#111111) 与朱红 (#E63946)；夜间切换为深炭黑底配米白线框。禁止圆角和投影。
2. 结构布局：整体被 2px 实线框包裹，顶部为刊名与红色期号条幅；主体 7:5 分栏，左侧放置几何三原形组合图标、大号粗体宣言与CTA按钮，右侧为可点击切换的 01/02/03 专题索引列表。`,
        en: `Create a Swiss Bauhaus digital editorial webpage:
1. Aesthetics: Warm paper off-white (#F4F1EA), ink black (#111111), and vermilion red (#E63946) with 2px solid structural grid borders—zero border-radius and zero blur shadows.
2. Layout: Top masthead bar with red issue badge; 7:5 asymmetric grid featuring geometric circle/square/quarter-circle motifs and oversized headline on the left, and a clickable numbered article index on the right.`,
      },
    },
  },
  {
    id: 'glass-bento',
    name: {
      zh: '极光毛玻璃便当盒引擎',
      en: 'Glassmorphism Bento Engine',
    },
    styleName: {
      zh: '现代毛玻璃 Bento 风',
      en: 'Frosted Glass Bento',
    },
    description: {
      zh: '采用苹果式通透毛玻璃材质、柔美弥散背景光球与模块化 Bento 宫格的开发者产品落地页。',
      en: 'Translucent frosted cards over dreamy aura gradients organized in a crisp modular Bento grid.',
    },
    category: 'landing',
    industry: 'developer',
    tags: {
      zh: ['毛玻璃', 'Bento宫格', '开发者工具', '弥散光'],
      en: ['Glassmorphism', 'Bento Grid', 'DevTools', 'Mesh Aura'],
    },
    pages: [
      { id: 'overview', label: { zh: '产品概览', en: 'Overview' } },
      { id: 'features', label: { zh: '边缘能力', en: 'Capabilities' } },
      { id: 'pricing', label: { zh: '团队方案', en: 'Pricing' } },
      { id: 'changelog', label: { zh: '更新日志', en: 'Changelog' } },
    ],
    accentGradient: 'from-indigo-500 via-sky-500 to-teal-400',
    accentColor: '#6366F1',
    recommendedTheme: 'light',
    component: markRaw(GlassBentoTemplate),
    prompt: {
      designPhilosophy: {
        zh: '通过底层柔和的彩色弥散球体与上层高模糊半透明卡片形成“通透呼吸感”，用 Bento 便当盒宫格将 CLI 命令、延迟指标与 SLA 进度条优雅收纳。',
        en: 'Layer luminous pastel gradient orbs beneath backdrop-blur-xl cards with hairline translucent borders, organizing CLI demos and key metrics inside a harmonious Bento grid.',
      },
      colorPalette: ['#EEF2FF', '#6366F1', '#0EA5E9', '#10B981', '#090D16'],
      typography: {
        zh: '清爽现代的无衬线标题搭配等宽代码块，指标数字使用特粗字体并辅以蓝青渐变。',
        en: 'Clean geometric sans-serif headings paired with terminal monospace snippets and oversized gradient metric figures.',
      },
      motionAndEffects: {
        zh: '版本计划胶囊按钮支持切换，毛玻璃边框随日夜模式自动调整透明度与内描边亮度。',
        en: 'Interactive plan pill switcher and adaptive frosted glass borders across Day and Night themes.',
      },
      fullPrompt: {
        zh: `请设计一个「现代毛玻璃 Bento 便当盒风格」的开发者 API 平台落地页：
1. 视觉风格：背景铺设柔和靛蓝与天蓝弥散光球，前景所有卡片均使用大圆角 (rounded-3xl)、半透明背景与 backdrop-blur-xl 毛玻璃效果。
2. 页面结构：顶部居中展示版本徽章、主标题与一句话简介；下方采用 6 列 Bento 宫格，左侧 4 列放置带红黄绿窗口圆点的终端代码部署框与定价切换开关，右侧 2 列堆叠「18ms 边缘延迟」和「99.99% SLA 进度条」两张核心数据卡。`,
        en: `Build a Glassmorphism Bento Grid developer landing page:
1. Visuals: Soft floating indigo/sky gradient orbs behind frosted translucent cards (rounded-3xl, backdrop-blur-xl, 1px hairline borders).
2. Layout: Centered hero header with release pill; 6-column Bento grid below featuring a 4-column interactive CLI terminal card with pricing toggle and two stacked 2-column metric tiles (18ms Edge Latency & 99.99% SLA bar).`,
      },
    },
  },
  {
    id: 'neo-brutalism',
    name: {
      zh: '新粗野波普游戏工坊',
      en: 'Neo-Brutalism Game Studio',
    },
    styleName: {
      zh: '新粗野主义波普风',
      en: 'Neo-Brutalism Pop',
    },
    description: {
      zh: '高饱和荧光撞色、3px 粗黑描边与硬朗偏移阴影碰撞出的高能量独立游戏作品集模版。',
      en: 'High-energy indie studio showcase with 3px solid ink borders, hard offset shadows, and acid pop hues.',
    },
    category: 'portfolio',
    industry: 'gaming',
    tags: {
      zh: ['新粗野主义', '硬阴影', '波普撞色', '游戏创意'],
      en: ['Neo-Brutalism', 'Hard Shadow', 'Pop Colors', 'Indie Game'],
    },
    pages: [
      { id: 'studio', label: { zh: '工坊首页', en: 'Studio' } },
      { id: 'games', label: { zh: '游戏图鉴', en: 'Games' } },
      { id: 'devlog', label: { zh: '开发日志', en: 'Devlog' } },
      { id: 'shop', label: { zh: '周边商店', en: 'Merch Shop' } },
    ],
    accentGradient: 'from-lime-400 via-yellow-400 to-pink-500',
    accentColor: '#F472B6',
    recommendedTheme: 'light',
    component: markRaw(NeoBrutalismTemplate),
    prompt: {
      designPhilosophy: {
        zh: '反叛过度精致的温和设计，使用高对比酸性柠檬绿、明黄与芭比粉，结合粗黑框线与无模糊实心偏移阴影，营造极具街机趣味的视觉冲击。',
        en: 'Rebelling against soft minimalism with bold 3px borders, zero-blur hard offset shadows (5px 5px 0 #000), tilted sticker badges, and energetic arcade color blocks.',
      },
      colorPalette: ['#FFFDF5', '#D9F99D', '#F472B6', '#FACC15', '#38BDF8'],
      typography: {
        zh: '全粗体（font-black）大写字母标题与紧凑行高，贴纸徽章采用轻微旋转（-rotate-2）增加手工拼贴趣味。',
        en: 'Heavyweight uppercase display headings, punchy tight line heights, and slightly rotated sticker badges for playful print zine energy.',
      },
      motionAndEffects: {
        zh: '支持点赞星星计数器点击交互，作品卡片悬停时向左上微浮，按钮按压有实体位移按压感。',
        en: 'Interactive star-like counter button, crisp lift-on-hover game cards, and tactile press displacement on primary CTAs.',
      },
      fullPrompt: {
        zh: `请设计一个「新粗野主义 (Neo-Brutalism) 波普风」的独立游戏工作室作品集网页：
1. 核心样式：使用奶白 (#FFFDF5) 为底，搭配酸性绿 (#D9F99D)、荧光粉 (#F472B6)、亮黄 (#FACC15) 色块；所有卡片和按钮均采用 3px 黑色实线边框与硬朗偏移实心阴影 (4px 4px 0 #000)。
2. 内容结构：顶部导航条带工作室名称与可点击增加的点赞数徽章；主体左侧展示倾斜贴纸标签、全大写粗体口号与粉色试玩按钮，右侧堆叠 3 张不同高饱和色卡的游戏项目列表。`,
        en: `Design a Neo-Brutalism Indie Game Studio portfolio page:
1. Styling: Warm cream (#FFFDF5) canvas with acid lime (#D9F99D), hot pink (#F472B6), and electric yellow (#FACC15) blocks; every container uses 3px solid black borders and hard zero-blur offset shadows.
2. Layout: Bold top bar with interactive star counter; left hero panel with tilted cyan sticker tag, uppercase black-weight headline, and tactile CTA; right column stacking three colorful game showcase cards.`,
      },
    },
  },
  {
    id: 'quiet-luxury',
    name: {
      zh: '静奢高定羊绒品牌馆',
      en: 'Quiet Luxury Cashmere House',
    },
    styleName: {
      zh: '静奢高定极简风',
      en: 'Quiet Luxury Editorial',
    },
    description: {
      zh: '以温润雪花石膏白、衬线体与克制留白演绎奢华时装质感，自带色卡切换与加购交互。',
      en: 'Refined serif typography, alabaster warmth, generous whitespace, and interactive garment swatch switching.',
    },
    category: 'ecommerce',
    industry: 'fashion',
    tags: {
      zh: ['静奢风', '衬线字体', '高定电商', '色卡切换'],
      en: ['Quiet Luxury', 'Serif Type', 'Fashion', 'Swatch Picker'],
    },
    pages: [
      { id: 'collection', label: { zh: '早秋画册', en: 'Lookbook' } },
      { id: 'catalog', label: { zh: '成衣目录', en: 'Catalog' } },
      { id: 'atelier', label: { zh: '工坊工艺', en: 'Atelier' } },
      { id: 'boutiques', label: { zh: '预约鉴赏', en: 'Salon Visit' } },
    ],
    accentGradient: 'from-stone-400 via-amber-700 to-stone-800',
    accentColor: '#A8896C',
    recommendedTheme: 'light',
    component: markRaw(QuietLuxuryTemplate),
    prompt: {
      designPhilosophy: {
        zh: '遵循“少即是多”的老钱静奢美学：拒绝浮夸特效与刺眼纯白，改用雪花石膏暖白（#FAF7F2）与深浓缩咖啡棕（#141210），让材质纹理与优雅比例成为主角。',
        en: 'Embodying understated luxury: warm alabaster (#FAF7F2) and deep espresso (#141210), generous breathing room, hairline dividers, and museum-grade lookbook framing.',
      },
      colorPalette: ['#FAF7F2', '#1D1916', '#D6CFC2', '#5C4D42', '#141210'],
      typography: {
        zh: '大标题采用经典高对比衬线体（Serif），导航与副标采用宽字距全大写无衬线体形成精致反差。',
        en: 'Graceful high-contrast editorial serif for titles paired with ultra-wide tracked uppercase labels for navigation and pricing.',
      },
      motionAndEffects: {
        zh: '点击不同面料圆点色卡，右侧 Lookbook 陈列背景平稳过渡至对应高级灰/驼色/曜石黑，并支持加入购物袋实时计数。',
        en: 'Clicking fabric swatch dots smoothly transitions the right-hand Lookbook canvas hue while updating the shopping bag counter.',
      },
      fullPrompt: {
        zh: `请设计一个「静奢高定极简风 (Quiet Luxury)」的服装品牌电商单品展示页：
1. 色彩与排版：日间使用雪花石膏米白 (#FAF7F2) 配深棕文字，夜间使用浓缩咖啡黑 (#141210) 配暖米色文字。标题使用优雅衬线体，导航采用宽字距大写字母。
2. 布局与交互：顶部三栏式极简导航（系列/名称/购物袋计数）；主体左右 6:6 对称陈列，左侧展示单品故事、价格、可点击切换面料颜色的圆点选择器及极简边框加购按钮；右侧为随选中色卡平滑变色的 Lookbook 画册框。`,
        en: `Create a Quiet Luxury fashion e-commerce showcase page:
1. Aesthetics: Alabaster (#FAF7F2) light mode and deep espresso (#141210) dark mode. High-contrast serif display headings with wide-tracked uppercase metadata and hairline borders.
2. Layout & Interaction: Minimal 3-part header with live bag counter; 50/50 split featuring garment narrative, clickable circular fabric swatches (Oatmeal/Espresso/Obsidian), and an outline Add-to-Bag button that updates a color-reactive lookbook panel.`,
      },
    },
  },
  {
    id: 'y2k-vapor',
    name: {
      zh: '千禧年 Y2K 复古视窗',
      en: 'Retro Y2K VaporOS',
    },
    styleName: {
      zh: 'Y2K 千禧复古风',
      en: 'Y2K Chrome Vaporwave',
    },
    description: {
      zh: '还原千禧年初代桌面系统窗口、全息粉紫渐变标题栏与带律动频谱的复古音频播放器。',
      en: 'Nostalgic 2000s OS window frames, holographic gradient titlebars, and an interactive retro audio player.',
    },
    category: 'creative',
    industry: 'entertainment',
    tags: {
      zh: ['Y2K美学', '复古系统', '音游视觉', '全息渐变'],
      en: ['Y2K', 'Retro OS', 'Audio Player', 'Holographic'],
    },
    pages: [
      { id: 'desktop', label: { zh: '系统桌面', en: 'Desktop' } },
      { id: 'mixtapes', label: { zh: '混音专辑', en: 'Mixtapes' } },
      { id: 'gallery', label: { zh: '像素画廊', en: 'Pixel Art' } },
      { id: 'guestbook', label: { zh: '留言板', en: 'Guestbook' } },
    ],
    accentGradient: 'from-pink-500 via-purple-500 to-cyan-400',
    accentColor: '#EC4899',
    recommendedTheme: 'dark',
    component: markRaw(Y2kVaporTemplate),
    prompt: {
      designPhilosophy: {
        zh: '复刻 2000 年前后互联网黄金时代的乐观奇幻感：经典操作系统的斜角边框与最小化按钮、金属全息渐变与像素级等宽音轨窗口。',
        en: 'Capture early-2000s cyber optimism with classic beveled desktop windows, rainbow chrome titlebars, and neon-green CRT equalizer displays.',
      },
      colorPalette: ['#FF3CAC', '#784BA0', '#2B86C5', '#A3E635', '#190933'],
      typography: {
        zh: '系统标题栏与播放器使用等宽像素感字体，主标语使用厚重现代无衬线体提升可读性。',
        en: 'Retro terminal monospace for window chrome and tracklists contrasted against bold glossy sans-serif hero copy.',
      },
      motionAndEffects: {
        zh: '内置可交互音乐播放器：支持播放/暂停切换与切歌，动态频谱柱状条随曲目与播放状态实时跃动。',
        en: 'Interactive mini audio widget with Play/Pause and Next Track controls animating the 14-bar gradient spectrum visualizer.',
      },
      fullPrompt: {
        zh: `请设计一个「千禧年 Y2K 复古系统风格」的数字娱乐与音乐主题网页：
1. 视觉元素：采用粉紫青全息渐变背景，主体包裹在一个经典 2000s 操作系统视窗内，带有斜角边框、粉紫渐变标题栏与右上角「_ □ ×」窗口控制按钮。
2. 交互组件：左侧放置果冻质感渐变圆角按钮与标题；右侧嵌入一台黑底荧光绿字体的复古 MP3 播放器，包含滚动歌名、14 根渐变频谱条以及播放/暂停、下一首交互按钮。`,
        en: `Design a Retro Y2K VaporOS digital entertainment webpage:
1. Visuals: Holographic pink-purple-cyan gradient canvas framing a nostalgic 2000s desktop window with beveled borders, a gradient titlebar, and classic minimize/maximize/close buttons.
2. Interactive Widget: Glossy pill CTA on the left; embedded CRT-style mini MP3 player on the right with lime-green track display, 14-bar gradient audio equalizer, and functional Play/Pause + Next Track buttons.`,
      },
    },
  },
  {
    id: 'organic-botanical',
    name: {
      zh: '森栖植物疗愈空间',
      en: 'Botanica Organic Wellness',
    },
    styleName: {
      zh: '有机自然治愈风',
      en: 'Organic Botanical Calm',
    },
    description: {
      zh: '鼠尾草绿与温润亚麻底色配合大圆角胶囊卡片，呈现令人瞬间放松的身心灵疗愈预约网站。',
      en: 'Sage green and linen tones with soft pill contours and an interactive wellness session booking card.',
    },
    category: 'landing',
    industry: 'wellness',
    tags: {
      zh: ['自然治愈', '鼠尾草绿', '预约交互', '有机圆角'],
      en: ['Wellness', 'Sage Green', 'Booking UI', 'Soft Pill'],
    },
    pages: [
      { id: 'sanctuary', label: { zh: '空间首页', en: 'Sanctuary' } },
      { id: 'rituals', label: { zh: '疗愈课程', en: 'Rituals' } },
      { id: 'apothecary', label: { zh: '芳疗选品', en: 'Apothecary' } },
      { id: 'journal', label: { zh: '呼吸引导', en: 'Breath Guide' } },
    ],
    accentGradient: 'from-emerald-600 via-teal-500 to-lime-500',
    accentColor: '#5A7D64',
    recommendedTheme: 'light',
    component: markRaw(OrganicBotanicalTemplate),
    prompt: {
      designPhilosophy: {
        zh: '借用植物叶片与鹅卵石的自然曲线（rounded-[2rem] 与胶囊按钮），用低饱和度鼠尾草绿与亚麻暖白降低视觉疲劳，传达柔和、安全的疗愈氛围。',
        en: 'Inspired by botanical curves and smooth river stones: low-saturation sage greens, warm linen surfaces, and generous rounded-full pills that soothe visual tension.',
      },
      colorPalette: ['#F3F5EE', '#5A7D64', '#C87D55', '#233128', '#17201B'],
      typography: {
        zh: '自然温润的衬线体大标题配合柔和的无衬线说明文字，保留充足行距。',
        en: 'Gentle editorial serif headlines paired with airy sans-serif body copy and generous line height.',
      },
      motionAndEffects: {
        zh: '右侧预约卡支持点击选择不同疗愈时段，点击预约后按钮平滑变为陶土暖橙确认状态。',
        en: 'Interactive time-slot pill grid that updates selection state and transitions the booking button to a warm terracotta confirmation.',
      },
      fullPrompt: {
        zh: `请设计一个「有机自然治愈系」的植物疗愈与冥想空间官网：
1. 色彩系统：日间采用亚麻暖灰 (#F3F5EE) 搭配鼠尾草绿 (#5A7D64) 与陶土点缀 (#C87D55)；夜间转为深森林墨绿 (#17201B)。
2. 布局细节：所有标签、按钮与预约容器均采用超大圆角或胶囊形状（rounded-[2rem] / rounded-full）。左侧展示衬线大标题与三个课程胶囊标签；右侧打造预约卡片，包含 6 个可选时间段按钮与一键预约反馈。`,
        en: `Build an Organic Botanical Wellness studio landing page:
1. Palette: Warm linen (#F3F5EE) with sage green (#5A7D64) and terracotta accents (#C87D55) in Day mode; deep forest moss (#17201B) in Night mode.
2. Layout & Interactivity: Soft organic rounded-[2rem] surfaces and pill tags on the left; an interactive booking card on the right featuring a 6-slot time selector and a stateful reservation CTA.`,
      },
    },
  },
  {
    id: 'fintech-terminal',
    name: {
      zh: '量子账本金融终端',
      en: 'Quantum Ledger Terminal',
    },
    styleName: {
      zh: '精密金融看板风',
      en: 'Fintech Precision UI',
    },
    description: {
      zh: '专为资产管理与量化分析打造的高精度数据终端看板，具备等宽对齐数字与周期柱图切换。',
      en: 'High-clarity wealth & quant dashboard with tabular-nums precision, ticker bar, and timeframe switching.',
    },
    category: 'dashboard',
    industry: 'finance',
    tags: {
      zh: ['金融看板', '等宽数字', '趋势柱图', '高信息密度'],
      en: ['Dashboard', 'Tabular Nums', 'Charts', 'Fintech'],
    },
    pages: [
      { id: 'overview', label: { zh: '资产总览', en: 'Portfolio' } },
      { id: 'markets', label: { zh: '全球行情', en: 'Markets' } },
      { id: 'analytics', label: { zh: '归因分析', en: 'Analytics' } },
      { id: 'alerts', label: { zh: '风控预警', en: 'Risk Alerts' } },
    ],
    accentGradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    accentColor: '#10B981',
    recommendedTheme: 'dark',
    component: markRaw(FintechTerminalTemplate),
    prompt: {
      designPhilosophy: {
        zh: '信息精确度高于一切：采用 tabular-nums 等宽数字防止数据跳动，克制使用翡翠绿与玫瑰红标识涨跌，以干净的 1px 边框划分清晰的资产结构。',
        en: 'Clarity and trust above ornament: strict tabular-nums alignment, restrained emerald/rose delta indicators, and crisp 1px structural cards.',
      },
      colorPalette: ['#0B0F14', '#111720', '#10B981', '#F43F5E', '#F8FAFC'],
      typography: {
        zh: '资产金额、股票代码与涨跌幅统一使用等宽数字字体（font-mono tabular-nums）。',
        en: 'Monospace tabular numerals for portfolio balances, ticker symbols, and percentage deltas.',
      },
      motionAndEffects: {
        zh: '支持 1D / 1W / 1M 周期切换，实时动态更新收益率徽章与 12 根柱状趋势图高度动画。',
        en: 'Interactive 1D / 1W / 1M timeframe toggle smoothly animating the 12-bar revenue chart and updating return badges.',
      },
      fullPrompt: {
        zh: `请设计一个「精密金融量化终端风格」的资产监控看板页面：
1. 配色与质感：夜间使用深石板黑 (#0B0F14) 与卡片深灰 (#111720)，日间使用极简冷白 (#F8FAFC)，统一用翡翠绿 (#10B981) 表达正向收益。
2. 结构设计：顶部放置实时大盘指数 Ticker 状态条；主面板展示超大号等宽数字总资产净值、涨跌幅徽章、右上角 1D/1W/1M 周期切换按钮、中间柱状趋势图以及底部三列持仓明细卡。`,
        en: `Create a Fintech Precision Terminal dashboard page:
1. Visuals: Deep slate dark (#0B0F14) and crisp cool white (#F8FAFC) light theme, anchored by emerald (#10B981) and rose (#F43F5E) delta badges.
2. Components: Top market ticker strip; main portfolio card with tabular-nums total balance, 1D/1W/1M timeframe switcher, animated 12-bar trend chart, and a 3-column asset allocation breakdown.`,
      },
    },
  },
  {
    id: 'warm-artisan',
    name: {
      zh: '麦香与黄油手作烘焙',
      en: 'Flour & Butter Artisan Bakery',
    },
    styleName: {
      zh: '温暖手作工坊风',
      en: 'Warm Craft & Cozy Retail',
    },
    description: {
      zh: '烘焙麦香奶油色系结合虚线邮票徽章与双分类菜单切换，充满温度的线下餐饮品牌官网。',
      en: 'Toasted cream tones, stamped dashed badges, and an interactive bread & coffee ordering menu.',
    },
    category: 'ecommerce',
    industry: 'food',
    tags: {
      zh: ['烘焙美食', '温暖奶油', '菜单点单', '手作温度'],
      en: ['Bakery', 'Warm Cream', 'Menu Tabs', 'Artisan'],
    },
    pages: [
      { id: 'home', label: { zh: '每日现烤', en: 'Daily Bake' } },
      { id: 'menu', label: { zh: '完整菜单', en: 'Full Menu' } },
      { id: 'story', label: { zh: '发酵工艺', en: 'Craft Story' } },
      { id: 'visit', label: { zh: '门店预订', en: 'Pre-Order' } },
    ],
    accentGradient: 'from-amber-500 via-orange-500 to-yellow-600',
    accentColor: '#B45309',
    recommendedTheme: 'light',
    component: markRaw(WarmArtisanTemplate),
    prompt: {
      designPhilosophy: {
        zh: '用烘焙可颂般的焦糖金与奶油米白唤醒食欲，辅以虚线邮票边框和温润衬线字体传递“手工现烤”的真实社区烟火气。',
        en: 'Evoke fresh sourdough warmth using toasted cream surfaces, caramel amber highlights, dashed stamp badges, and inviting serif menus.',
      },
      colorPalette: ['#FDF6EC', '#3B2618', '#B45309', '#F3E5D0', '#1D1612'],
      typography: {
        zh: '带有亲和力的衬线标题展现匠心工艺，搭配清晰易读的菜单价格与风味描述。',
        en: 'Warm inviting serif titles for craft storytelling paired with crisp sans-serif flavor notes and pricing.',
      },
      motionAndEffects: {
        zh: '支持「手工面包 / 手冲咖啡」菜单无缝切换，点击每张单品的「+ 加入」即可实时累加点单篮数量。',
        en: 'Tab switcher between Artisan Breads and Pour-Over Coffee, with interactive + Add buttons incrementing the live order bag.',
      },
      fullPrompt: {
        zh: `请设计一个「温暖手作工坊风格」的精品烘焙与咖啡品牌电商页面：
1. 配色方案：日间使用暖奶油底 (#FDF6EC) 搭配烘焙深棕 (#3B2618) 与焦糖琥珀 (#B45309)；夜间模式适配深可可棕 (#1D1612)。
2. 功能布局：顶部包含品牌名、虚线邮票风格的「现烤出炉」徽章及实时点单篮计数器；主体展示衬线大标题与「手工面包 / 手冲咖啡」双栏切换按钮，下方以 3 列卡片陈列产品、风味简介、价格和加购按钮。`,
        en: `Design a Warm Craft Artisan Bakery e-commerce webpage:
1. Palette: Toasted cream (#FDF6EC), roasted espresso (#3B2618), and caramel amber (#B45309) for Day mode; rich cocoa dark (#1D1612) for Night mode.
2. Layout & Features: Header with dashed stamp badge and live order bag count; serif hero intro; interactive category tabs (Artisan Breads / Pour-Over Coffee) controlling a 3-card menu grid with + Add cart actions.`,
      },
    },
  },
  {
    id: 'spatial-arch',
    name: {
      zh: 'KŌBŌ 空间建筑事务所',
      en: 'KŌBŌ Spatial Architects',
    },
    styleName: {
      zh: '建筑蓝图极简风',
      en: 'Architectural Blueprint Minimal',
    },
    description: {
      zh: '受当代建筑图纸启发的冷岩灰极简作品集，通过坐标索引与平面线框展示建筑作品细节。',
      en: 'Blueprint-inspired slate minimalism with coordinate metadata, project index switching, and spatial wireframes.',
    },
    category: 'portfolio',
    industry: 'architecture',
    tags: {
      zh: ['建筑设计', '空间感', '蓝图线框', '极简索引'],
      en: ['Architecture', 'Blueprint', 'Minimalist', 'Spatial'],
    },
    pages: [
      { id: 'works', label: { zh: '精选作品', en: 'Selected' } },
      { id: 'archive', label: { zh: '项目档案', en: 'Index' } },
      { id: 'research', label: { zh: '材料实验', en: 'Materials' } },
      { id: 'contact', label: { zh: '委托咨询', en: 'Inquire' } },
    ],
    accentGradient: 'from-zinc-500 via-stone-500 to-amber-500',
    accentColor: '#F59E0B',
    recommendedTheme: 'light',
    component: markRaw(SpatialArchTemplate),
    prompt: {
      designPhilosophy: {
        zh: '像建筑平面图纸一样克制而精准：采用极细 1px 直线、虚线平面示意图、经纬度坐标与轻微字重的无衬线标题，突出空间比例与静谧张力。',
        en: 'Restrained architectural precision: 1px hairline dividers, dashed blueprint floorplan wireframes, geographic coordinates, and light-weight typography.',
      },
      colorPalette: ['#ECEEEB', '#111315', '#F59E0B', '#52525B'],
      typography: {
        zh: '主标题采用轻量级（font-light）大号无衬线体，项目编号、面积与坐标全部采用等宽大写字体。',
        en: 'Light-weight architectural sans-serif display copy paired with uppercase monospace project codes, coordinates, and square-meter metrics.',
      },
      motionAndEffects: {
        zh: '左侧项目列表支持点击切换，右侧建筑平面线框卡片及施工说明随之实时联动更新。',
        en: 'Clicking any project in the left vertical index updates the right-hand blueprint wireframe card, location, area, and architectural notes.',
      },
      fullPrompt: {
        zh: `请设计一个「空间建筑极简主义风格」的建筑事务所作品集网站：
1. 配色与线条：日间使用清水混凝土浅灰 (#ECEEEB)，夜间使用深岩板黑 (#111315)，辅以极少量的建筑工程琥珀黄 (#F59E0B) 标记重点边框。
2. 页面布局：顶部单行等宽页眉展示事务所名称与地理经纬度坐标；下方采用 5:7 分栏，左侧为带左竖线指示条的项目编号索引（PRJ-01/02/03），右侧为带有虚线蓝图平面示意图和项目详情的展示框。`,
        en: `Build a Spatial Architectural Minimal portfolio webpage:
1. Aesthetics: Raw concrete grey (#ECEEEB) light mode and dark slate (#111315) dark mode with razor-thin borders and surgical amber (#F59E0B) focal accents.
2. Layout: Single-line monospace top bar with studio name and lat/long coordinates; light-weight headline; 5:7 split featuring a clickable vertical project index on the left and a dashed architectural wireframe card with project specs on the right.`,
      },
    },
  },
]

export const TEMPLATES_CATALOG: WebTemplate[] = enrichTemplatesPrompts([
  ...BASE_TEMPLATES,
  ...EXTRA_TEMPLATES,
  ...EXTRA_TEMPLATES_PART2,
  ...ONE_PAGE_TEMPLATES,
])
