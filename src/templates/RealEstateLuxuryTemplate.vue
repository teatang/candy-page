<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 47：都市天际线豪宅顾问 (SKYLINE ESTATES)
 * 风格流派：鎏金石材地产画册风、交互式房贷计算器与私人看房预约
 * 包含 4 个可浏览网页：精选房源 (listings)、地标街区 (districts)、月供估算 (mortgage)、预约看房 (viewing)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'listings')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const downPaymentPct = ref(30)
const viewingBooked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'SKYLINE ESTATES',
        nav: [
          { id: 'listings', label: '精选房源' },
          { id: 'districts', label: '核心地段' },
          { id: 'mortgage', label: '贷款估算' },
          { id: 'viewing', label: '预约品鉴' },
        ],
        listings: [
          { name: '陆家嘴云端顶层复式', area: '420 m² · 4室3厅', price: '¥6,800 万' },
          { name: '外滩百年历史花园洋房', area: '360 m² · 独栋带院', price: '¥5,200 万' },
        ],
        districts: ['陆家嘴金融滨江带', '衡复历史风貌保护区', '静安寺核心商圈'],
        viewBtn: viewingBooked.value ? '专属置业顾问已锁定看房时段 ✓' : '预约私人专车看房',
      }
    : {
        brand: 'SKYLINE ESTATES',
        nav: [
          { id: 'listings', label: 'Residences' },
          { id: 'districts', label: 'Districts' },
          { id: 'mortgage', label: 'Calculator' },
          { id: 'viewing', label: 'Private Tour' },
        ],
        listings: [
          { name: 'Tribeca Sky Penthouse', area: '4,500 sq ft · 4 Bed', price: '$9.8M' },
          { name: 'Historic Townhouse & Garden', area: '3,800 sq ft · Private Yard', price: '$7.4M' },
        ],
        districts: ['Waterfront Financial District', 'Historic Heritage Quarter', 'Central Park West'],
        viewBtn: viewingBooked.value ? 'Private Viewing Scheduled ✓' : 'Book Private Chauffeur Tour',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#111214] text-[#F2EDE4]' : 'bg-[#F5F3EE] text-[#1C1B19]']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-xs tracking-widest uppercase" :class="dark ? 'border-amber-700/30' : 'border-stone-300'">
        <button type="button" @click="goPage('listings')" class="font-serif font-bold text-amber-600 cursor-pointer">🏛️ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-2">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 cursor-pointer" :class="page === item.id ? 'bg-amber-600 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'listings'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-5">
        <div v-for="l in copy.listings" :key="l.name" class="border p-6 space-y-3" :class="dark ? 'border-stone-800 bg-[#191A1D]' : 'border-stone-300 bg-white'">
          <div class="text-xs font-mono opacity-65">{{ l.area }}</div>
          <div class="font-serif text-xl font-bold">{{ l.name }}</div>
          <div class="text-lg font-bold text-amber-600">{{ l.price }}</div>
        </div>
      </div>

      <div v-else-if="page === 'districts'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="d in copy.districts" :key="d" class="border p-6 font-serif text-base" :class="dark ? 'border-stone-800 bg-[#191A1D]' : 'border-stone-300 bg-white'">
          📍 {{ d }}
        </div>
      </div>

      <div v-else-if="page === 'mortgage'" class="max-w-lg mx-auto border p-6 space-y-4" :class="dark ? 'border-stone-800 bg-[#191A1D]' : 'border-stone-300 bg-white'">
        <div class="text-sm font-bold">Down Payment: {{ downPaymentPct }}%</div>
        <input v-model.number="downPaymentPct" type="range" min="20" max="70" step="5" class="w-full accent-amber-600 cursor-pointer" />
        <div class="text-xs opacity-75">Est. 30-Year Fixed Monthly: ${{ Math.round((100 - downPaymentPct) * 420) }}/mo</div>
      </div>

      <div v-else class="border p-8 text-center" :class="dark ? 'border-stone-800 bg-[#191A1D]' : 'border-stone-300 bg-white'">
        <button type="button" @click="viewingBooked = true" class="px-6 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer" :class="viewingBooked ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'">
          {{ copy.viewBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
