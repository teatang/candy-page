<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 22：京都宇治抹茶茶室 (UJI KYOTO TEA)
 * 风格流派：和风枯山水禅意留白风、抹茶绿与和纸米白、日式茶道预约
 * 包含 4 个可浏览网页：茶室主页 (teahouse)、宇治茶品 (teas)、茶道器具 (utensils)、茶席预约 (reserve)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'teahouse')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const teaBag = ref(1)
const seatBooked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: '宇治 · 茶寮静心',
        nav: [
          { id: 'teahouse', label: '茶室主页' },
          { id: 'teas', label: '宇治茶品' },
          { id: 'utensils', label: '茶道器具' },
          { id: 'reserve', label: '茶席预约' },
        ],
        title: '一期一会，石臼慢磨的宇治初摘抹茶',
        desc: '遵循京都百年覆下栽培传统，手采春茶经花岗岩石臼每小时仅磨制 40 克，呈现翡翠般澄澈茶汤与海苔鲜香。',
        teas: [
          { name: '御浓茶 · 初昔', note: '旨味浓郁 · 适合点浓茶', price: '¥280' },
          { name: '薄茶 · 若竹', note: '微苦回甘 · 日常手打', price: '¥160' },
          { name: '京都焙茶 · 雁音', note: '焦糖木质烘培香', price: '¥135' },
        ],
        utensils: ['八十本立手工竹茶筅', '信乐烧黑乐抹茶碗', '天然白竹茶杓'],
        reserveBtn: seatBooked.value ? '和室茶席已预留 ✓' : '预约午后茶席体验',
      }
    : {
        brand: 'UJI KYOTO TEA',
        nav: [
          { id: 'teahouse', label: 'Teahouse' },
          { id: 'teas', label: 'Matcha' },
          { id: 'utensils', label: 'Teaware' },
          { id: 'reserve', label: 'Reserve' },
        ],
        title: 'Stone-Milled First-Harvest Uji Matcha in Quiet Zen',
        desc: 'Shade-grown for 28 days in Kyoto and stone-milled at 40g per hour for velvety umami sweetness.',
        teas: [
          { name: 'Koicha · Hatsumukashi', note: 'Deep umami · Ceremonial grade', price: '$42' },
          { name: 'Usucha · Wakatake', note: 'Crisp finish · Daily whisking', price: '$24' },
          { name: 'Kyoto Hojicha Karigane', note: 'Roasted caramel & cedar', price: '$19' },
        ],
        utensils: ['80-Prong Bamboo Chasen', 'Shigaraki Black Matcha Bowl', 'Carved Bamboo Chashaku'],
        reserveBtn: seatBooked.value ? 'Tatami Tea Seat Reserved ✓' : 'Book Afternoon Tea Ceremony',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#151B16] text-[#ECECE3]' : 'bg-[#F6F5EE] text-[#263026]']">
    <div class="mx-auto max-w-5xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-[#2D3B2E]' : 'border-[#D8DEC9]'">
        <button type="button" @click="goPage('teahouse')" class="font-serif text-sm @3xl:text-base font-bold tracking-widest cursor-pointer">🍵 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-[#4A6B4E] text-white' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span class="text-xs font-mono">({{ teaBag }})</span>
      </header>

      <div v-if="page === 'teahouse'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-8 @3xl:items-center">
        <div class="@3xl:col-span-7 space-y-4">
          <h1 class="font-serif text-2xl @xl:text-4xl font-medium leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed">{{ copy.desc }}</p>
          <button type="button" @click="goPage('teas')" class="rounded-full bg-[#4A6B4E] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer">
            {{ copy.nav[1].label }} →
          </button>
        </div>
        <div class="@3xl:col-span-5 rounded-3xl border p-8 flex flex-col items-center justify-center gap-3 aspect-square max-w-[260px] mx-auto" :class="dark ? 'border-[#2D3B2E] bg-[#1E271F]' : 'border-[#D8DEC9] bg-white'">
          <div class="h-24 w-24 rounded-full bg-gradient-to-br from-[#659B5E] to-[#3B6239] shadow-inner" />
          <span class="font-serif text-xs tracking-widest opacity-75">UJI · KYOTO</span>
        </div>
      </div>

      <div v-else-if="page === 'teas'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="t in copy.teas" :key="t.name" class="rounded-2xl border p-5 flex flex-col justify-between gap-4" :class="dark ? 'border-[#2D3B2E] bg-[#1E271F]' : 'border-[#D8DEC9] bg-white'">
          <div>
            <div class="font-serif text-lg">{{ t.name }}</div>
            <div class="text-xs opacity-70 mt-1">{{ t.note }}</div>
          </div>
          <div class="flex justify-between items-center">
            <span class="font-bold text-[#4A6B4E]">{{ t.price }}</span>
            <button type="button" @click="teaBag++" class="rounded-full bg-[#4A6B4E] px-3 py-1 text-xs text-white cursor-pointer">+ Add</button>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'utensils'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="u in copy.utensils" :key="u" class="rounded-2xl border p-6 font-serif text-base" :class="dark ? 'border-[#2D3B2E] bg-[#1E271F]' : 'border-[#D8DEC9] bg-white'">
          🎋 {{ u }}
        </div>
      </div>

      <div v-else class="rounded-3xl border p-8 text-center space-y-4" :class="dark ? 'border-[#2D3B2E] bg-[#1E271F]' : 'border-[#D8DEC9] bg-white'">
        <h2 class="font-serif text-xl">14:00 / 16:00 Tatami Sessions</h2>
        <button type="button" @click="seatBooked = true" class="rounded-full px-6 py-2.5 text-xs font-semibold text-white cursor-pointer" :class="seatBooked ? 'bg-amber-600' : 'bg-[#4A6B4E]'">
          {{ copy.reserveBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
