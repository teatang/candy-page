import type { BilingualText, TemplateMotionProfile } from '@/types/template'

/**
 * 6 套差异化模版动效体系配置字典
 * 为全部 60 套网页模版按视觉流派精准匹配进场节奏、微交互曲线与氛围动效
 */
export const MOTION_PROFILE_META: Record<
  TemplateMotionProfile,
  {
    label: BilingualText
    description: BilingualText
  }
> = {
  cyber: {
    label: { zh: '赛博脉冲动效', en: 'Cyber Pulse Motion' },
    description: {
      zh: '霓虹能量脉冲、高速扫描切入与硬核数据高亮反馈',
      en: 'Neon glow pulse, crisp HUD sweep-in, and snappy telemetry hover',
    },
  },
  swiss: {
    label: { zh: '几何秩序快切', en: 'Swiss Geometric Snap' },
    description: {
      zh: '干脆利落的包豪斯直线位移与零拖沓硬边框弹跳',
      en: 'Crisp linear Bauhaus snap transitions with tactile hard-border lift',
    },
  },
  aura: {
    label: { zh: '极光弥散悬浮', en: 'Aura Spring Float' },
    description: {
      zh: '柔和弹簧上浮、光球呼吸漂浮与丝滑毛玻璃微光',
      en: 'Soft spring card elevation, drifting ambient orbs, and frosted glass sheen',
    },
  },
  luxury: {
    label: { zh: '静奢丝滑缓入', en: 'Editorial Silk Glide' },
    description: {
      zh: '克制优雅的慢速渐显、画册平稳过渡与高定留白呼吸感',
      en: 'Unhurried museum-grade opacity glide and refined lookbook transitions',
    },
  },
  terminal: {
    label: { zh: '终端瞬时响应', en: 'Terminal Buffer Snap' },
    description: {
      zh: '仿 IDE 缓冲区瞬切、光标呼吸闪烁与命令行按压回弹',
      en: 'Snappy IDE buffer reveal, subtle cursor blink, and tactile key-press feedback',
    },
  },
  groove: {
    label: { zh: '声浪律动节奏', en: 'Sonic Groove Bounce' },
    description: {
      zh: '音乐律动弹性入场、黑胶/频谱呼吸感与高活力悬停倾斜',
      en: 'Rhythmic elastic entrance, visualizer bounce, and playful kinetic tilt',
    },
  },
}

/**
 * 模版 ID 到动效体系的显式映射表（覆盖全部 60 套模版）
 */
const TEMPLATE_MOTION_MAP: Record<string, TemplateMotionProfile> = {
  // 赛博脉冲动效 (cyber)
  'cyber-neon': 'cyber',
  'solar-ev': 'cyber',
  'esports-arena': 'cyber',
  'space-aerospace': 'cyber',
  'cyber-security-soc': 'cyber',
  'ev-charging-map': 'cyber',

  // 几何秩序快切 (swiss)
  'swiss-bauhaus': 'swiss',
  'neo-brutalism': 'swiss',
  'tokyo-editorial': 'swiss',
  'comic-zine': 'swiss',
  'museum-exhibition': 'swiss',
  'spatial-arch': 'swiss',

  // 极光弥散悬浮 (aura)
  'glass-bento': 'aura',
  'aurora-ai': 'aura',
  'organic-botanical': 'aura',
  'clay-3d-agency': 'aura',
  'biotech-lab': 'aura',
  'pet-clinic-care': 'aura',
  'kid-science-edu': 'aura',
  'language-tutor-app': 'aura',
  'smart-home-iot': 'aura',

  // 静奢丝滑缓入 (luxury)
  'quiet-luxury': 'luxury',
  'nordic-furniture': 'luxury',
  'warm-artisan': 'luxury',
  'matcha-tea': 'luxury',
  'perfume-atelier': 'luxury',
  'sushi-omakase': 'luxury',
  'real-estate-luxury': 'luxury',
  'law-firm-classic': 'luxury',
  'indie-newsletter': 'luxury',
  'photography-monochrome': 'luxury',
  'boutique-hotel': 'luxury',
  'glamping-camp': 'luxury',
  'alpine-travel': 'luxury',
  'craft-coffee-roast': 'luxury',
  'film-director': 'luxury',

  // 终端瞬时响应 (terminal)
  'dev-docs-minimal': 'terminal',
  'saas-crm-clean': 'terminal',
  'fintech-terminal': 'terminal',
  'web3-defi': 'terminal',
  'cloud-storage-drive': 'terminal',
  'open-source-sponsor': 'terminal',
  'resume-engineer': 'terminal',
  'resume-designer': 'terminal',
  'resume-graduate': 'terminal',
  'resume-pm': 'terminal',
  'resume-backend-arch': 'terminal',
  'resume-ai-eng': 'terminal',
  'resume-mobile-eng': 'terminal',
  'resume-cli-terminal': 'terminal',
  'resume-git-profile': 'terminal',
  'resume-neovim-buffer': 'terminal',
  'resume-openapi-swagger': 'terminal',

  // 声浪律动节奏 (groove)
  'y2k-vapor': 'groove',
  'vinyl-hifi': 'groove',
  'podcast-wave': 'groove',
  'synth-daw-web': 'groove',
  'fitness-club': 'groove',
  'marathon-event': 'groove',
  'retro-pixel-edu': 'groove',

  // 单页长卷分类（第 61–80 套）专属动效映射
  'onepage-coffee-roastery': 'luxury',
  'onepage-indie-app': 'aura',
  'onepage-music-festival': 'groove',
  'onepage-ceramic-studio': 'luxury',
  'onepage-ai-hardware': 'cyber',
  'onepage-bookstore-cafe': 'luxury',
  'onepage-cycling-club': 'swiss',
  'onepage-saas-waitlist': 'cyber',
  'onepage-wedding-invite': 'luxury',
  'onepage-vegan-ramen': 'groove',
  'onepage-creative-director': 'swiss',
  'onepage-podcast-show': 'aura',
  'onepage-dental-clinic': 'aura',
  'onepage-classic-watch': 'luxury',
  'onepage-hackathon': 'cyber',
  'onepage-boutique-hotel': 'luxury',
  'onepage-ev-scooter': 'swiss',
  'onepage-design-system': 'terminal',
  'onepage-fullstack-scroll': 'terminal',
  'onepage-nonprofit-ocean': 'aura',

  // 单页长卷极客全栈求职扩展（第 81–84 套）
  'onepage-cli-manpage': 'terminal',
  'onepage-vscode-scroll': 'terminal',
  'onepage-htop-telemetry': 'cyber',
  'onepage-tmux-devtools': 'terminal',
}

/**
 * 获取指定模版 ID 对应的动效体系
 */
export function getTemplateMotionProfile(templateId: string): TemplateMotionProfile {
  return TEMPLATE_MOTION_MAP[templateId] ?? 'aura'
}
