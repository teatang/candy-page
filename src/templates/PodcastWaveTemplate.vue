<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 23：声波播客与独立电台 (FREQ.FM)
 * 风格流派：动态声纹律动深紫暗黑风、实时单集播放进度控制
 * 包含 4 个可浏览网页：热门单集 (episodes)、主播阵容 (hosts)、专题企划 (series)、会员支持 (support)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'episodes')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const playingEp = ref(0)
const isPlaying = ref(true)
const supported = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'FREQ.FM',
        nav: [
          { id: 'episodes', label: '热门单集' },
          { id: 'hosts', label: '主播阵容' },
          { id: 'series', label: '专题企划' },
          { id: 'support', label: '赞助订阅' },
        ],
        episodes: [
          { ep: 'EP.104', title: 'AI 时代的独立产品设计师如何保持不可替代性', dur: '54:18' },
          { ep: 'EP.103', title: '为什么我们在 2026 年依然迷恋机械键盘与实体唱片', dur: '42:05' },
          { ep: 'EP.102', title: '从数字游民到清迈与里斯本的远程协作实验', dur: '61:40' },
        ],
        hosts: ['Mia · 资深产品设计师', 'Kenji · 电子音乐制作人'],
        series: ['《深夜代码电台》12 期完结', '《独立开发者的第一桶金》连载中'],
        supportBtn: supported.value ? '感谢成为 FREQ.FM 月度赞助听众 ♥' : '每月 ¥18 支持无广告播客',
      }
    : {
        brand: 'FREQ.FM',
        nav: [
          { id: 'episodes', label: 'Episodes' },
          { id: 'hosts', label: 'Hosts' },
          { id: 'series', label: 'Series' },
          { id: 'support', label: 'Support' },
        ],
        episodes: [
          { ep: 'EP.104', title: 'Staying Irreplaceable as an Indie Product Designer in the AI Era', dur: '54:18' },
          { ep: 'EP.103', title: 'Why Tactile Keyboards & Vinyl Still Captivate Us in 2026', dur: '42:05' },
          { ep: 'EP.102', title: 'Remote Studio Experiments Between Lisbon & Chiang Mai', dur: '61:40' },
        ],
        hosts: ['Mia · Staff Product Designer', 'Kenji · Synth Producer'],
        series: ['Late Night Code Radio · 12 Episodes', 'Indie Founders Uncut · Ongoing'],
        supportBtn: supported.value ? 'Thank You for Supporting Ad-Free Audio ♥' : 'Join Listener Club ($4/mo)',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#110B1F] text-purple-50' : 'bg-[#F5F2FF] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-purple-800/40' : 'border-purple-200'">
        <button type="button" @click="goPage('episodes')" class="font-mono text-base font-black text-purple-500 cursor-pointer">🎙️ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-purple-500 text-white' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <!-- 顶部固定声波播放器 -->
      <div class="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-purple-600/20 to-pink-500/20" :class="dark ? 'border-purple-500/30' : 'border-purple-300'">
        <div class="min-w-0 flex-1">
          <div class="text-[11px] font-mono text-purple-400 font-bold">{{ copy.episodes[playingEp].ep }} · {{ isPlaying ? 'ON AIR' : 'PAUSED' }}</div>
          <div class="text-sm font-bold truncate">{{ copy.episodes[playingEp].title }}</div>
        </div>
        <button type="button" @click="isPlaying = !isPlaying" class="rounded-full bg-purple-500 px-4 py-2 text-xs font-bold text-white cursor-pointer">
          {{ isPlaying ? '❚❚ PAUSE' : '▶ PLAY' }}
        </button>
      </div>

      <div v-if="page === 'episodes'" class="space-y-3">
        <div v-for="(ep, idx) in copy.episodes" :key="ep.ep" @click="playingEp = idx; isPlaying = true" class="rounded-2xl border p-4 flex items-center justify-between gap-3 cursor-pointer" :class="playingEp === idx ? 'border-purple-500 bg-purple-500/10' : dark ? 'border-purple-900/50 bg-white/[0.03]' : 'border-purple-200 bg-white'">
          <div>
            <span class="font-mono text-xs font-bold text-purple-500">{{ ep.ep }}</span>
            <div class="text-sm font-bold mt-0.5">{{ ep.title }}</div>
          </div>
          <span class="font-mono text-xs opacity-70">{{ ep.dur }}</span>
        </div>
      </div>

      <div v-else-if="page === 'hosts'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="h in copy.hosts" :key="h" class="rounded-2xl border p-6 font-bold text-sm" :class="dark ? 'border-purple-900/50 bg-white/[0.03]' : 'border-purple-200 bg-white'">
          🎧 {{ h }}
        </div>
      </div>

      <div v-else-if="page === 'series'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="s in copy.series" :key="s" class="rounded-2xl border p-6 font-bold text-sm" :class="dark ? 'border-purple-900/50 bg-white/[0.03]' : 'border-purple-200 bg-white'">
          📻 {{ s }}
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-purple-900/50 bg-white/[0.03]' : 'border-purple-200 bg-white'">
        <button type="button" @click="supported = true" class="rounded-full px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="supported ? 'bg-emerald-500' : 'bg-purple-500'">
          {{ copy.supportBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
