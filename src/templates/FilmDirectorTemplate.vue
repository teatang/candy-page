<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 26：电影导演个人作品集 (NOIR CINEMA)
 * 风格流派：胶片暗房宽银幕电影感、2.39:1 遮幅边框、猩红片头文字
 * 包含 4 个可浏览网页：导演作品 (films)、剧照画廊 (stills)、荣誉影展 (festivals)、制片联系 (contact)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'films')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const selectedFilm = ref(0)
const scriptSent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'DIR. HANNAH LIN',
        nav: [
          { id: 'films', label: '导演作品' },
          { id: 'stills', label: '剧照画廊' },
          { id: 'festivals', label: '影展荣誉' },
          { id: 'contact', label: '制片联络' },
        ],
        films: [
          { year: '2026', title: '《雾港夜班车》', format: '35mm 柯达胶片 · 118 min', logline: '在最后班轮停航前的雨夜，两名互不相识的调音师踏上一场跨越海峡的寻声之旅。' },
          { year: '2024', title: '《玻璃温室》', format: 'ARRI Alexa 65 · 96 min', logline: '关于记忆、植物标本与北方冬日微光的室内群像诗意电影。' },
        ],
        stills: ['SCENE 14 · 雨夜码头 35mm', 'SCENE 29 · 霓虹隧道 50mm', 'SCENE 48 · 黎明甲板 Anamorphic'],
        festivals: ['2026 戛纳电影节一种关注入围', '2025 釜山国际电影节新浪潮奖', '2024 鹿特丹金虎奖提名'],
        contactBtn: scriptSent.value ? '剧本阅读请求已发送 ✓' : '请求完整预告片与剧本',
      }
    : {
        brand: 'DIR. HANNAH LIN',
        nav: [
          { id: 'films', label: 'Films' },
          { id: 'stills', label: 'Stills' },
          { id: 'festivals', label: 'Festivals' },
          { id: 'contact', label: 'Contact' },
        ],
        films: [
          { year: '2026', title: 'NIGHT FERRY TO FOG HARBOR', format: '35mm Kodak Vision3 · 118 min', logline: 'Two piano tuners cross a storm-bound strait on the final night ferry in search of a lost recording.' },
          { year: '2024', title: 'THE GLASS CONSERVATORY', format: 'ARRI Alexa 65 · 96 min', logline: 'An intimate winter chamber piece on botanical archives, memory, and quiet reconciliation.' },
        ],
        stills: ['SCENE 14 · Rain Pier 35mm', 'SCENE 29 · Neon Tunnel 50mm', 'SCENE 48 · Dawn Deck Anamorphic'],
        festivals: ['Cannes Un Certain Regard 2026', 'Busan New Currents Winner 2025', 'IFFR Tiger Nominee 2024'],
        contactBtn: scriptSent.value ? 'Screener Link Requested ✓' : 'Request Private Screener',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#09090B] text-zinc-100' : 'bg-[#F3F1EC] text-zinc-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-xs tracking-[0.2em] uppercase" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
        <button type="button" @click="goPage('films')" class="font-bold cursor-pointer">🎬 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-3">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="cursor-pointer" :class="page === item.id ? 'text-red-500 font-bold' : 'opacity-65 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'films'" class="space-y-6">
        <div class="aspect-[21/9] w-full bg-zinc-950 border border-zinc-800 p-6 flex flex-col justify-between text-white">
          <div class="flex justify-between font-mono text-[10px] text-red-500">
            <span>2.39:1 ANAMORPHIC</span>
            <span>{{ copy.films[selectedFilm].year }}</span>
          </div>
          <div class="space-y-2 max-w-xl">
            <h1 class="font-serif text-xl @3xl:text-3xl tracking-wide">{{ copy.films[selectedFilm].title }}</h1>
            <p class="text-xs opacity-75">{{ copy.films[selectedFilm].logline }}</p>
          </div>
          <div class="font-mono text-[10px] opacity-60">{{ copy.films[selectedFilm].format }}</div>
        </div>
        <div class="flex flex-wrap gap-2">
          <button v-for="(f, i) in copy.films" :key="f.title" type="button" @click="selectedFilm = i" class="border px-4 py-2 text-xs font-mono cursor-pointer" :class="selectedFilm === i ? 'border-red-500 text-red-500' : dark ? 'border-zinc-800' : 'border-zinc-300'">
            0{{ i + 1 }} · {{ f.title }}
          </button>
        </div>
      </div>

      <div v-else-if="page === 'stills'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="s in copy.stills" :key="s" class="aspect-video bg-zinc-950 border border-zinc-800 p-4 flex items-end font-mono text-[11px] text-zinc-300">
          {{ s }}
        </div>
      </div>

      <div v-else-if="page === 'festivals'" class="space-y-3">
        <div v-for="fes in copy.festivals" :key="fes" class="border-l-2 border-red-500 pl-4 py-2 text-sm font-serif">
          🌿 {{ fes }}
        </div>
      </div>

      <div v-else class="border p-8 text-center space-y-4" :class="dark ? 'border-zinc-800' : 'border-zinc-300 bg-white'">
        <button type="button" @click="scriptSent = true" class="bg-red-600 px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-white cursor-pointer">
          {{ copy.contactBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
