import { markRaw } from 'vue'
import type { WebTemplate } from '@/types/template'
import AuroraAiTemplate from '@/templates/AuroraAiTemplate.vue'
import TokyoEditorialTemplate from '@/templates/TokyoEditorialTemplate.vue'
import NordicFurnitureTemplate from '@/templates/NordicFurnitureTemplate.vue'
import RetroPixelEduTemplate from '@/templates/RetroPixelEduTemplate.vue'
import VinylHifiTemplate from '@/templates/VinylHifiTemplate.vue'
import BiotechLabTemplate from '@/templates/BiotechLabTemplate.vue'
import SolarEvTemplate from '@/templates/SolarEvTemplate.vue'
import AlpineTravelTemplate from '@/templates/AlpineTravelTemplate.vue'
import Web3DefiTemplate from '@/templates/Web3DefiTemplate.vue'
import Clay3dAgencyTemplate from '@/templates/Clay3dAgencyTemplate.vue'
import DevDocsMinimalTemplate from '@/templates/DevDocsMinimalTemplate.vue'
import MatchaTeaTemplate from '@/templates/MatchaTeaTemplate.vue'
import PodcastWaveTemplate from '@/templates/PodcastWaveTemplate.vue'
import EsportsArenaTemplate from '@/templates/EsportsArenaTemplate.vue'
import SaasCrmCleanTemplate from '@/templates/SaasCrmCleanTemplate.vue'
import FilmDirectorTemplate from '@/templates/FilmDirectorTemplate.vue'
import KidScienceEduTemplate from '@/templates/KidScienceEduTemplate.vue'
import SmartHomeIotTemplate from '@/templates/SmartHomeIotTemplate.vue'
import BoutiqueHotelTemplate from '@/templates/BoutiqueHotelTemplate.vue'
import CraftCoffeeRoastTemplate from '@/templates/CraftCoffeeRoastTemplate.vue'
import ResumeEngineerTemplate from '@/templates/ResumeEngineerTemplate.vue'
import ResumeDesignerTemplate from '@/templates/ResumeDesignerTemplate.vue'
import ResumeGraduateTemplate from '@/templates/ResumeGraduateTemplate.vue'

/**
 * 糖果网页扩展模版库（第 11 套至第 33 套）
 * 每套模版均支持 4 个可浏览子页面、日夜双模式、中英文切换与 @container 响应式布局
 */
export const EXTRA_TEMPLATES: WebTemplate[] = [
  {
    id: 'aurora-ai',
    name: { zh: '极光渐变 AI 写作助手', en: 'AuroraWrite AI Studio' },
    styleName: { zh: '北极光流体玻璃风', en: 'Aurora Mesh Glass' },
    description: {
      zh: '融合青紫极光弥散光晕与玻璃态编辑器的智能写作 SaaS，支持多语调切换与模板库浏览。',
      en: 'Luminous teal-violet aurora backdrop with glassmorphic writing editor, tone switcher, and template hub.',
    },
    category: 'saas',
    industry: 'ai-tech',
    tags: { zh: ['极光渐变', 'AI写作', '玻璃态', '多页面'], en: ['Aurora', 'AI Writer', 'Glass', 'Multi-Page'] },
    pages: [
      { id: 'workspace', label: { zh: 'AI 工作台', en: 'Workspace' } },
      { id: 'templates', label: { zh: '灵感模板', en: 'Templates' } },
      { id: 'team', label: { zh: '团队协作', en: 'Team Sync' } },
      { id: 'pricing', label: { zh: '定价方案', en: 'Pricing' } },
    ],
    accentGradient: 'from-teal-400 via-violet-500 to-sky-400',
    accentColor: '#14B8A6',
    recommendedTheme: 'dark',
    component: markRaw(AuroraAiTemplate),
    prompt: {
      designPhilosophy: {
        zh: '以青绿与紫罗兰柔和极光作为画布情绪基调，前景采用高透毛玻璃写作卡片降低创作压迫感。',
        en: 'Calm teal-and-violet aurora orbs anchor a distraction-free frosted editor with tactile tone pills.',
      },
      colorPalette: ['#090B18', '#14B8A6', '#8B5CF6', '#38BDF8', '#F0FDFA'],
      typography: {
        zh: '现代无衬线粗体标题搭配宽松行距的正文编辑区，提升长文阅读舒适度。',
        en: 'Crisp geometric sans headings paired with airy, relaxed line-height editor prose.',
      },
      motionAndEffects: {
        zh: '支持工作台、灵感模板、团队同步与定价四页切换，语调胶囊实时切换文稿输出。',
        en: '4-page navigation with live tone preset switching and interactive word-count polishing.',
      },
      fullPrompt: {
        zh: '请设计一个「北极光流体玻璃风格」的 AI 写作 SaaS 多页面网页（Vue 3 + Tailwind CSS）：夜间底色 #090B18 配青紫弥散光球，顶部导航切换工作台/模板/协作/定价 4 个子页面，工作台包含多语调切换按钮与毛玻璃编辑器。',
        en: 'Design an Aurora Mesh Glass AI writing SaaS multi-page app: deep #090B18 void with teal/violet aura blurs, 4-tab navigation (Workspace, Templates, Team, Pricing), and an interactive tone-switching glass editor.',
      },
    },
  },
  {
    id: 'tokyo-editorial',
    name: { zh: '东京街头潮流杂志', en: 'Kinetic Tokyo Street Zine' },
    styleName: { zh: '原宿街头杂志风', en: 'Tokyo Zine Pop' },
    description: {
      zh: '借鉴东京街头印刷杂志的粗线框、明黄电光蓝撞色与涉谷/原宿街拍图鉴多页设计。',
      en: 'Harajuku print-zine energy with bold rules, electric yellow & cobalt contrasts, and Shibuya lookbooks.',
    },
    category: 'editorial',
    industry: 'fashion',
    tags: { zh: ['东京潮流', '街头杂志', '明黄撞色', 'Lookbook'], en: ['Streetwear', 'Tokyo Zine', 'Yellow Pop', 'Lookbook'] },
    pages: [
      { id: 'cover', label: { zh: '本期特辑', en: 'Feature' } },
      { id: 'lookbook', label: { zh: '街拍图鉴', en: 'Lookbook' } },
      { id: 'collabs', label: { zh: '联名企划', en: 'Collabs' } },
      { id: 'popup', label: { zh: '快闪空间', en: 'Pop-Up' } },
    ],
    accentGradient: 'from-yellow-400 via-blue-600 to-zinc-900',
    accentColor: '#FACC15',
    recommendedTheme: 'light',
    component: markRaw(TokyoEditorialTemplate),
    prompt: {
      designPhilosophy: {
        zh: '复刻东京纸质潮流志的张力排版，用明黄横幅与粗黑边框确立鲜明的街头文化气场。',
        en: 'Channel Tokyo print magazines with heavy black rules, acid-yellow highlight bars, and numbered street lookbooks.',
      },
      colorPalette: ['#F5F5F0', '#0E0E10', '#FACC15', '#2563EB'],
      typography: {
        zh: '紧致粗黑标题搭配等宽期号与坐标标签，形成强烈的刊物编辑节奏。',
        en: 'Tight ultra-bold display titles paired with monospace issue codes and Shibuya location stamps.',
      },
      motionAndEffects: {
        zh: '支持街拍区域筛选（Shibuya/Harajuku）、联名倒计时与快闪入场券一键领取。',
        en: 'District lookbook filter, collab showcase, and interactive pop-up priority pass claim.',
      },
      fullPrompt: {
        zh: '请设计一个「东京街头潮流杂志风」的时尚多页面网站：使用米白纸底配明黄 (#FACC15) 与钴蓝 (#2563EB) 双色框线，包含特辑封面、街拍筛选图鉴、联名企划与快闪 RSVP 4 个页面。',
        en: 'Create a Tokyo Streetwear Zine multi-page site using warm paper off-white, acid yellow (#FACC15), and cobalt (#2563EB) borders across Feature, Lookbook, Collabs, and Pop-Up pages.',
      },
    },
  },
  {
    id: 'nordic-furniture',
    name: { zh: '北欧原木极简家居', en: 'Nordvik Nordic Living' },
    styleName: { zh: '斯堪的纳维亚原木风', en: 'Scandinavian Hygge' },
    description: {
      zh: '温润白蜡木与烟熏橡木色调，结合材质色卡切换与购物袋交互的北欧家居品牌官网。',
      en: 'Warm Scandinavian ash & smoked oak aesthetics with wood swatch switching and furniture catalog.',
    },
    category: 'ecommerce',
    industry: 'architecture',
    tags: { zh: ['北欧家居', '原木色系', 'Hygge', '电商目录'], en: ['Nordic', 'Furniture', 'Hygge', 'Catalog'] },
    pages: [
      { id: 'living', label: { zh: '空间灵感', en: 'Living' } },
      { id: 'catalog', label: { zh: '单品目录', en: 'Catalog' } },
      { id: 'materials', label: { zh: '原木材质', en: 'Materials' } },
      { id: 'showroom', label: { zh: '展厅预约', en: 'Showroom' } },
    ],
    accentGradient: 'from-stone-300 via-amber-700 to-stone-700',
    accentColor: '#8D735B',
    recommendedTheme: 'light',
    component: markRaw(NordicFurnitureTemplate),
    prompt: {
      designPhilosophy: {
        zh: '采用低饱和暖亚麻与原木色块传递丹麦 Hygge 生活方式，克制圆角带来松弛空间感。',
        en: 'Low-saturation linen and natural timber swatches evoke Danish Hygge warmth with generous spacing.',
      },
      colorPalette: ['#F8F5F0', '#2D2926', '#E2D4C0', '#8D735B', '#1C1A17'],
      typography: {
        zh: '优雅简洁的几何无衬线字体搭配高比例留白，凸显家具工业设计感。',
        en: 'Clean humanist sans-serif typography balanced by airy margins and soft rounded containers.',
      },
      motionAndEffects: {
        zh: '支持白蜡木/烟熏橡木材质色卡切换、家具单品加购计数及线下展厅预约反馈。',
        en: 'Live timber finish switcher, bag counter, and flagship showroom booking state.',
      },
      fullPrompt: {
        zh: '请设计一个「北欧原木极简家居风」的家具电商多页面网站：米暖白 (#F8F5F0) 与原木色 (#E2D4C0 / #8D735B) 为主，包含空间灵感、单品目录加购、原木材质说明与展厅预约 4 个页面。',
        en: 'Build a Scandinavian Hygge furniture e-commerce site with #F8F5F0 warm linen and wood finish swatches across Living, Catalog, Materials, and Showroom pages.',
      },
    },
  },
  {
    id: 'retro-pixel-edu',
    name: { zh: '像素风互动编程学院', en: 'CodeQuest 8-Bit Academy' },
    styleName: { zh: '复古 8-Bit RPG 教育风', en: 'Retro Pixel RPG' },
    description: {
      zh: '将全栈编程课程包装为 8-Bit 游戏关卡、XP 经验条与技能树的趣味在线教育平台。',
      en: 'Gamified coding academy styled as an 8-bit RPG with quest cards, XP counter, and skill trees.',
    },
    category: 'creative',
    industry: 'education',
    tags: { zh: ['像素风', '游戏化教育', 'RPG技能树', '编程'], en: ['Pixel Art', 'EdTech', 'RPG', 'Gamified'] },
    pages: [
      { id: 'quests', label: { zh: '冒险地图', en: 'Quests' } },
      { id: 'skills', label: { zh: '技能树', en: 'Skill Tree' } },
      { id: 'leaderboard', label: { zh: '排行榜', en: 'Ranks' } },
      { id: 'mentors', label: { zh: '导师营地', en: 'Mentors' } },
    ],
    accentGradient: 'from-indigo-500 via-amber-400 to-emerald-400',
    accentColor: '#6366F1',
    recommendedTheme: 'dark',
    component: markRaw(RetroPixelEduTemplate),
    prompt: {
      designPhilosophy: {
        zh: '用 4px 粗框像素容器、明黄金币按钮和实时 XP 经验条将枯燥学习转化为游戏通关激励。',
        en: 'Transform technical learning into arcade progression with 4px pixel borders, gold XP badges, and quest cards.',
      },
      colorPalette: ['#121024', '#6366F1', '#FBBF24', '#10B981', '#FFF7E6'],
      typography: {
        zh: '标题与数值采用等宽像素风格，正文课程名称采用清晰黑体保障可读性。',
        en: 'Terminal monospace for RPG stats and levels paired with crisp sans-serif quest titles.',
      },
      motionAndEffects: {
        zh: '点击关卡即可累计 XP 经验值，支持技能树节点激活与排行榜查看。',
        en: 'Interactive quest completion incrementing live XP alongside selectable skill tree nodes.',
      },
      fullPrompt: {
        zh: '请设计一个「复古 8-Bit RPG 像素风」的编程教育网站：深紫夜空底色搭配 4px 靛蓝像素边框与明黄 XP 按钮，包含冒险地图、技能树、排行榜、导师营地 4 个页面。',
        en: 'Create an 8-Bit RPG coding academy multi-page site featuring 4px indigo pixel borders, gold XP counters, and Quests, Skill Tree, Leaderboard, and Mentors pages.',
      },
    },
  },
  {
    id: 'vinyl-hifi',
    name: { zh: '胶片唱片与 Hi-Fi 音响', en: 'Analogue Echo Vinyl & Hi-Fi' },
    styleName: { zh: '暖黑胶模拟音频风', en: 'Warm Analogue Hi-Fi' },
    description: {
      zh: '自带旋转黑胶唱片动画、胡桃木真空管功放展示与黑胶俱乐部订阅的音频品牌官网。',
      en: 'Spinning vinyl LP animation, walnut tube amp specs, and audiophile listening room showcase.',
    },
    category: 'ecommerce',
    industry: 'entertainment',
    tags: { zh: ['黑胶唱片', 'Hi-Fi', '旋转动画', '复古音响'], en: ['Vinyl', 'Hi-Fi', 'Turntable', 'Audiophile'] },
    pages: [
      { id: 'records', label: { zh: '精选黑胶', en: 'Records' } },
      { id: 'gear', label: { zh: '胆机设备', en: 'Hi-Fi Gear' } },
      { id: 'listening', label: { zh: '试听预约', en: 'Listening Room' } },
      { id: 'club', label: { zh: '月度黑胶会', en: 'Vinyl Club' } },
    ],
    accentGradient: 'from-amber-600 via-stone-700 to-zinc-900',
    accentColor: '#D97706',
    recommendedTheme: 'dark',
    component: markRaw(VinylHifiTemplate),
    prompt: {
      designPhilosophy: {
        zh: '以深咖啡木纹色与琥珀胆机光辉营造模拟录音室温度，中心黑胶唱片动态旋转增强沉浸感。',
        en: 'Warm walnut dark tones and glowing amber vacuum-tube hues center around a spinning 33⅓ RPM vinyl platter.',
      },
      colorPalette: ['#171311', '#D97706', '#F4EDE4', '#2B211B'],
      typography: {
        zh: '古典衬线体表现音乐历史底蕴，等宽字体标注转速与功放参数。',
        en: 'Classic editorial serif titles paired with technical monospace RPM and wattage specs.',
      },
      motionAndEffects: {
        zh: '黑胶唱片支持暂停/旋转控制，支持唱片及音响加购计数。',
        en: 'Play/pause spin toggle on the CSS-animated vinyl record plus live bag counter.',
      },
      fullPrompt: {
        zh: '请设计一个「暖黑胶模拟音频风」的唱片与 Hi-Fi 音响网站：胡桃深棕底配琥珀金按钮，主页右侧放置可控制旋转/暂停的黑胶唱片，包含唱片、胆机设备、试听室、黑胶会 4 个页面。',
        en: 'Design a Warm Analogue Hi-Fi vinyl & audio store with walnut tones, amber accents, a spinning toggleable LP record, and 4 pages: Records, Gear, Listening Room, and Club.',
      },
    },
  },
  {
    id: 'biotech-lab',
    name: { zh: '未来生物科技实验室', en: 'Helix Bio Genomics Lab' },
    styleName: { zh: '临床级洁净医疗科研风', en: 'Clinical Bio-Tech' },
    description: {
      zh: '冰川青白高信任感视觉，包含基因研发管线进度筛选、临床数据与医药合作申请页面。',
      en: 'Clean clinical teal-and-ice aesthetics featuring filterable drug pipelines and clinical trial metrics.',
    },
    category: 'landing',
    industry: 'wellness',
    tags: { zh: ['生物科技', '医疗科研', '研发管线', '洁净感'], en: ['BioTech', 'Genomics', 'Pipeline', 'Clinical'] },
    pages: [
      { id: 'research', label: { zh: '科研突破', en: 'Research' } },
      { id: 'pipeline', label: { zh: '研发管线', en: 'Pipeline' } },
      { id: 'trials', label: { zh: '临床数据', en: 'Clinical Data' } },
      { id: 'partner', label: { zh: '医药合作', en: 'Partnering' } },
    ],
    accentGradient: 'from-teal-400 via-cyan-500 to-emerald-500',
    accentColor: '#14B8A6',
    recommendedTheme: 'light',
    component: markRaw(BiotechLabTemplate),
    prompt: {
      designPhilosophy: {
        zh: '采用无菌感冰白与医用薄荷青建立严谨科研信任感，管线进度条以量化方式直观呈现临床阶段。',
        en: 'Sterile ice-white and clinical teal establish scientific authority with crisp Phase II/III progress bars.',
      },
      colorPalette: ['#F0F9FA', '#071518', '#14B8A6', '#10B981'],
      typography: {
        zh: '高对比无衬线体配合等宽代号（HLX-104），兼具现代科研期刊与数字化平台特征。',
        en: 'Precision sans-serif headings with monospace compound identifiers and trial ratios.',
      },
      motionAndEffects: {
        zh: '研发管线支持按临床阶段筛选，合作页面提供一键提交商务资料反馈。',
        en: 'Phase II/III pipeline filter tabs and stateful BD licensing request action.',
      },
      fullPrompt: {
        zh: '请设计一个「临床级洁净生物科技风」的基因医药公司网站：浅冰青 (#F0F9FA) 配医学青 (#14B8A6)，包含科研突破、可筛选的研发管线进度条、临床安全数据与合作申请 4 个页面。',
        en: 'Build a Clinical Bio-Tech multi-page site with #F0F9FA & #14B8A6 palette, Phase II/III pipeline filters, trial metrics, and partnering request.',
      },
    },
  },
  {
    id: 'solar-ev',
    name: { zh: '未来纯电超跑品牌馆', en: 'Volta Apex Electric Hypercar' },
    styleName: { zh: '碳纤维空气动力学风', en: 'Carbon Aero EV' },
    description: {
      zh: '斜切动感标签、1.89秒破百性能数据、车身漆面在线选配与赛道试驾预约系统。',
      en: 'Sharp carbon-fiber aero styling with 1.89s acceleration specs, live paint configurator, and track booking.',
    },
    category: 'landing',
    industry: 'automotive',
    tags: { zh: ['纯电超跑', '选配器', '空气动力', '工业风'], en: ['EV Hypercar', 'Configurator', 'Aero', 'Carbon'] },
    pages: [
      { id: 'apex', label: { zh: '车型鉴赏', en: 'Overview' } },
      { id: 'specs', label: { zh: '三电性能', en: 'Powertrain' } },
      { id: 'configurator', label: { zh: '选配定制', en: 'Configure' } },
      { id: 'drive', label: { zh: '试驾预约', en: 'Test Drive' } },
    ],
    accentGradient: 'from-orange-500 via-zinc-700 to-black',
    accentColor: '#F97316',
    recommendedTheme: 'dark',
    component: markRaw(SolarEvTemplate),
    prompt: {
      designPhilosophy: {
        zh: '借鉴超跑碳纤维与空气动力学导流翼片，使用斜切按钮（skew-x）与熔岩橙卡钳高亮色营造极速感。',
        en: 'Carbon-slate surfaces paired with skewed aero navigation tabs and lava-orange caliper highlights.',
      },
      colorPalette: ['#0C0D10', '#F97316', '#94A3B8', '#F1F2F4'],
      typography: {
        zh: '斜体超粗大写字母标题搭配等宽性能数字（1.89s / 920km）。',
        en: 'Italic heavyweight display titles paired with monospace performance telemetry.',
      },
      motionAndEffects: {
        zh: '选配页支持熔岩橙/液态银/碳晶黑车身漆面实时切换，预约页支持一键锁定赛道试驾。',
        en: 'Live paint swatch configurator updating chassis frame color and stateful track drive booking.',
      },
      fullPrompt: {
        zh: '请设计一个「碳纤维空气动力学纯电超跑」网站：深碳黑 (#0C0D10) 配熔岩橙 (#F97316) 与斜切导航栏，包含车型鉴赏、三电参数、漆面选配定制与赛道试驾 4 个页面。',
        en: 'Create a Carbon Aero EV hypercar multi-page site with #0C0D10 dark chassis, #F97316 accents, skewed tabs, live paint configurator, and track drive booking.',
      },
    },
  },
  {
    id: 'alpine-travel',
    name: { zh: '阿尔卑斯精品探险旅行', en: 'Alpinist Mountain Expeditions' },
    styleName: { zh: '户外杂志等高线风', en: 'Topo Outdoor Editorial' },
    description: {
      zh: '松林绿与岩石暖灰搭配海拔标高路线筛选、山居木屋展示与可勾选装备清单。',
      en: 'Forest pine & stone tones with elevation route filtering, alpine lodges, and interactive packing checklist.',
    },
    category: 'editorial',
    industry: 'travel',
    tags: { zh: ['户外探险', '阿尔卑斯', '装备清单', '旅行'], en: ['Alpine', 'Expeditions', 'Packing List', 'Travel'] },
    pages: [
      { id: 'routes', label: { zh: '探索路线', en: 'Routes' } },
      { id: 'lodges', label: { zh: '山居营地', en: 'Lodges' } },
      { id: 'gear', label: { zh: '装备清单', en: 'Gear List' } },
      { id: 'book', label: { zh: '行程定制', en: 'Custom Trip' } },
    ],
    accentGradient: 'from-emerald-800 via-teal-700 to-stone-500',
    accentColor: '#2D6A4F',
    recommendedTheme: 'light',
    component: markRaw(AlpineTravelTemplate),
    prompt: {
      designPhilosophy: {
        zh: '用冷杉森林绿和岩石灰展现高山徒步的纯净秩序，结合实用装备勾选清单提升交互趣味。',
        en: 'Evergreen pine and warm limestone hues balance editorial trail storytelling with a functional gear checklist.',
      },
      colorPalette: ['#F4F3EE', '#2D6A4F', '#101916', '#40916C'],
      typography: {
        zh: '杂志感衬线大标题与等宽海拔标高数字（2,665m / 3,883m）形成户外刊物气质。',
        en: 'Editorial serif headlines paired with monospace elevation stamps.',
      },
      motionAndEffects: {
        zh: '支持徒步难度筛选、装备清单逐项打钩及向导定制提交状态。',
        en: 'Trail difficulty filter, interactive gear checklist toggles, and guide booking feedback.',
      },
      fullPrompt: {
        zh: '请设计一个「户外杂志风」的阿尔卑斯徒步旅行网站：岩灰白底配冷杉绿 (#2D6A4F)，包含探索路线筛选、山居木屋、可交互勾选的装备清单与行程定制 4 个页面。',
        en: 'Build a Topo Outdoor Editorial alpine expedition site with #F4F3EE & #2D6A4F palette, route filter, lodge cards, checkable gear list, and booking page.',
      },
    },
  },
  {
    id: 'web3-defi',
    name: { zh: '去中心化流动性协议看板', en: 'Orbit Liquid DeFi Protocol' },
    styleName: { zh: '宇宙深空液态金属风', en: 'Liquid Metal DeFi' },
    description: {
      zh: '深邃宇宙紫黑面板配 TVL 遥测卡片、质押收益滑块估算器、DAO 治理投票与安全审计报告。',
      en: 'Cosmic purple dark UI featuring TVL telemetry, staking APY slider, DAO proposal voting, and audit badges.',
    },
    category: 'dashboard',
    industry: 'finance',
    tags: { zh: ['DeFi看板', 'Web3', '质押计算', 'DAO投票'], en: ['DeFi', 'Web3', 'Staking', 'DAO'] },
    pages: [
      { id: 'pools', label: { zh: '流动性池', en: 'Pools' } },
      { id: 'stake', label: { zh: '质押收益', en: 'Stake' } },
      { id: 'governance', label: { zh: '链上治理', en: 'Governance' } },
      { id: 'audits', label: { zh: '安全审计', en: 'Audits' } },
    ],
    accentGradient: 'from-purple-600 via-indigo-600 to-sky-500',
    accentColor: '#A855F7',
    recommendedTheme: 'dark',
    component: markRaw(Web3DefiTemplate),
    prompt: {
      designPhilosophy: {
        zh: '以深空黑紫为基调，通过半透明渐变 TVL 面板与高对比翡翠绿 APY 数值凸显链上协议数据透明感。',
        en: 'Deep cosmic violet-black surfaces contrasted with emerald APY yields and transparent protocol telemetry.',
      },
      colorPalette: ['#080612', '#A855F7', '#34D399', '#38BDF8'],
      typography: {
        zh: '全局等宽数字字体确保资金池、TVL 与年化收益率纵向精准对齐。',
        en: 'End-to-end monospace numerals for exact pool TVL, APR, and quorum alignment.',
      },
      motionAndEffects: {
        zh: '支持流动性池浏览、滑块实时计算质押年收益及一键投赞成票状态反馈。',
        en: 'Interactive staking yield range slider and stateful DAO governance vote button.',
      },
      fullPrompt: {
        zh: '请设计一个「宇宙深空液态金属风」的 DeFi 协议看板（4 个页面）：深紫黑 (#080612) 配紫蓝渐变框，包含流动性池、滑块收益计算器、DAO 提案投票与审计报告页。',
        en: 'Design a Liquid Metal DeFi dashboard with 4 pages (Pools, Stake slider calculator, Governance vote, Audits) in #080612 and #A855F7.',
      },
    },
  },
  {
    id: 'clay-3d-agency',
    name: { zh: '软萌 3D 黏土创意工坊', en: 'Bubble Pop 3D Clay Studio' },
    styleName: { zh: '糖果 3D 膨胀黏土风', en: 'Claymorphism 3D Pop' },
    description: {
      zh: '马卡龙粉紫色调与圆润大圆角立体阴影，呈现充满亲和力的 3D 创意代理与潮玩工作室官网。',
      en: 'Plump candy claymorphism cards with soft pastel shadows, interactive candy counter, and award shelf.',
    },
    category: 'portfolio',
    industry: 'design',
    tags: { zh: ['黏土拟物', '3D设计', '马卡龙色', '创意代理'], en: ['Claymorphism', '3D Studio', 'Pastel', 'Agency'] },
    pages: [
      { id: 'cases', label: { zh: '创意案例', en: 'Work' } },
      { id: 'services', label: { zh: '服务能力', en: 'Services' } },
      { id: 'awards', label: { zh: '奖项荣誉', en: 'Awards' } },
      { id: 'hello', label: { zh: '发起合作', en: 'Say Hi' } },
    ],
    accentGradient: 'from-pink-400 via-rose-400 to-amber-300',
    accentColor: '#EC4899',
    recommendedTheme: 'light',
    component: markRaw(Clay3dAgencyTemplate),
    prompt: {
      designPhilosophy: {
        zh: '采用超大圆角（rounded-[2rem]）与柔和弥散投影模拟 3D 软黏土质感，消除科技冷漠感。',
        en: 'Generous rounded-[2rem] clay cards with diffused pastel drop shadows create a joyful, tactile 3D mood.',
      },
      colorPalette: ['#FFF0F6', '#EC4899', '#38BDF8', '#FBBF24', '#1F1A2E'],
      typography: {
        zh: '圆润饱满的无衬线特粗标题搭配明快短句，凸显潮玩与消费品牌活力。',
        en: 'Friendly heavyweight sans-serif headlines paired with energetic short taglines.',
      },
      motionAndEffects: {
        zh: '顶部糖果点击计数器、案例渐变立体卡片及合作意向一键发送反馈。',
        en: 'Interactive candy counter badge, gradient 3D preview tiles, and stateful contact CTA.',
      },
      fullPrompt: {
        zh: '请设计一个「糖果 3D 黏土风 (Claymorphism)」创意设计工作室网站：浅樱花粉底 (#FFF0F6) 配大圆角立体卡片，包含创意案例、服务能力、奖项墙与发起合作 4 个页面。',
        en: 'Create a Claymorphism 3D creative agency multi-page site with #FFF0F6 pastel canvas, rounded-[2rem] elevated cards, and Work, Services, Awards, Say Hi pages.',
      },
    },
  },
  {
    id: 'dev-docs-minimal',
    name: { zh: '极速现代开发者文档站', en: 'HyperDocs Developer Reader' },
    styleName: { zh: '极简技术文档阅读风', en: 'Clean Docs Reader' },
    description: {
      zh: '双栏侧边目录架构，内置 pnpm/npm/bun 命令行选项卡切换、API 参考与发布日志页面。',
      en: 'Sidebar-guided developer documentation with package-manager tabs, API reference, and helpfulness voting.',
    },
    category: 'saas',
    industry: 'developer',
    tags: { zh: ['技术文档', 'API参考', '命令行', '高可读性'], en: ['Docs', 'API Ref', 'CLI Tabs', 'DevTools'] },
    pages: [
      { id: 'quickstart', label: { zh: '快速入门', en: 'Quickstart' } },
      { id: 'reference', label: { zh: 'API 参考', en: 'API Ref' } },
      { id: 'plugins', label: { zh: '插件生态', en: 'Plugins' } },
      { id: 'releases', label: { zh: '版本日志', en: 'Releases' } },
    ],
    accentGradient: 'from-sky-500 via-blue-500 to-indigo-500',
    accentColor: '#0EA5E9',
    recommendedTheme: 'light',
    component: markRaw(DevDocsMinimalTemplate),
    prompt: {
      designPhilosophy: {
        zh: '以极致阅读效率为核心：左侧常驻目录导航，右侧清晰分隔标题、提示框与深色代码块。',
        en: 'Designed for zero-friction developer reading: persistent left sidebar, clear callout boxes, and crisp code blocks.',
      },
      colorPalette: ['#FFFFFF', '#0F1117', '#0EA5E9', '#38BDF8'],
      typography: {
        zh: '高对比无衬线正文配合等宽代码语法块，确保长篇文档阅读不疲劳。',
        en: 'Readable neutral sans-serif prose paired with high-contrast monospace CLI & API blocks.',
      },
      motionAndEffects: {
        zh: '支持 pnpm/npm/bun 安装命令切换及文档有用性点赞/踩状态反馈。',
        en: 'Interactive pnpm/npm/bun tab switcher and stateful Yes/No helpfulness feedback.',
      },
      fullPrompt: {
        zh: '请设计一个「极简高可读性开发者文档站」：包含左侧导航栏和快速入门、API 参考、插件生态、版本日志 4 个子页面，并内置包管理器切换代码块与有用性反馈按钮。',
        en: 'Build a Clean Docs Reader developer site with a sidebar and 4 pages (Quickstart, API Ref, Plugins, Releases), featuring package-manager code tabs and feedback voting.',
      },
    },
  },
  {
    id: 'matcha-tea',
    name: { zh: '京都宇治抹茶茶室', en: 'Uji Kyoto Matcha Teahouse' },
    styleName: { zh: '和风枯山水禅意风', en: 'Wabi-Sabi Zen' },
    description: {
      zh: '抹茶苔绿与和纸米白营造静谧和风美学，包含茶品目录、茶道器具与和室茶席预约页。',
      en: 'Serene Uji matcha green & washi paper tones with tea catalog, handcrafted teaware, and tatami booking.',
    },
    category: 'ecommerce',
    industry: 'food',
    tags: { zh: ['京都抹茶', '和风禅意', '茶道器具', '预约'], en: ['Matcha', 'Zen', 'Teaware', 'Wabi-Sabi'] },
    pages: [
      { id: 'teahouse', label: { zh: '茶室主页', en: 'Teahouse' } },
      { id: 'teas', label: { zh: '宇治茶品', en: 'Matcha' } },
      { id: 'utensils', label: { zh: '茶道器具', en: 'Teaware' } },
      { id: 'reserve', label: { zh: '茶席预约', en: 'Reserve' } },
    ],
    accentGradient: 'from-emerald-700 via-lime-700 to-stone-500',
    accentColor: '#4A6B4E',
    recommendedTheme: 'light',
    component: markRaw(MatchaTeaTemplate),
    prompt: {
      designPhilosophy: {
        zh: '源自京都侘寂美学：低对比度的和纸米白与深抹茶绿搭配衬线字体，让页面如茶汤般沉静。',
        en: 'Rooted in Japanese wabi-sabi calm: warm washi off-white, deep Uji matcha green, and serene serif balance.',
      },
      colorPalette: ['#F6F5EE', '#4A6B4E', '#151B16', '#659B5E'],
      typography: {
        zh: '优雅古典衬线体展现东方茶道仪轨，少量数字标注年份与克重。',
        en: 'Graceful serif titles paired with restrained spacing and crisp numeric weights.',
      },
      motionAndEffects: {
        zh: '支持茶品加购计数及和室茶席一键预约状态切换。',
        en: 'Interactive tea bag counter and stateful tatami ceremony booking confirmation.',
      },
      fullPrompt: {
        zh: '请设计一个「和风侘寂禅意风」的京都抹茶茶室电商网站：和纸米白 (#F6F5EE) 配宇治抹茶绿 (#4A6B4E)，包含茶室主页、宇治茶品加购、茶道器具与茶席预约 4 个页面。',
        en: 'Create a Wabi-Sabi Zen Kyoto Matcha Teahouse site using #F6F5EE and #4A6B4E across Teahouse, Matcha, Teaware, and Reserve pages.',
      },
    },
  },
  {
    id: 'podcast-wave',
    name: { zh: '声波播客与独立电台', en: 'Freq.FM Indie Podcast' },
    styleName: { zh: '声纹律动暗紫风', en: 'Sonic Waveform' },
    description: {
      zh: '顶部常驻迷你音频播放器，支持切换不同单集、查看主播阵容、专题企划与听众赞助。',
      en: 'Persistent audio episode bar with clickable show list, host profiles, series archive, and listener support.',
    },
    category: 'creative',
    industry: 'entertainment',
    tags: { zh: ['播客电台', '音频播放', '暗紫渐变', '内容创作'], en: ['Podcast', 'Audio Bar', 'Purple Dark', 'Media'] },
    pages: [
      { id: 'episodes', label: { zh: '热门单集', en: 'Episodes' } },
      { id: 'hosts', label: { zh: '主播阵容', en: 'Hosts' } },
      { id: 'series', label: { zh: '专题企划', en: 'Series' } },
      { id: 'support', label: { zh: '赞助订阅', en: 'Support' } },
    ],
    accentGradient: 'from-purple-600 via-fuchsia-500 to-indigo-700',
    accentColor: '#9333EA',
    recommendedTheme: 'dark',
    component: markRaw(PodcastWaveTemplate),
    prompt: {
      designPhilosophy: {
        zh: '围绕“随时收听”体验构建：顶部常驻播放条确保用户在切换主播与专题页时依然保持节目播放感知。',
        en: 'Built around continuous listening: a persistent top player bar anchors Episodes, Hosts, Series, and Support tabs.',
      },
      colorPalette: ['#110B1F', '#9333EA', '#EC4899', '#F5F2FF'],
      typography: {
        zh: '期号（EP.104）与时长使用等宽字体，节目标题使用粗体无衬线体提高辨识度。',
        en: 'Monospace episode codes and durations paired with bold sans-serif show titles.',
      },
      motionAndEffects: {
        zh: '点击任意单集立即同步至顶部播放器并切换 ON AIR / PAUSED 状态。',
        en: 'Clicking any episode loads it into the persistent top player with live Play/Pause state.',
      },
      fullPrompt: {
        zh: '请设计一个「声纹律动暗紫风」的独立播客网站：深紫底 (#110B1F) 配常驻顶部播放器条，包含热门单集、主播阵容、专题企划与赞助订阅 4 个可切换页面。',
        en: 'Design a Sonic Waveform indie podcast multi-page site in #110B1F with a persistent top audio bar and Episodes, Hosts, Series, and Support pages.',
      },
    },
  },
  {
    id: 'esports-arena',
    name: { zh: '职业电竞赛事与战队主页', en: 'Apex Valkyrie Esports' },
    styleName: { zh: '战术竞技荧光黄黑风', en: 'Esports Tactical' },
    description: {
      zh: '暗黑装甲感搭配高能荧光柠檬黄，包含赛事中心、选手 K/D 面板、赛程积分与粉丝充能应援。',
      en: 'Tactical black & acid-lime esports hub featuring player K/D rosters, match schedule, and fan energy meter.',
    },
    category: 'landing',
    industry: 'gaming',
    tags: { zh: ['电子竞技', '战队主页', '荧光黄黑', '互动应援'], en: ['Esports', 'Gaming', 'Acid Lime', 'Roster'] },
    pages: [
      { id: 'arena', label: { zh: '赛事中心', en: 'Arena' } },
      { id: 'roster', label: { zh: '战队选手', en: 'Roster' } },
      { id: 'schedule', label: { zh: '赛程积分', en: 'Schedule' } },
      { id: 'fanclub', label: { zh: '粉丝应援', en: 'Fan Club' } },
    ],
    accentGradient: 'from-lime-400 via-emerald-500 to-zinc-900',
    accentColor: '#A3E635',
    recommendedTheme: 'dark',
    component: markRaw(EsportsArenaTemplate),
    prompt: {
      designPhilosophy: {
        zh: '利用纯黑背景与荧光绿黄 (#A3E635) 强对比塑造竞技紧张感，斜体大标题突出速度与对抗性。',
        en: 'High-voltage contrast between matte carbon black and acid lime (#A3E635) with italic uppercase display type.',
      },
      colorPalette: ['#09090B', '#A3E635', '#F4F4F5', '#27272A'],
      typography: {
        zh: '全大写斜体粗字用于赛事口号，等宽数字精准展示选手 K/D 比与比赛时间。',
        en: 'Italic uppercase headings for hype headlines; monospace K/D ratios and match scores.',
      },
      motionAndEffects: {
        zh: '支持粉丝点击充能应援累加能量值，以及选手与赛程视图无缝切换。',
        en: 'Interactive fan energy boost button plus instant Roster and Match Schedule views.',
      },
      fullPrompt: {
        zh: '请设计一个「战术竞技荧光黄黑风」的职业电竞战队网站：黑底 (#09090B) 配荧光柠檬绿 (#A3E635)，包含赛事中心、选手 K/D 图鉴、赛程表与粉丝充能应援 4 个页面。',
        en: 'Build a Tactical Esports multi-page site in #09090B and #A3E635 with Arena, Player Roster, Match Schedule, and Fan Energy pages.',
      },
    },
  },
  {
    id: 'saas-crm-clean',
    name: { zh: '清爽企业协作 CRM 看板', en: 'FlowSync Enterprise CRM' },
    styleName: { zh: '线性极简 SaaS 白风', en: 'Linear Crisp SaaS' },
    description: {
      zh: '极简高效的企业级 B2B CRM 界面，支持按商机阶段筛选、客户名录、业绩报表与自动化规则开关。',
      en: 'Ultra-clean B2B CRM workspace with deal stage filters, contacts list, KPI reports, and automation toggles.',
    },
    category: 'dashboard',
    industry: 'developer',
    tags: { zh: ['CRM系统', '线性极简', 'B2B看板', '自动化'], en: ['CRM', 'Linear UI', 'B2B SaaS', 'Pipeline'] },
    pages: [
      { id: 'pipeline', label: { zh: '销售管道', en: 'Pipeline' } },
      { id: 'contacts', label: { zh: '客户列表', en: 'Contacts' } },
      { id: 'reports', label: { zh: '业绩报表', en: 'Reports' } },
      { id: 'automations', label: { zh: '自动化', en: 'Automations' } },
    ],
    accentGradient: 'from-blue-600 via-indigo-500 to-slate-700',
    accentColor: '#2563EB',
    recommendedTheme: 'light',
    component: markRaw(SaasCrmCleanTemplate),
    prompt: {
      designPhilosophy: {
        zh: '受 Linear 与 Stripe 启发的极简 SaaS 效率哲学：1px 极细中性灰边框、克制蓝点缀与高信噪比数据排列。',
        en: 'Linear-inspired productivity minimalism: 1px hairline borders, calm neutral surfaces, and surgical cobalt accents.',
      },
      colorPalette: ['#FAFAFB', '#0F1012', '#2563EB', '#10B981'],
      typography: {
        zh: '紧致清晰的 UI 无衬线字体搭配等宽商机金额，确保跨列扫码效率。',
        en: 'Crisp UI sans-serif paired with monospace deal amounts for rapid scanning.',
      },
      motionAndEffects: {
        zh: '商机管道支持按阶段过滤，自动化页面支持实时开启或关闭工作流规则。',
        en: 'Stage-filterable deal cards and interactive ON/OFF workflow automation toggles.',
      },
      fullPrompt: {
        zh: '请设计一个「线性极简 SaaS 风格」的 B2B CRM 看板（4 个页面）：浅灰白底配 1px 细边框与品牌蓝 (#2563EB)，包含销售管道筛选、客户列表、业绩报表与自动化规则开关页。',
        en: 'Create a Linear-style Crisp SaaS CRM dashboard with 4 pages: stage-filtered Pipeline, Contacts, Reports, and toggleable Automations.',
      },
    },
  },
  {
    id: 'film-director',
    name: { zh: '电影导演个人作品集', en: 'Noir Cinema Director Reel' },
    styleName: { zh: '宽银幕暗房胶片风', en: 'Widescreen Cinema Noir' },
    description: {
      zh: '2.39:1 变形宽银幕比例画幅搭配 35mm 胶片参数、剧照画廊、影展荣誉与私密样片申请。',
      en: '2.39:1 widescreen aspect frame with 35mm film specs, stills gallery, festival laurels, and screener request.',
    },
    category: 'portfolio',
    industry: 'design',
    tags: { zh: ['电影导演', '宽银幕', '胶片感', '作品集'], en: ['Director', 'Cinema', '35mm Film', 'Portfolio'] },
    pages: [
      { id: 'films', label: { zh: '导演作品', en: 'Films' } },
      { id: 'stills', label: { zh: '剧照画廊', en: 'Stills' } },
      { id: 'festivals', label: { zh: '影展荣誉', en: 'Festivals' } },
      { id: 'contact', label: { zh: '制片联络', en: 'Contact' } },
    ],
    accentGradient: 'from-red-600 via-zinc-800 to-black',
    accentColor: '#DC2626',
    recommendedTheme: 'dark',
    component: markRaw(FilmDirectorTemplate),
    prompt: {
      designPhilosophy: {
        zh: '模拟电影放映厅沉浸体验：采用 21:9 超宽银幕容器与深黑底色，仅以胶片红标点亮片名与摄影参数。',
        en: 'Simulate an intimate cinema screening room with a 21:9 frame, deep obsidian backdrop, and crimson film markers.',
      },
      colorPalette: ['#09090B', '#DC2626', '#F3F1EC', '#27272A'],
      typography: {
        zh: '片名采用古典衬线体营造文艺电影质感，画幅与胶片规格采用等宽大写字母。',
        en: 'Art-house serif film titles contrasted with uppercase monospace 35mm camera metadata.',
      },
      motionAndEffects: {
        zh: '支持不同电影项目切换实时更新宽银幕片花信息，制片页可一键申请试映链接。',
        en: 'Interactive film reel switcher updating the 21:9 screening box plus one-click screener request.',
      },
      fullPrompt: {
        zh: '请设计一个「宽银幕暗房胶片风」的电影导演作品集网站：深黑底配 21:9 电影画幅框与猩红 (#DC2626) 标记，包含导演作品切换、剧照画廊、影展荣誉与试映申请 4 个页面。',
        en: 'Design a Widescreen Cinema Noir film director portfolio with a 21:9 frame, #DC2626 crimson markers, and Films, Stills, Festivals, Contact pages.',
      },
    },
  },
  {
    id: 'kid-science-edu',
    name: { zh: '趣味儿童科学探索馆', en: 'WonderLab Kids Science' },
    styleName: { zh: '明快积木童趣风', en: 'Playful Color Blocks' },
    description: {
      zh: '明黄与天蓝积木式大圆角界面，内置可触发喷发动画的小苏打火山互动实验与科学勋章系统。',
      en: 'Cheerful primary color blocks with an interactive baking-soda volcano experiment and star reward tracker.',
    },
    category: 'landing',
    industry: 'education',
    tags: { zh: ['儿童教育', '科普实验', '积木风', '趣味互动'], en: ['Kids EdTech', 'Science', 'Playful', 'Interactive'] },
    pages: [
      { id: 'labs', label: { zh: '探索乐园', en: 'Labs' } },
      { id: 'experiments', label: { zh: '动手实验', en: 'Experiments' } },
      { id: 'badges', label: { zh: '科学勋章', en: 'Badges' } },
      { id: 'parents', label: { zh: '家长指南', en: 'For Parents' } },
    ],
    accentGradient: 'from-amber-400 via-sky-400 to-pink-400',
    accentColor: '#38BDF8',
    recommendedTheme: 'light',
    component: markRaw(KidScienceEduTemplate),
    prompt: {
      designPhilosophy: {
        zh: '以高亲和力的明黄、天蓝与大圆角卡片鼓励儿童探索点击，融入星星积分正向激励。',
        en: 'Warm sunshine yellow, sky blue, and chunky rounded-3xl blocks invite playful discovery and star rewards.',
      },
      colorPalette: ['#FFFDF2', '#38BDF8', '#FBBF24', '#F472B6', '#171C2D'],
      typography: {
        zh: '大字号特粗体搭配 Emoji 视觉引导，确保低龄儿童与家长均能轻松阅读。',
        en: 'Large bold friendly typography paired with expressive science emoji anchors.',
      },
      motionAndEffects: {
        zh: '实验页面点击按钮可触发火山喷发状态变化并即时增加星星奖励。',
        en: 'Interactive volcano eruption toggle button that awards +5 stars to the header badge.',
      },
      fullPrompt: {
        zh: '请设计一个「明快积木童趣风」的儿童科学教育网站：奶黄底 (#FFFDF2) 配天蓝 (#38BDF8) 与明黄 (#FBBF24) 大圆角卡片，包含探索乐园、动手实验互动、科学勋章与家长指南 4 个页面。',
        en: 'Build a Playful Color Blocks kids science site with #FFFDF2, #38BDF8, #FBBF24, interactive volcano experiment, badges, and parent guide.',
      },
    },
  },
  {
    id: 'smart-home-iot',
    name: { zh: '全屋智能中控面板', en: 'Aura Home Smart IoT OS' },
    styleName: { zh: '温和家居中控风', en: 'Ambient Smart Home' },
    description: {
      zh: '集客厅温控加减、全屋灯光开关、光伏能耗统计、自动化场景与安防布防于一体的 IoT 面板。',
      en: 'Tactile smart-home hub featuring thermostat stepper, lighting control, solar metrics, scenes, and security arming.',
    },
    category: 'dashboard',
    industry: 'ai-tech',
    tags: { zh: ['智能家居', 'IoT面板', '温控交互', '安防'], en: ['Smart Home', 'IoT', 'Climate', 'Dashboard'] },
    pages: [
      { id: 'rooms', label: { zh: '房间中控', en: 'Rooms' } },
      { id: 'energy', label: { zh: '能耗统计', en: 'Energy' } },
      { id: 'scenes', label: { zh: '自动化场景', en: 'Scenes' } },
      { id: 'security', label: { zh: '全屋安防', en: 'Security' } },
    ],
    accentGradient: 'from-amber-400 via-orange-400 to-slate-600',
    accentColor: '#F59E0B',
    recommendedTheme: 'light',
    component: markRaw(SmartHomeIotTemplate),
    prompt: {
      designPhilosophy: {
        zh: '用温和柔和的浅石板灰与暖琥珀灯光色模拟真实物理家居开关触感，避免冰冷工业感。',
        en: 'Soft pebble surfaces paired with warm amber active states evoke calm physical home switches.',
      },
      colorPalette: ['#EEF1F5', '#12151B', '#F59E0B', '#10B981'],
      typography: {
        zh: '超大号温度读数与清晰的设备状态标签，方便触屏与桌面端快速操控。',
        en: 'Oversized temperature numerals and clear status pills optimized for touch and desktop.',
      },
      motionAndEffects: {
        zh: '支持温度 +/- 调节、灯光开关、场景点选及离家安防布防/撤防切换。',
        en: 'Interactive thermostat +/- controls, light switch, scene selector, and security arming toggle.',
      },
      fullPrompt: {
        zh: '请设计一个「温和家居中控风」的全屋智能 IoT 控制面板（4 个页面）：柔和浅灰 (#EEF1F5) 与暖琥珀 (#F59E0B)，包含温控与灯光中控、光伏能耗、场景切换与安防布防页。',
        en: 'Design an Ambient Smart Home IoT OS dashboard with 4 pages (Rooms thermostat/lights, Energy, Scenes, Security) using #EEF1F5 and #F59E0B.',
      },
    },
  },
  {
    id: 'boutique-hotel',
    name: { zh: '地中海悬崖精品度假村', en: 'Villa Solis Cliffside Resort' },
    styleName: { zh: '地中海日光蔚蓝风', en: 'Mediterranean Sunlit' },
    description: {
      zh: '爱琴海蔚蓝渐变与暖砂石色交织，提供入住晚数调节预订、海景套房展示、悬崖餐厅与出海体验。',
      en: 'Aegean blue & warm limestone aesthetic with night-stepper booking, cliffside suites, dining, and sailing.',
    },
    category: 'ecommerce',
    industry: 'travel',
    tags: { zh: ['精品酒店', '地中海风', '度假预订', '衬线体'], en: ['Resort', 'Mediterranean', 'Booking', 'Suites'] },
    pages: [
      { id: 'resort', label: { zh: '度假村', en: 'Resort' } },
      { id: 'suites', label: { zh: '海景套房', en: 'Suites' } },
      { id: 'dining', label: { zh: '悬崖餐厅', en: 'Dining' } },
      { id: 'experiences', label: { zh: '出海体验', en: 'Voyages' } },
    ],
    accentGradient: 'from-sky-400 via-cyan-500 to-amber-300',
    accentColor: '#0284C7',
    recommendedTheme: 'light',
    component: markRaw(BoutiqueHotelTemplate),
    prompt: {
      designPhilosophy: {
        zh: '结合地中海石灰岩暖白 (#FBF8F3) 与爱琴海蔚蓝 (#0284C7)，用日光渐变传递假日松弛感。',
        en: 'Sun-bleached limestone (#FBF8F3) meets vibrant Aegean azure (#0284C7) for serene Mediterranean escape.',
      },
      colorPalette: ['#FBF8F3', '#0284C7', '#101824', '#FBBF24'],
      typography: {
        zh: '浪漫优雅的衬线体展现度假村格调，坐标与房型面积使用等宽字体点缀。',
        en: 'Romantic editorial serif headlines balanced by clean monospace coordinates and room sizes.',
      },
      motionAndEffects: {
        zh: '支持入住晚数实时加减与一键预订确认状态，轻松浏览套房与出海活动。',
        en: 'Interactive stay-length stepper with instant reservation confirmation across 4 resort pages.',
      },
      fullPrompt: {
        zh: '请设计一个「地中海日光蔚蓝风」的精品度假村网站：暖白 (#FBF8F3) 配爱琴海蓝 (#0284C7)，包含带入住晚数加减预订的首页、套房列表、餐厅与出海体验 4 个页面。',
        en: 'Create a Mediterranean Sunlit boutique resort site with #FBF8F3 and #0284C7 across Resort (with night-count booking), Suites, Dining, and Voyages.',
      },
    },
  },
  {
    id: 'craft-coffee-roast',
    name: { zh: '第三波精品咖啡烘焙厂', en: 'Mono Specialty Coffee Roasters' },
    styleName: { zh: '工业溯源牛皮纸风', en: 'Specialty Coffee Lab' },
    description: {
      zh: '极简牛皮纸卡基调与实验室等宽字体，呈现单品咖啡豆溯源、烘焙曲线、冲煮参数与双周订阅。',
      en: 'Kraft-paper minimalism and lab monospace specs showcasing single-origin lots, roast curves, and brew guides.',
    },
    category: 'editorial',
    industry: 'food',
    tags: { zh: ['精品咖啡', '烘焙溯源', '冲煮指南', '极简风'], en: ['Coffee', 'Roastery', 'Brew Guide', 'Minimal'] },
    pages: [
      { id: 'origins', label: { zh: '产区豆单', en: 'Origins' } },
      { id: 'roast', label: { zh: '烘焙曲线', en: 'Roast Curve' } },
      { id: 'brew', label: { zh: '冲煮指南', en: 'Brew Guide' } },
      { id: 'subscribe', label: { zh: '新鲜订阅', en: 'Subscribe' } },
    ],
    accentGradient: 'from-stone-400 via-amber-800 to-stone-900',
    accentColor: '#78716C',
    recommendedTheme: 'light',
    component: markRaw(CraftCoffeeRoastTemplate),
    prompt: {
      designPhilosophy: {
        zh: '灵感来自精品咖啡袋的极简溯源标签：用牛皮纸暖灰 (#EAE4D7)、1px 实体线框与等宽批次号彰显专业烘焙态度。',
        en: 'Inspired by specialty coffee bag labels: kraft-paper canvas (#EAE4D7), crisp 1px rules, and lab-grade lot numbers.',
      },
      colorPalette: ['#EAE4D7', '#1F1E1C', '#F7F3EA', '#141413'],
      typography: {
        zh: '全等宽实验室排版风格搭配清晰的产区风味无衬线主标题。',
        en: 'Monospace lab telemetry paired with bold sans-serif origin titles.',
      },
      motionAndEffects: {
        zh: '冲煮指南支持 V60 / ESPRESSO 参数切换，订阅页支持一键开启双周直邮状态。',
        en: 'Interactive V60/Espresso recipe toggle and stateful bi-weekly roast subscription button.',
      },
      fullPrompt: {
        zh: '请设计一个「工业溯源牛皮纸风」的精品咖啡烘焙品牌网站：牛皮纸底 (#EAE4D7) 配墨黑线框与等宽字体，包含产区豆单、烘焙曲线、V60/意式冲煮参数切换与订阅 4 个页面。',
        en: 'Build a Specialty Coffee Lab multi-page site with kraft canvas (#EAE4D7), 1px rules, monospace lot specs, V60/Espresso recipe toggle, and subscription page.',
      },
    },
  },
  {
    id: 'resume-engineer',
    name: { zh: '极客全栈工程师求职名片', en: 'Developer IDE Resume Card' },
    styleName: { zh: 'IDE 代码语法简历风', en: 'IDE Code Syntax CV' },
    description: {
      zh: '以代码编辑器窗口呈现全栈工程师自我介绍、工作履历、开源项目与在线面试邀约预约。',
      en: 'IDE-inspired developer self-introduction featuring TypeScript profile snippet, career timeline, projects, and interview booking.',
    },
    category: 'portfolio',
    industry: 'career',
    tags: { zh: ['求职简历', '工程师', 'IDE风格', '面试邀约'], en: ['Resume', 'Engineer', 'IDE Style', 'Career'] },
    pages: [
      { id: 'about', label: { zh: '个人档案', en: 'Profile' } },
      { id: 'experience', label: { zh: '工作履历', en: 'Experience' } },
      { id: 'projects', label: { zh: '代表项目', en: 'Projects' } },
      { id: 'hire', label: { zh: '面试邀约', en: 'Interview' } },
    ],
    accentGradient: 'from-emerald-500 via-sky-500 to-slate-800',
    accentColor: '#10B981',
    recommendedTheme: 'dark',
    component: markRaw(ResumeEngineerTemplate),
    prompt: {
      designPhilosophy: {
        zh: '将求职者个人简历融入开发者最熟悉的深色 IDE 标签页中，用 `export const candidate` 结构化展示个人优势与到岗时间。',
        en: 'Frame a software engineer CV inside a crisp IDE window with a typed candidate object, impact metrics, and interview slot booking.',
      },
      colorPalette: ['#0D1117', '#161B22', '#10B981', '#38BDF8', '#F6F8FA'],
      typography: {
        zh: '标题使用清晰无衬线黑体，技能标签、代码自我介绍与日期全部使用等宽编程字体。',
        en: 'Clean sans-serif headings paired with JetBrains Mono for the code bio and timeline periods.',
      },
      motionAndEffects: {
        zh: '支持 4 个简历子页面切换、工作履历点击展开详情及面试时间段一键邀约反馈。',
        en: '4-tab resume navigation, interactive job timeline selector, and stateful interview slot booking.',
      },
      fullPrompt: {
        zh: '请设计一个「IDE 代码语法简历风」的软件工程师求职自我介绍多页面网站（Vue 3 + Tailwind CSS）：深空代码灰 (#0D1117) 配翡翠绿 (#10B981) 与天蓝 (#38BDF8)，顶部 IDE 标签页切换个人档案、工作履历、代表项目与面试邀约 4 个页面，主页含 TypeScript 对象式自我介绍代码块与导出简历按钮。',
        en: 'Design an IDE Code Syntax CV website for a full-stack engineer with #0D1117 backdrop, #10B981 & #38BDF8 accents, 4 tabs (Profile, Experience, Projects, Interview), TypeScript candidate snippet, and slot picker.',
      },
    },
  },
  {
    id: 'resume-designer',
    name: { zh: '优雅产品设计师履历集', en: 'Editorial Designer Resume' },
    styleName: { zh: '杂志编辑部暖白履历风', en: 'Editorial Designer CV' },
    description: {
      zh: '暖纸白与优雅衬线排版展现设计师个人品牌、量化项目成果、职业时间轴与推荐信。',
      en: 'Warm editorial serif resume highlighting design philosophy, quantified UX outcomes, career timeline, and endorsements.',
    },
    category: 'portfolio',
    industry: 'career',
    tags: { zh: ['求职简历', '设计师', '衬线排版', '作品集'], en: ['Resume', 'Designer', 'Editorial', 'CV'] },
    pages: [
      { id: 'intro', label: { zh: '自我介绍', en: 'About Me' } },
      { id: 'timeline', label: { zh: '职业经历', en: 'Career' } },
      { id: 'cases', label: { zh: '精选成果', en: 'Outcomes' } },
      { id: 'contact', label: { zh: '联系推荐', en: 'Endorsements' } },
    ],
    accentGradient: 'from-rose-500 via-amber-500 to-stone-700',
    accentColor: '#E11D48',
    recommendedTheme: 'light',
    component: markRaw(ResumeDesignerTemplate),
    prompt: {
      designPhilosophy: {
        zh: '像一本精选个人专刊一样呈现设计师履历：温润米白 (#FAF8F4) 搭配高对比衬线标题与玫瑰红焦点色，用核心成果数字建立专业说服力。',
        en: 'Present a designer CV like a curated monograph: warm paper (#FAF8F4), serif headings, rose-red metrics, and clean outcome cards.',
      },
      colorPalette: ['#FAF8F4', '#1F1D1A', '#E11D48', '#171614'],
      typography: {
        zh: '自我介绍与项目名称采用优雅衬线体，关键业务增长率采用等宽高亮显示。',
        en: 'Editorial serif for personal bio and project titles paired with monospace KPI deltas.',
      },
      motionAndEffects: {
        zh: '支持自我介绍、职业经历、精选成果与推荐信 4 页流畅切换，点击即可申请发送完整 PDF 作品集。',
        en: '4-page editorial navigation with one-click full portfolio deck request feedback.',
      },
      fullPrompt: {
        zh: '请设计一个「杂志编辑部暖白履历风」的产品设计师求职自我介绍多页面网站：米纸白 (#FAF8F4) 配玫瑰红 (#E11D48) 与衬线字体，包含自我介绍与关键指标、职业经历时间轴、量化设计成果与同事推荐信 4 个页面。',
        en: 'Create an Editorial Designer CV multi-page site with #FAF8F4 warm paper, #E11D48 accents, serif bio, KPI bar, Career timeline, Outcomes, and Endorsements pages.',
      },
    },
  },
  {
    id: 'resume-graduate',
    name: { zh: '清新活力应届生求职主页', en: 'Fresh Graduate Career Page' },
    styleName: { zh: '青春薄荷渐变求职风', en: 'Fresh Mint Graduate' },
    description: {
      zh: '专为校招应届生设计的阳光求职名片，包含 GPA 亮点、大厂实习、技能筛选与 HR 一键邀约。',
      en: 'Bright mint-indigo career profile for new grads showcasing GPA highlights, internships, skill bars, and quick HR ping.',
    },
    category: 'landing',
    industry: 'career',
    tags: { zh: ['求职简历', '校招应届生', '薄荷渐变', 'HR直连'], en: ['Resume', 'New Grad', 'Mint Aura', 'HR Ping'] },
    pages: [
      { id: 'profile', label: { zh: '自我推荐', en: 'Intro' } },
      { id: 'education', label: { zh: '校园与实习', en: 'Internships' } },
      { id: 'skills', label: { zh: '技能图谱', en: 'Skills' } },
      { id: 'connect', label: { zh: 'HR 直连', en: 'Hire Me' } },
    ],
    accentGradient: 'from-teal-400 via-emerald-500 to-indigo-500',
    accentColor: '#14B8A6',
    recommendedTheme: 'light',
    component: markRaw(ResumeGraduateTemplate),
    prompt: {
      designPhilosophy: {
        zh: '用清新的薄荷青与靛蓝柔和渐变展现应届毕业生的朝气与可塑性，将 GPA、大厂实习与技能掌握度一目了然地呈现给面试官。',
        en: 'Fresh mint-to-indigo pastel gradients highlight graduate energy, academic honors, internship outcomes, and rapid HR outreach.',
      },
      colorPalette: ['#ECFDF5', '#14B8A6', '#6366F1', '#0F172A'],
      typography: {
        zh: '明快现代的无衬线特粗标题搭配圆角徽章标签，亲和力十足。',
        en: 'Bold approachable sans-serif display copy paired with rounded pill badges.',
      },
      motionAndEffects: {
        zh: '技能图谱支持按前端/AI 分类过滤并展示进度条；HR 直连页支持选择邀约预设一键发送。',
        en: 'Category-filterable skill bars and preset HR interview ping buttons with instant confirmation.',
      },
      fullPrompt: {
        zh: '请设计一个「青春薄荷渐变求职风」的应届毕业生自我介绍多页面网站：浅薄荷渐变背景配毛玻璃卡片，包含自我推荐与亮点卡、校园实习经历、可筛选技能进度条与 HR 快捷邀约 4 个页面。',
        en: 'Build a Fresh Mint Graduate self-introduction site with frosted glass cards, academic highlights, internship cards, filterable skill bars, and 1-click HR ping presets.',
      },
    },
  },
]
