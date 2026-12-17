<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 18：阿尔卑斯精品探险旅行 (ALPINIST EXPEDITIONS)
 * 风格流派：户外杂志大图与地形等高线风、松木绿与岩石砂色调
 * 包含 4 个可浏览网页：探索路线 (routes)、山居营地 (lodges)、装备清单 (gear)、行程定制 (book)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'routes')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const difficulty = ref<'all' | 'moderate' | 'alpine'>('all')
const checkedGear = ref([true, true, false])
const tripBooked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'ALPINIST · 山野志',
        nav: [
          { id: 'routes', label: '探索路线' },
          { id: 'lodges', label: '山居营地' },
          { id: 'gear', label: '装备清单' },
          { id: 'book', label: '行程定制' },
        ],
        title: '穿越多洛米蒂与霞慕尼的云端徒步秘境',
        desc: 'IFMGA 国际认证高山向导带队，入住海拔 2,400 米玻璃木屋，兼顾硬核攀登与奢华野营体验。',
        routes: [
          { name: '勃朗峰 TMB 环线精华 6 日', level: 'moderate', alt: '2,665m', price: '¥14,800' },
          { name: '多洛米蒂 Alta Via 1 穿越', level: 'moderate', alt: '2,752m', price: '¥13,200' },
          { name: '马特洪峰冰川技术攀登', level: 'alpine', alt: '3,883m', price: '¥22,600' },
        ],
        lodges: ['Chamonix Timber Cabin · 1,920m', 'Cortina Panorama Refuge · 2,380m'],
        gearItems: ['GORE-TEX Pro 三层硬壳冲锋衣', 'Vibram 冰爪兼容高山徒步靴', '20L 超轻 Dyneema 冲顶包'],
        bookBtn: tripBooked.value ? '向导已收到定制意向 ✓' : '预约私人高山向导',
      }
    : {
        brand: 'ALPINIST EXPEDITIONS',
        nav: [
          { id: 'routes', label: 'Routes' },
          { id: 'lodges', label: 'Lodges' },
          { id: 'gear', label: 'Gear List' },
          { id: 'book', label: 'Custom Trip' },
        ],
        title: 'Guided Alpine Traverses Across Chamonix & The Dolomites',
        desc: 'IFMGA-certified mountain guides, 2,400m timber refuges, and small-group glacier expeditions.',
        routes: [
          { name: 'Tour du Mont Blanc 6-Day Express', level: 'moderate', alt: '2,665m', price: '$2,150' },
          { name: 'Dolomites Alta Via 1 Ridge', level: 'moderate', alt: '2,752m', price: '$1,890' },
          { name: 'Matterhorn Glacier Ascent', level: 'alpine', alt: '3,883m', price: '$3,400' },
        ],
        lodges: ['Chamonix Timber Cabin · 1,920m', 'Cortina Panorama Refuge · 2,380m'],
        gearItems: ['GORE-TEX Pro 3L Alpine Shell', 'Crampon-Ready Vibram Boots', '20L Dyneema Summit Pack'],
        bookBtn: tripBooked.value ? 'Expedition Request Logged ✓' : 'Request Private Guide',
      },
)

const filteredRoutes = computed(() =>
  difficulty.value === 'all' ? copy.value.routes : copy.value.routes.filter((r) => r.level === difficulty.value),
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#101916] text-[#EEF2EF]' : 'bg-[#F4F3EE] text-[#1D2D27]']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-emerald-900/50' : 'border-stone-300'">
        <button type="button" @click="goPage('routes')" class="text-sm font-black tracking-widest cursor-pointer">⛰️ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-lg px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-[#2D6A4F] text-white' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'routes'" class="space-y-5">
        <div class="space-y-2.5 max-w-2xl">
          <h1 class="font-serif text-2xl @xl:text-4xl font-bold leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed">{{ copy.desc }}</p>
        </div>
        <div class="flex gap-2 text-xs font-bold">
          <button v-for="d in (['all', 'moderate', 'alpine'] as const)" :key="d" type="button" @click="difficulty = d" class="rounded-full px-3 py-1 uppercase cursor-pointer" :class="difficulty === d ? 'bg-[#2D6A4F] text-white' : dark ? 'bg-white/10' : 'bg-white'">
            {{ d }}
          </button>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="r in filteredRoutes" :key="r.name" class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-emerald-900/50 bg-[#172420]' : 'border-stone-300 bg-white'">
            <div class="font-mono text-[11px] text-[#40916C] font-bold">ELEV {{ r.alt }}</div>
            <div class="text-base font-bold">{{ r.name }}</div>
            <div class="text-sm font-black pt-1">{{ r.price }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'lodges'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="l in copy.lodges" :key="l" class="rounded-2xl border p-6 text-base font-serif font-bold" :class="dark ? 'border-emerald-900/50 bg-[#172420]' : 'border-stone-300 bg-white'">
          🏡 {{ l }}
        </div>
      </div>

      <div v-else-if="page === 'gear'" class="rounded-2xl border p-5 space-y-3" :class="dark ? 'border-emerald-900/50 bg-[#172420]' : 'border-stone-300 bg-white'">
        <div v-for="(g, i) in copy.gearItems" :key="g" @click="checkedGear[i] = !checkedGear[i]" class="flex items-center gap-3 text-sm cursor-pointer">
          <span class="h-5 w-5 rounded border flex items-center justify-center text-xs" :class="checkedGear[i] ? 'bg-[#2D6A4F] text-white border-[#2D6A4F]' : 'border-current'">{{ checkedGear[i] ? '✓' : '' }}</span>
          <span :class="checkedGear[i] ? 'line-through opacity-60' : ''">{{ g }}</span>
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-emerald-900/50 bg-[#172420]' : 'border-stone-300 bg-white'">
        <h2 class="font-serif text-xl font-bold">2026 Summer & Winter Windows Open</h2>
        <button type="button" @click="tripBooked = true" class="rounded-full px-6 py-2.5 text-xs font-bold text-white cursor-pointer" :class="tripBooked ? 'bg-amber-600' : 'bg-[#2D6A4F]'">
          {{ copy.bookBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
