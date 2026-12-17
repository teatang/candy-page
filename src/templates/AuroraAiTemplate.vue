<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 11：极光渐变 AI 写作助手 (AuroraWrite AI)
 * 风格流派：北极光流体渐变、悬浮玻璃编辑器、多角色语调切换
 * 包含 4 个可浏览网页：AI 工作台 (workspace)、模板库 (templates)、团队协作 (team)、定价方案 (pricing)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'workspace')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const tone = ref<'creative' | 'concise' | 'exec'>('creative')
const generatedWords = ref(428)
const templateFilter = ref<'all' | 'marketing' | 'product'>('all')
const annual = ref(true)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'AURORA WRITE',
        nav: [
          { id: 'workspace', label: 'AI 工作台' },
          { id: 'templates', label: '灵感模板' },
          { id: 'team', label: '团队协作' },
          { id: 'pricing', label: '定价方案' },
        ],
        title: '用极光般流畅的智能笔触，重塑内容创作',
        subtitle: '内置语调引擎、事实核查与多语言润色，30 秒将零散灵感扩展为品牌级长文。',
        tones: { creative: '灵感叙事', concise: '极简精炼', exec: '高管简报' },
        drafts: {
          creative: '在晨光微熹的极地天际线上，每一行文字都在寻找与读者共振的频率。让技术隐于幕后，让故事成为主角。',
          concise: '核心结论：Q4 内容转化率提升 42%，建议立即将极光写作引擎全面部署至市场部工作流。',
          exec: '摘要：本季度跨渠道品牌曝光增长 2.4 倍，AI 辅助撰写使团队周均交付周期缩短 68%。',
        },
        regenerate: '重新润色生成',
        tpls: [
          { cat: 'marketing', name: '新品发布会演讲稿', uses: '18.4k 次使用' },
          { cat: 'product', name: 'SaaS 版本更新日志', uses: '9.2k 次使用' },
          { cat: 'marketing', name: '高转化落地页文案', uses: '24.1k 次使用' },
          { cat: 'product', name: 'PRD 需求说明书架构', uses: '11.6k 次使用' },
        ],
        teamNotes: ['林知夏 正在审阅 第2段', 'David 已通过 品牌词库校验', 'AI 助手 已完成 英文地道化润色'],
        plans: [
          { name: '个人创作者', price: annual.value ? '¥68' : '¥88', perks: ['每月 20 万字配额', '12 种品牌语调', '中英日韩即时互译'] },
          { name: '品牌增长团队', price: annual.value ? '¥299' : '¥380', perks: ['无限字数生成', '共享企业术语库', '实时多人协同批注'], hot: true },
        ],
      }
    : {
        brand: 'AURORA WRITE',
        nav: [
          { id: 'workspace', label: 'Workspace' },
          { id: 'templates', label: 'Templates' },
          { id: 'team', label: 'Team Sync' },
          { id: 'pricing', label: 'Pricing' },
        ],
        title: 'Luminous AI Writing Crafted for Modern Storytellers',
        subtitle: 'Adaptive tone control, inline citations, and instant multilingual transcreation in a distraction-free aurora canvas.',
        tones: { creative: 'Storyteller', concise: 'Crisp Brief', exec: 'Executive' },
        drafts: {
          creative: 'Across the quiet shimmer of dawn, great writing finds the exact cadence where clarity meets emotion.',
          concise: 'Key takeaway: Q4 campaign conversion rose 42% after adopting Aurora tone presets across all landing pages.',
          exec: 'Executive Summary: Organic reach scaled 2.4x this quarter while editorial turnaround dropped by 68%.',
        },
        regenerate: 'Polish Draft',
        tpls: [
          { cat: 'marketing', name: 'Product Launch Keynote', uses: '18.4k runs' },
          { cat: 'product', name: 'SaaS Release Notes', uses: '9.2k runs' },
          { cat: 'marketing', name: 'High-Converting Hero Copy', uses: '24.1k runs' },
          { cat: 'product', name: 'Technical PRD Blueprint', uses: '11.6k runs' },
        ],
        teamNotes: ['Zoe is reviewing Paragraph 2', 'David approved Brand Glossary', 'AI Assistant synced EN/ZH localization'],
        plans: [
          { name: 'Creator', price: annual.value ? '$12' : '$16', perks: ['200K words / month', '12 Adaptive Tones', 'Instant 24-language polish'] },
          { name: 'Growth Team', price: annual.value ? '$49' : '$64', perks: ['Unlimited generation', 'Shared Brand Styleguide', 'Realtime multiplayer comments'], hot: true },
        ],
      },
)

const filteredTpls = computed(() =>
  templateFilter.value === 'all' ? copy.value.tpls : copy.value.tpls.filter((t) => t.cat === templateFilter.value),
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[580px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#090B18] text-slate-100' : 'bg-gradient-to-br from-teal-50 via-violet-50 to-sky-50 text-slate-900',
    ]"
  >
    <div class="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-teal-400/25 blur-3xl" />
    <div class="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-violet-500/25 blur-3xl" />

    <div class="relative z-10 mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-white/10' : 'border-slate-200'">
        <button type="button" @click="goPage('workspace')" class="text-sm font-black tracking-wider bg-gradient-to-r from-teal-400 to-violet-500 bg-clip-text text-transparent cursor-pointer">
          ✦ {{ copy.brand }}
        </button>
        <nav class="flex flex-wrap gap-1">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 text-xs font-medium cursor-pointer" :class="page === item.id ? 'bg-gradient-to-r from-teal-500 to-violet-500 text-white' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <!-- 页面 1：AI 写作工作台 -->
      <div v-if="page === 'workspace'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-6 @3xl:items-center">
        <div class="@3xl:col-span-5 space-y-4">
          <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl font-extrabold leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed">{{ copy.subtitle }}</p>
          <div class="flex flex-wrap gap-2">
            <button v-for="key in (['creative', 'concise', 'exec'] as const)" :key="key" type="button" @click="tone = key" class="rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer" :class="tone === key ? 'bg-violet-500 text-white shadow' : dark ? 'bg-white/10' : 'bg-white shadow-xs'">
              {{ copy.tones[key] }}
            </button>
          </div>
        </div>
        <div class="@3xl:col-span-7 rounded-3xl border p-5 backdrop-blur-xl space-y-4" :class="dark ? 'border-white/15 bg-white/[0.06]' : 'border-white bg-white/80 shadow-xl'">
          <div class="flex items-center justify-between text-xs opacity-70">
            <span>EDITOR · {{ copy.tones[tone] }}</span>
            <span>{{ generatedWords }} words</span>
          </div>
          <p class="rounded-2xl p-4 text-sm leading-relaxed border" :class="dark ? 'border-white/10 bg-black/30' : 'border-slate-200 bg-slate-50'">
            {{ copy.drafts[tone] }}
          </p>
          <div class="flex justify-end">
            <button type="button" @click="generatedWords += 36" class="rounded-full bg-gradient-to-r from-teal-500 to-violet-500 px-5 py-2 text-xs font-bold text-white cursor-pointer">
              ✨ {{ copy.regenerate }}
            </button>
          </div>
        </div>
      </div>

      <!-- 页面 2：灵感模板 -->
      <div v-else-if="page === 'templates'" class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-xl font-bold">{{ copy.nav[1].label }}</h2>
          <div class="flex gap-1.5 text-xs">
            <button v-for="f in (['all', 'marketing', 'product'] as const)" :key="f" type="button" @click="templateFilter = f" class="rounded-full px-3 py-1 uppercase cursor-pointer" :class="templateFilter === f ? 'bg-violet-500 text-white' : dark ? 'bg-white/10' : 'bg-white'">
              {{ f }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
          <div v-for="t in filteredTpls" :key="t.name" @click="goPage('workspace')" class="rounded-2xl border p-4 backdrop-blur-md flex justify-between items-center cursor-pointer hover:border-teal-400" :class="dark ? 'border-white/10 bg-white/[0.05]' : 'border-white bg-white/75'">
            <div>
              <div class="text-sm font-bold">{{ t.name }}</div>
              <div class="text-xs opacity-65 mt-0.5">{{ t.uses }}</div>
            </div>
            <span class="text-xs font-bold text-teal-500">USE →</span>
          </div>
        </div>
      </div>

      <!-- 页面 3：团队协作 -->
      <div v-else-if="page === 'team'" class="rounded-3xl border p-6 backdrop-blur-xl space-y-4" :class="dark ? 'border-white/10 bg-white/[0.06]' : 'border-white bg-white/80'">
        <h2 class="text-xl font-bold">{{ copy.nav[2].label }} · LIVE SYNC</h2>
        <div class="space-y-2.5">
          <div v-for="note in copy.teamNotes" :key="note" class="rounded-xl border p-3.5 text-xs font-medium flex items-center gap-2.5" :class="dark ? 'border-white/10 bg-black/25' : 'border-slate-200 bg-white'">
            <span class="h-2 w-2 rounded-full bg-teal-400" />
            <span>{{ note }}</span>
          </div>
        </div>
      </div>

      <!-- 页面 4：定价方案 -->
      <div v-else class="space-y-4">
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-bold">{{ copy.nav[3].label }}</h2>
          <button type="button" @click="annual = !annual" class="rounded-full border px-3 py-1 text-xs cursor-pointer" :class="annual ? 'border-teal-400 text-teal-400' : 'border-border'">
            {{ annual ? '✓ Annual -20%' : 'Monthly' }}
          </button>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
          <div v-for="pl in copy.plans" :key="pl.name" class="rounded-3xl border p-5 space-y-3" :class="pl.hot ? 'border-violet-500 bg-violet-500/10' : dark ? 'border-white/10 bg-white/[0.05]' : 'border-white bg-white/80'">
            <div class="text-sm font-bold">{{ pl.name }}</div>
            <div class="text-3xl font-black text-teal-500">{{ pl.price }}</div>
            <ul class="space-y-1 text-xs opacity-85"><li v-for="p in pl.perks" :key="p">✓ {{ p }}</li></ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
