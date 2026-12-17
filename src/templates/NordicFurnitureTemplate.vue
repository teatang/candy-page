<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 13：北欧原木极简家居 (NORDVIK LIVING)
 * 风格流派：斯堪的纳维亚温润桦木色、柔和大地肌理、Hygge 舒适家居电商
 * 包含 4 个可浏览网页：客厅空间 (living)、单品目录 (catalog)、材质工艺 (materials)、展厅预约 (showroom)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'living')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const woodTone = ref(0)
const cart = ref(1)
const showroomBooked = ref(false)

const woods = [
  { nameZh: '白蜡原木', nameEn: 'White Ash', color: '#E2D4C0' },
  { nameZh: '烟熏橡木', nameEn: 'Smoked Oak', color: '#8D735B' },
]

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'NORDVIK · 北欧家居',
        nav: [
          { id: 'living', label: '空间灵感' },
          { id: 'catalog', label: '单品目录' },
          { id: 'materials', label: '原木材质' },
          { id: 'showroom', label: '展厅预约' },
        ],
        title: '把斯堪的纳维亚的午后阳光，搬进日常客厅',
        desc: '采用 FSC 认证北欧白蜡木与天然亚麻织物，榫卯稳固结构陪伴家庭走过数十年。',
        cta: '浏览精选家具',
        items: [
          { name: 'FJORD 弧形单人扶手椅', price: '¥3,680', tag: '白蜡木 × 亚麻' },
          { name: 'SOLVANG 实木长餐桌', price: '¥6,400', tag: '可容纳 6-8 人' },
          { name: 'LUNA 磨砂玻璃落地灯', price: '¥1,580', tag: '2700K 暖光' },
        ],
        craft: ['100% FSC 可持续森林原木', '零甲醛植物蜂蜡涂装', '10 年结构质保服务'],
        showroomBtn: showroomBooked.value ? '已预约哥本哈根展厅 ✓' : '预约线下体验展厅',
      }
    : {
        brand: 'NORDVIK LIVING',
        nav: [
          { id: 'living', label: 'Living' },
          { id: 'catalog', label: 'Catalog' },
          { id: 'materials', label: 'Materials' },
          { id: 'showroom', label: 'Showroom' },
        ],
        title: 'Scandinavian Warmth Crafted for Quiet Everyday Living',
        desc: 'FSC-certified Nordic ash and unbleached Belgian linen built with joinery meant to last generations.',
        cta: 'Explore Collection',
        items: [
          { name: 'FJORD Lounge Chair', price: '$520', tag: 'White Ash × Linen' },
          { name: 'SOLVANG Dining Table', price: '$940', tag: 'Seats 6–8' },
          { name: 'LUNA Frosted Floor Lamp', price: '$230', tag: '2700K Warm Glow' },
        ],
        craft: ['100% FSC Certified Timber', 'Zero-VOC Plant Beeswax Finish', '10-Year Structural Warranty'],
        showroomBtn: showroomBooked.value ? 'Showroom Visit Confirmed ✓' : 'Book Showroom Visit',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#1C1A17] text-[#F2EDE6]' : 'bg-[#F8F5F0] text-[#2D2926]']">
    <div class="mx-auto max-w-5xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-stone-800' : 'border-stone-200'">
        <button type="button" @click="goPage('living')" class="text-sm font-semibold tracking-widest cursor-pointer">{{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? (dark ? 'bg-[#E2D4C0] text-[#1C1A17] font-semibold' : 'bg-[#2D2926] text-white') : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span class="text-xs font-medium">Bag ({{ cart }})</span>
      </header>

      <div v-if="page === 'living'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-8 @3xl:items-center">
        <div class="@3xl:col-span-6 space-y-4">
          <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl font-semibold leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed">{{ copy.desc }}</p>
          <div class="flex items-center gap-3 pt-1">
            <button v-for="(w, idx) in woods" :key="w.color" type="button" @click="woodTone = idx" class="h-6 w-6 rounded-full border cursor-pointer" :class="woodTone === idx ? 'ring-2 ring-offset-2 ring-stone-400' : ''" :style="{ backgroundColor: w.color }" />
            <span class="text-xs opacity-70">{{ locale === 'zh-CN' ? woods[woodTone].nameZh : woods[woodTone].nameEn }}</span>
          </div>
          <button type="button" @click="goPage('catalog')" class="rounded-full px-6 py-2.5 text-xs font-semibold cursor-pointer" :class="dark ? 'bg-[#E2D4C0] text-[#1C1A17]' : 'bg-[#2D2926] text-white'">
            {{ copy.cta }} →
          </button>
        </div>
        <div class="@3xl:col-span-6 rounded-3xl p-8 aspect-[4/3] flex flex-col justify-between transition-colors" :style="{ backgroundColor: woods[woodTone].color }">
          <span class="text-xs font-semibold text-stone-900">NORDIC HYGGE · 2026</span>
          <div class="mx-auto h-24 w-32 rounded-t-3xl border-2 border-stone-800/30 bg-white/30" />
          <span class="text-right text-xs text-stone-900">DESIGNED IN COPENHAGEN</span>
        </div>
      </div>

      <div v-else-if="page === 'catalog'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="item in copy.items" :key="item.name" class="rounded-2xl border p-5 flex flex-col justify-between gap-4" :class="dark ? 'border-stone-800 bg-stone-900/50' : 'border-stone-200 bg-white'">
          <div>
            <span class="text-[11px] opacity-60">{{ item.tag }}</span>
            <div class="mt-1 text-base font-semibold">{{ item.name }}</div>
            <div class="mt-2 text-lg font-bold">{{ item.price }}</div>
          </div>
          <button type="button" @click="cart++" class="w-full rounded-full py-2 text-xs font-semibold cursor-pointer" :class="dark ? 'bg-[#E2D4C0] text-[#1C1A17]' : 'bg-[#2D2926] text-white'">
            + Add to Bag
          </button>
        </div>
      </div>

      <div v-else-if="page === 'materials'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="(c, i) in copy.craft" :key="c" class="rounded-2xl border p-6 space-y-2" :class="dark ? 'border-stone-800 bg-stone-900/50' : 'border-stone-200 bg-white'">
          <div class="text-xs font-mono opacity-60">0{{ i + 1 }}</div>
          <div class="text-sm font-semibold">{{ c }}</div>
        </div>
      </div>

      <div v-else class="max-w-lg mx-auto rounded-3xl border p-8 text-center space-y-4" :class="dark ? 'border-stone-800 bg-stone-900/50' : 'border-stone-200 bg-white'">
        <h2 class="text-xl font-semibold">Copenhagen & Shanghai Flagship</h2>
        <button type="button" @click="showroomBooked = true" class="rounded-full px-6 py-2.5 text-xs font-semibold cursor-pointer" :class="showroomBooked ? 'bg-emerald-600 text-white' : dark ? 'bg-[#E2D4C0] text-[#1C1A17]' : 'bg-[#2D2926] text-white'">
          {{ copy.showroomBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
