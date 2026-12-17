<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 05：静奢高定极简电商 (Quiet Luxury Editorial)
 * 包含 4 个完整可浏览网页：早秋画册 (collection)、成衣目录 (catalog)、工坊工艺 (atelier)、预约鉴赏 (boutiques)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'collection')
watch(
  () => props.activePage,
  (val) => {
    if (val) page.value = val
  },
)
const goPage = (id: string) => {
  page.value = id
  emit('update:activePage', id)
}

const activeSwatch = ref(0)
const bagCount = ref(1)
const catalogFilter = ref<'all' | 'coats' | 'knitwear'>('all')
const salonCity = ref('Shanghai')
const salonBooked = ref(false)

const swatches = [
  { hex: '#D6CFC2', nameZh: '燕麦米', nameEn: 'Oatmeal' },
  { hex: '#5C4D42', nameZh: '深琥珀', nameEn: 'Espresso' },
  { hex: '#232629', nameZh: '曜石黑', nameEn: 'Obsidian' },
]

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'MAISON LUMIÈRE',
        nav: [
          { id: 'collection', label: '早秋画册' },
          { id: 'catalog', label: '成衣目录' },
          { id: 'atelier', label: '工坊工艺' },
          { id: 'boutiques', label: '预约鉴赏' },
        ],
        bag: '购物袋',
        eyebrow: 'AUTUMN / WINTER CAPSULE',
        title: '以静谧针织，重塑当代轮廓',
        desc: '甄选内蒙古阿尔巴斯山羊绒，由工坊匠人历经 48 小时手工精梳与无缝编织，呈现如呼吸般轻盈的贴肤触感。',
        productName: '双面羊绒廓形大衣 No.07',
        price: '¥ 12,800',
        addToBag: '加入购物袋',
        colorLabel: '精选色泽',
        pillars: ['可追溯原产牧场', '48 小时手工精梳', '终身免费护理'],
        catalogItems: [
          { cat: 'coats', name: '双面羊绒廓形大衣 No.07', price: '¥ 12,800', tone: '#D6CFC2' },
          { cat: 'knitwear', name: '高领无缝山羊绒衫 No.11', price: '¥ 5,600', tone: '#5C4D42' },
          { cat: 'coats', name: '驼绒系带长风衣 No.14', price: '¥ 14,200', tone: '#8C7A6B' },
          { cat: 'knitwear', name: '罗纹羊绒开衫 No.19', price: '¥ 6,400', tone: '#232629' },
        ],
        atelierSteps: [
          { step: '01 · 甄选绒毛', detail: '仅采撷直径 14.5 微米以下的小山羊肩部软绒。' },
          { step: '02 · 山泉洗绒', detail: '采用天然软水三次低温漂洗，保留纤维自然油脂光泽。' },
          { step: '03 · 手工缝盘', detail: '米兰版师立体剪裁，每英寸 18 针精密手工暗缝。' },
        ],
        salonTitle: '预约私人沙龙试穿体验',
        salonBtn: salonBooked.value ? '私人沙龙已确认预约 ✓' : '提交预约申请',
      }
    : {
        brand: 'MAISON LUMIÈRE',
        nav: [
          { id: 'collection', label: 'Lookbook' },
          { id: 'catalog', label: 'Catalog' },
          { id: 'atelier', label: 'Atelier' },
          { id: 'boutiques', label: 'Salon' },
        ],
        bag: 'Bag',
        eyebrow: 'AUTUMN / WINTER CAPSULE',
        title: 'Sculpted Silhouettes in Whisper-Soft Cashmere',
        desc: 'Ethically sourced Alashan cashmere, combed and hand-finished over 48 hours for weightless warmth and timeless drape.',
        productName: 'Double-Faced Wool Overcoat No.07',
        price: '$ 1,850',
        addToBag: 'Add to Bag',
        colorLabel: 'Curated Shade',
        pillars: ['Traceable Pastures', '48-Hour Hand Combing', 'Lifetime Care'],
        catalogItems: [
          { cat: 'coats', name: 'Double-Faced Overcoat No.07', price: '$ 1,850', tone: '#D6CFC2' },
          { cat: 'knitwear', name: 'Seamless Turtleneck No.11', price: '$ 790', tone: '#5C4D42' },
          { cat: 'coats', name: 'Belted Camel Trench No.14', price: '$ 2,100', tone: '#8C7A6B' },
          { cat: 'knitwear', name: 'Ribbed Cashmere Cardigan No.19', price: '$ 890', tone: '#232629' },
        ],
        atelierSteps: [
          { step: '01 · Fiber Selection', detail: 'Only 14.5-micron undercoat fibers harvested during spring molting.' },
          { step: '02 · Alpine Washing', detail: 'Rinsed three times in soft spring water to preserve natural luster.' },
          { step: '03 · Milanese Linking', detail: 'Hand-linked at 18 stitches per inch for invisible interior seams.' },
        ],
        salonTitle: 'Book a Private Salon Fitting',
        salonBtn: salonBooked.value ? 'Private Appointment Confirmed ✓' : 'Request Appointment',
      },
)

const filteredCatalog = computed(() =>
  catalogFilter.value === 'all'
    ? copy.value.catalogItems
    : copy.value.catalogItems.filter((i) => i.cat === catalogFilter.value),
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[580px] w-full p-5 @xl:p-7 @3xl:p-10 @5xl:p-12 transition-colors duration-300',
      dark ? 'bg-[#141210] text-[#F5EFE6]' : 'bg-[#FAF7F2] text-[#1D1916]',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-8">
      <!-- 顶部优雅导航 -->
      <header
        class="flex flex-wrap items-center justify-between gap-3 border-b pb-4 text-[11px] @3xl:text-xs tracking-[0.18em] uppercase"
        :class="dark ? 'border-stone-800' : 'border-stone-200'"
      >
        <button type="button" @click="goPage('collection')" class="text-sm @3xl:text-base font-serif tracking-[0.24em] cursor-pointer">
          {{ copy.brand }}
        </button>
        <nav class="flex flex-wrap gap-3 @3xl:gap-5">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="transition-opacity cursor-pointer"
            :class="page === item.id ? 'opacity-100 underline underline-offset-8' : 'opacity-60 hover:opacity-100'"
          >
            {{ item.label }}
          </button>
        </nav>
        <span class="opacity-80 whitespace-nowrap">{{ copy.bag }} ({{ bagCount }})</span>
      </header>

      <!-- 页面 1：早秋画册 -->
      <div v-if="page === 'collection'" class="space-y-8">
        <div class="grid grid-cols-1 gap-7 @3xl:gap-10 @3xl:grid-cols-12 @3xl:items-center">
          <div class="@3xl:col-span-6 space-y-5 order-2 @3xl:order-1">
            <span class="block text-[10px] @3xl:text-[11px] tracking-[0.28em] uppercase opacity-60">{{ copy.eyebrow }}</span>
            <h1 class="font-serif text-2xl @xl:text-3xl @3xl:text-4xl @5xl:text-5xl font-normal leading-[1.15] tracking-tight">{{ copy.title }}</h1>
            <p class="text-xs @3xl:text-sm leading-relaxed opacity-75">{{ copy.desc }}</p>

            <div class="pt-2 space-y-4 border-t" :class="dark ? 'border-stone-800' : 'border-stone-200'">
              <div class="flex flex-wrap items-baseline justify-between gap-2 pt-3">
                <span class="font-serif text-base @3xl:text-lg">{{ copy.productName }}</span>
                <span class="text-sm tracking-widest">{{ copy.price }}</span>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                  <span class="text-xs opacity-60">{{ copy.colorLabel }}:</span>
                  <button
                    v-for="(swatch, idx) in swatches"
                    :key="swatch.hex"
                    type="button"
                    @click="activeSwatch = idx"
                    class="h-6 w-6 rounded-full border transition-transform cursor-pointer"
                    :class="activeSwatch === idx ? 'scale-125 ring-2 ring-offset-2 ring-stone-400' : 'opacity-80'"
                    :style="{ backgroundColor: swatch.hex }"
                  />
                </div>
                <button
                  type="button"
                  @click="bagCount++"
                  class="w-full @xl:w-auto border px-6 py-2.5 text-xs tracking-[0.2em] uppercase transition-colors cursor-pointer"
                  :class="dark ? 'border-[#F5EFE6] bg-[#F5EFE6] text-[#141210] hover:bg-transparent hover:text-[#F5EFE6]' : 'border-[#1D1916] bg-[#1D1916] text-[#FAF7F2] hover:bg-transparent hover:text-[#1D1916]'"
                >
                  {{ copy.addToBag }}
                </button>
              </div>
            </div>
          </div>

          <div class="@3xl:col-span-6 order-1 @3xl:order-2">
            <div class="aspect-[4/3] w-full rounded-sm border p-5 @3xl:p-8 flex flex-col justify-between transition-colors duration-500" :style="{ backgroundColor: swatches[activeSwatch].hex }" :class="dark ? 'border-stone-700' : 'border-stone-300'">
              <div class="flex justify-between text-[10px] tracking-[0.22em] uppercase text-white/90 mix-blend-difference">
                <span>LOOKBOOK · 07</span>
                <span>{{ locale === 'zh-CN' ? swatches[activeSwatch].nameZh : swatches[activeSwatch].nameEn }}</span>
              </div>
              <div class="mx-auto my-auto h-24 w-20 @3xl:h-32 @3xl:w-24 rounded-t-full border border-white/40 bg-white/15 backdrop-blur-sm" />
              <div class="text-right text-[10px] tracking-[0.22em] uppercase text-white/90 mix-blend-difference">100% ALASHAN CASHMERE</div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4 border-t pt-6 text-center text-xs tracking-[0.15em] uppercase opacity-75" :class="dark ? 'border-stone-800' : 'border-stone-200'">
          <div v-for="p in copy.pillars" :key="p">{{ p }}</div>
        </div>
      </div>

      <!-- 页面 2：成衣目录 -->
      <div v-else-if="page === 'catalog'" class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="font-serif text-2xl">{{ copy.nav[1].label }}</h2>
          <div class="flex gap-2 text-xs uppercase tracking-widest">
            <button v-for="cat in (['all', 'coats', 'knitwear'] as const)" :key="cat" type="button" @click="catalogFilter = cat" class="border px-3 py-1 cursor-pointer" :class="[dark ? 'border-stone-700' : 'border-stone-300', catalogFilter === cat ? (dark ? 'bg-[#F5EFE6] text-[#141210]' : 'bg-[#1D1916] text-white') : '']">
              {{ cat }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-2 @4xl:grid-cols-4 gap-4">
          <div v-for="item in filteredCatalog" :key="item.name" class="border p-4 flex flex-col justify-between gap-4" :class="dark ? 'border-stone-800' : 'border-stone-200 bg-white/60'">
            <div class="h-32 w-full rounded-sm" :style="{ backgroundColor: item.tone }" />
            <div class="space-y-1">
              <div class="font-serif text-sm">{{ item.name }}</div>
              <div class="text-xs opacity-70">{{ item.price }}</div>
            </div>
            <button type="button" @click="bagCount++" class="w-full border py-2 text-[11px] tracking-[0.2em] uppercase cursor-pointer hover:opacity-80" :class="dark ? 'border-stone-700' : 'border-stone-300'">
              {{ copy.addToBag }}
            </button>
          </div>
        </div>
      </div>

      <!-- 页面 3：工坊工艺 -->
      <div v-else-if="page === 'atelier'" class="space-y-6">
        <h2 class="font-serif text-2xl @3xl:text-3xl">{{ copy.nav[2].label }}</h2>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-5">
          <div v-for="st in copy.atelierSteps" :key="st.step" class="border p-6 space-y-3" :class="dark ? 'border-stone-800' : 'border-stone-200 bg-white/60'">
            <div class="text-xs tracking-[0.2em] uppercase opacity-60">{{ st.step }}</div>
            <p class="text-sm leading-relaxed opacity-85">{{ st.detail }}</p>
          </div>
        </div>
      </div>

      <!-- 页面 4：预约私人沙龙 -->
      <div v-else class="max-w-xl mx-auto border p-6 @3xl:p-8 space-y-5" :class="dark ? 'border-stone-800' : 'border-stone-200 bg-white/60'">
        <h2 class="font-serif text-2xl">{{ copy.salonTitle }}</h2>
        <div class="flex flex-wrap gap-2">
          <button v-for="city in ['Shanghai', 'Paris', 'Tokyo', 'London']" :key="city" type="button" @click="salonCity = city; salonBooked = false" class="border px-4 py-2 text-xs tracking-[0.18em] uppercase cursor-pointer" :class="salonCity === city ? (dark ? 'bg-[#F5EFE6] text-[#141210]' : 'bg-[#1D1916] text-white') : (dark ? 'border-stone-700' : 'border-stone-300')">
            {{ city }}
          </button>
        </div>
        <button type="button" @click="salonBooked = true" class="w-full border py-3 text-xs tracking-[0.22em] uppercase cursor-pointer" :class="dark ? 'border-[#F5EFE6] bg-[#F5EFE6] text-[#141210]' : 'border-[#1D1916] bg-[#1D1916] text-white'">
          {{ copy.salonBtn }} · {{ salonCity }}
        </button>
      </div>
    </div>
  </div>
</template>
