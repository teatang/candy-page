<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 30：第三波精品咖啡烘焙厂 (MONO ROASTERS)
 * 风格流派：工业极简牛皮纸标签溯源风、单品豆风味雷达与冲煮参数
 * 包含 4 个可浏览网页：产区豆单 (origins)、烘焙曲线 (roast)、冲煮指南 (brew)、订阅寄送 (subscribe)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'origins')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const grind = ref<'V60' | 'ESPRESSO'>('V60')
const subBag = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'MONO ROASTERS',
        nav: [
          { id: 'origins', label: '产区豆单' },
          { id: 'roast', label: '烘焙曲线' },
          { id: 'brew', label: '冲煮指南' },
          { id: 'subscribe', label: '新鲜订阅' },
        ],
        beans: [
          { lot: 'LOT #26-01', origin: '巴拿马 · 波奎特瑰夏', notes: '佛手柑 · 白桃 · 茉莉花', price: '¥198 / 200g' },
          { lot: 'LOT #26-04', origin: '埃塞 · 古吉厌氧日晒', notes: '蓝莓果酱 · 可可 · 甜橙', price: '¥128 / 200g' },
        ],
        roastSpec: '浅中度烘焙 (Agtron #72) · 一爆后 55 秒出豆 · 保留高甜感花果酸质',
        brewRecipe: {
          V60: '粉水比 1:15 · 16g 粉 / 240ml 水 · 92°C · 总时长 2:15',
          ESPRESSO: '18g 粉 / 38g 液重 · 93°C · 9 Bar · 萃取 28 秒',
        },
        subBtn: subBag.value ? '已加入双周新鲜烘焙订阅 ✓' : '订阅每两周现烘直邮',
      }
    : {
        brand: 'MONO ROASTERS',
        nav: [
          { id: 'origins', label: 'Origins' },
          { id: 'roast', label: 'Roast Curve' },
          { id: 'brew', label: 'Brew Guide' },
          { id: 'subscribe', label: 'Subscribe' },
        ],
        beans: [
          { lot: 'LOT #26-01', origin: 'Panama · Boquete Geisha', notes: 'Bergamot · White Peach · Jasmine', price: '$28 / 200g' },
          { lot: 'LOT #26-04', origin: 'Ethiopia · Guji Anaerobic', notes: 'Blueberry Jam · Cacao · Sweet Orange', price: '$18 / 200g' },
        ],
        roastSpec: 'Light-Medium (Agtron #72) · 55s development post first crack for vibrant clarity',
        brewRecipe: {
          V60: 'Ratio 1:15 · 16g coffee / 240ml water · 92°C · 2:15 total',
          ESPRESSO: '18g in / 38g out · 93°C · 9 Bar · 28s pull',
        },
        subBtn: subBag.value ? 'Bi-Weekly Fresh Roast Subscribed ✓' : 'Subscribe to Bi-Weekly Roasts',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#141413] text-[#EFECE6]' : 'bg-[#EAE4D7] text-[#1F1E1C]']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-xs" :class="dark ? 'border-stone-800' : 'border-stone-400'">
        <button type="button" @click="goPage('origins')" class="font-bold tracking-widest cursor-pointer">☕ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 uppercase cursor-pointer" :class="page === item.id ? (dark ? 'bg-[#EFECE6] text-[#141413] font-bold' : 'bg-[#1F1E1C] text-[#EAE4D7] font-bold') : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'origins'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="b in copy.beans" :key="b.lot" class="border p-5 space-y-3" :class="dark ? 'border-stone-700 bg-stone-900/60' : 'border-stone-400 bg-[#F7F3EA]'">
          <div class="text-[11px] opacity-65">{{ b.lot }}</div>
          <div class="text-lg font-bold font-sans">{{ b.origin }}</div>
          <div class="text-xs opacity-80">{{ b.notes }}</div>
          <div class="pt-2 flex justify-between items-center border-t" :class="dark ? 'border-stone-800' : 'border-stone-300'">
            <span class="font-bold">{{ b.price }}</span>
            <button type="button" @click="goPage('brew')" class="underline text-xs cursor-pointer">BREW →</button>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'roast'" class="border p-6 space-y-3" :class="dark ? 'border-stone-700 bg-stone-900/60' : 'border-stone-400 bg-[#F7F3EA]'">
        <div class="text-xs opacity-65">ROAST LOG // Loring S15 Falcon</div>
        <div class="text-sm font-sans font-semibold">{{ copy.roastSpec }}</div>
      </div>

      <div v-else-if="page === 'brew'" class="border p-6 space-y-4" :class="dark ? 'border-stone-700 bg-stone-900/60' : 'border-stone-400 bg-[#F7F3EA]'">
        <div class="flex gap-2">
          <button v-for="g in (['V60', 'ESPRESSO'] as const)" :key="g" type="button" @click="grind = g" class="border px-3 py-1 text-xs font-bold cursor-pointer" :class="grind === g ? (dark ? 'bg-white text-black' : 'bg-black text-white') : 'border-current/30'">
            {{ g }}
          </button>
        </div>
        <div class="text-sm font-bold">{{ copy.brewRecipe[grind] }}</div>
      </div>

      <div v-else class="border p-8 text-center space-y-4" :class="dark ? 'border-stone-700 bg-stone-900/60' : 'border-stone-400 bg-[#F7F3EA]'">
        <button type="button" @click="subBag = true" class="px-6 py-3 text-xs font-bold uppercase cursor-pointer" :class="subBag ? 'bg-emerald-600 text-white' : dark ? 'bg-[#EFECE6] text-black' : 'bg-[#1F1E1C] text-white'">
          {{ copy.subBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
