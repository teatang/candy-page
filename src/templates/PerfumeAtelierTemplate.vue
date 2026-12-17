<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 39：巴黎沙龙小众香水工坊 (ATELIER SILLAGE)
 * 风格流派：法式香氛诗意极简风、香调金字塔与定制瓶身刻字
 * 包含 4 个可浏览网页：香水系列 (scents)、香调金字塔 (notes)、试香礼盒 (discovery)、定制刻字 (engrave)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'scents')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const bottleSize = ref<'50ml' | '100ml'>('50ml')
const monogram = ref('S.L.')
const bagCount = ref(0)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'ATELIER SILLAGE',
        nav: [
          { id: 'scents', label: '沙龙香氛' },
          { id: 'notes', label: '香调层次' },
          { id: 'discovery', label: '试香礼盒' },
          { id: 'engrave', label: '瓶身刻字' },
        ],
        title: 'No.09 · 暴雨后的雪松与无花果叶',
        desc: '格拉斯手工冷萃萃取，前调微苦青涩，尾调留下温柔干燥木质余韵。',
        notes: [
          { tier: '前调 Top', val: '无花果叶 · 佛手柑' },
          { tier: '中调 Heart', val: '白鸢尾根 · 潮湿泥土' },
          { tier: '尾调 Base', val: '弗吉尼亚雪松 · 白麝香' },
        ],
        discoveryNote: '包含 6 支 × 2ml 经典香水小样，附赠正装满减抵扣券。',
      }
    : {
        brand: 'ATELIER SILLAGE',
        nav: [
          { id: 'scents', label: 'Fragrances' },
          { id: 'notes', label: 'Olfactory Notes' },
          { id: 'discovery', label: 'Discovery Set' },
          { id: 'engrave', label: 'Engraving' },
        ],
        title: 'No.09 · Rain-Soaked Fig Leaf & Cedarwood',
        desc: 'Cold-macerated in Grasse. Opens crisp and verdant before settling into warm dry cedar.',
        notes: [
          { tier: 'Top Notes', val: 'Green Fig Leaf · Bergamot' },
          { tier: 'Heart Notes', val: 'Orris Root · Petrichor' },
          { tier: 'Base Notes', val: 'Virginia Cedar · White Musk' },
        ],
        discoveryNote: 'Includes 6 × 2ml glass vials with a full-bottle credit voucher.',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#171316] text-[#F5EFEA]' : 'bg-[#FBF8F6] text-[#261E22]']">
    <div class="mx-auto max-w-5xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-xs tracking-[0.2em] uppercase" :class="dark ? 'border-rose-900/30' : 'border-stone-200'">
        <button type="button" @click="goPage('scents')" class="font-serif font-bold cursor-pointer">{{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-2">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 cursor-pointer" :class="page === item.id ? 'underline underline-offset-8 font-bold' : 'opacity-65 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span>({{ bagCount }})</span>
      </header>

      <div v-if="page === 'scents'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-8 @3xl:items-center">
        <div class="@3xl:col-span-7 space-y-4">
          <h1 class="font-serif text-2xl @xl:text-4xl leading-snug">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed">{{ copy.desc }}</p>
          <div class="flex flex-wrap items-center gap-3">
            <button v-for="sz in (['50ml', '100ml'] as const)" :key="sz" type="button" @click="bottleSize = sz" class="border px-4 py-1.5 text-xs cursor-pointer" :class="bottleSize === sz ? (dark ? 'border-white bg-white text-black' : 'border-black bg-black text-white') : (dark ? 'border-stone-700' : 'border-stone-300')">
              {{ sz }}
            </button>
            <button type="button" @click="bagCount++" class="border px-5 py-1.5 text-xs uppercase tracking-widest cursor-pointer" :class="dark ? 'border-rose-300 text-rose-200' : 'border-black'">
              + Bag ({{ bottleSize === '50ml' ? '$165' : '$240' }})
            </button>
          </div>
        </div>
        <div class="@3xl:col-span-5 flex justify-center">
          <div class="h-52 w-36 rounded-t-3xl border flex flex-col items-center justify-center p-4 text-center" :class="dark ? 'border-stone-700 bg-white/5' : 'border-stone-300 bg-white shadow-sm'">
            <span class="font-serif text-xs tracking-widest">NO. 09</span>
            <span class="mt-2 font-mono text-[10px] opacity-60">{{ monogram }}</span>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'notes'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="n in copy.notes" :key="n.tier" class="border p-5 space-y-2" :class="dark ? 'border-stone-800' : 'border-stone-200 bg-white'">
          <div class="text-xs uppercase tracking-widest opacity-60">{{ n.tier }}</div>
          <div class="font-serif text-base">{{ n.val }}</div>
        </div>
      </div>

      <div v-else-if="page === 'discovery'" class="border p-6 text-center space-y-3" :class="dark ? 'border-stone-800' : 'border-stone-200 bg-white'">
        <p class="font-serif text-base">{{ copy.discoveryNote }}</p>
        <button type="button" @click="bagCount++" class="border px-5 py-2 text-xs uppercase tracking-widest cursor-pointer" :class="dark ? 'border-white' : 'border-black'">
          + Add Discovery Set ($38)
        </button>
      </div>

      <div v-else class="max-w-md mx-auto border p-6 space-y-3 text-center" :class="dark ? 'border-stone-800' : 'border-stone-200 bg-white'">
        <input v-model="monogram" maxlength="6" class="w-full border px-3 py-2 text-center font-serif text-lg bg-transparent outline-none" :class="dark ? 'border-stone-700' : 'border-stone-300'" />
        <div class="text-xs opacity-65">Preview Bottle Engraving: {{ monogram }}</div>
      </div>
    </div>
  </div>
</template>
