<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 29：地中海悬崖精品度假村 (VILLA SOLIS)
 * 风格流派：日光陶土与地中海蔚蓝度假风、优雅旅行预订体验
 * 包含 4 个可浏览网页：度假村首页 (resort)、套房预订 (suites)、悬崖餐厅 (dining)、出海体验 (experiences)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'resort')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const nights = ref(3)
const booked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'VILLA SOLIS',
        nav: [
          { id: 'resort', label: '度假村' },
          { id: 'suites', label: '海景套房' },
          { id: 'dining', label: '悬崖餐厅' },
          { id: 'experiences', label: '出海体验' },
        ],
        title: '在爱琴海悬崖日落里，开启慢时光假期',
        desc: '18 栋白墙陶土私人泳池别墅，坐拥 270 度无边际海景与米其林主厨地中海料理。',
        suites: [
          { name: '无边泳池海景套房', rate: '¥4,800 / 晚', size: '95 m²' },
          { name: '悬崖日落双卧别墅', rate: '¥8,600 / 晚', size: '180 m²' },
        ],
        dining: ['MARE 日落海鲜酒廊 · 18:00–23:00', 'OLIVE 晨间露台早午餐 · 07:30–11:00'],
        exp: ['私人双体帆船日落巡航', '古橄榄园品酒与手作陶艺'],
        bookBtn: booked.value ? `已预订 ${nights.value} 晚海景假期 ✓` : `立即预订 (${nights.value} 晚)`,
      }
    : {
        brand: 'VILLA SOLIS',
        nav: [
          { id: 'resort', label: 'Resort' },
          { id: 'suites', label: 'Suites' },
          { id: 'dining', label: 'Dining' },
          { id: 'experiences', label: 'Voyages' },
        ],
        title: 'Sun-Drenched Cliffside Retreats Above the Aegean',
        desc: '18 whitewashed terracotta pool villas featuring 270-degree horizon views and coastal Mediterranean cuisine.',
        suites: [
          { name: 'Infinity Pool Sea Suite', rate: '$680 / night', size: '95 m²' },
          { name: 'Sunset Cliff Two-Bedroom Villa', rate: '$1,240 / night', size: '180 m²' },
        ],
        dining: ['MARE Sunset Oyster Bar · 18:00–23:00', 'OLIVE Terrace Breakfast · 07:30–11:00'],
        exp: ['Private Catamaran Sunset Sail', 'Ancient Olive Grove Tasting'],
        bookBtn: booked.value ? `Reserved ${nights.value}-Night Stay ✓` : `Reserve Stay (${nights.value} Nights)`,
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#101824] text-[#F7F3EB]' : 'bg-[#FBF8F3] text-[#1D3557]']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-sky-900/50' : 'border-sky-100'">
        <button type="button" @click="goPage('resort')" class="font-serif text-base font-bold tracking-widest text-sky-600 cursor-pointer">🌊 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-medium">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-[#0284C7] text-white' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'resort'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-6 @3xl:items-center">
        <div class="@3xl:col-span-7 space-y-4">
          <h1 class="font-serif text-2xl @xl:text-4xl font-semibold leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed">{{ copy.desc }}</p>
          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs" :class="dark ? 'border-sky-800' : 'border-sky-200 bg-white'">
              <button type="button" @click="nights = Math.max(1, nights - 1)" class="font-bold cursor-pointer">-</button>
              <span>{{ nights }}N</span>
              <button type="button" @click="nights++" class="font-bold cursor-pointer">+</button>
            </div>
            <button type="button" @click="booked = true" class="rounded-full px-5 py-2.5 text-xs font-semibold text-white cursor-pointer" :class="booked ? 'bg-emerald-600' : 'bg-[#0284C7]'">
              {{ copy.bookBtn }}
            </button>
          </div>
        </div>
        <div class="@3xl:col-span-5 rounded-3xl p-6 bg-gradient-to-br from-sky-400 via-cyan-500 to-amber-300 text-white aspect-[4/3] flex flex-col justify-between shadow-xl">
          <span class="text-xs font-mono tracking-widest">SANTORINI · 36.4° N</span>
          <span class="font-serif text-2xl">Villa Solis</span>
        </div>
      </div>

      <div v-else-if="page === 'suites'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="s in copy.suites" :key="s.name" class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-sky-900/50 bg-[#172233]' : 'border-sky-100 bg-white'">
          <div class="text-xs opacity-65">{{ s.size }}</div>
          <div class="font-serif text-lg font-bold">{{ s.name }}</div>
          <div class="text-sm font-bold text-[#0284C7]">{{ s.rate }}</div>
        </div>
      </div>

      <div v-else-if="page === 'dining'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="d in copy.dining" :key="d" class="rounded-2xl border p-6 text-sm font-serif" :class="dark ? 'border-sky-900/50 bg-[#172233]' : 'border-sky-100 bg-white'">
          🍷 {{ d }}
        </div>
      </div>

      <div v-else class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="e in copy.exp" :key="e" class="rounded-2xl border p-6 text-sm font-serif" :class="dark ? 'border-sky-900/50 bg-[#172233]' : 'border-sky-100 bg-white'">
          ⛵ {{ e }}
        </div>
      </div>
    </div>
  </div>
</template>
