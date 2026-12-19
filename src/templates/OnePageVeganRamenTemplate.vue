<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #70：新宿深夜素食拉面屋台 (KuroMiso Midnight Vegan Ramen)
 * 特点：深夜炭黑配柚子金与辣红和风美学，单一长页纵向展开 18 小时熬汤工艺、看板拉面加料定制与门店排队状态
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: true, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const extraNori = ref(true)
const chiliLevel = ref<1 | 2 | 3>(2)
const orderConfirmed = ref(false)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#141210] text-[#FAF5EC]' : 'bg-[#FFFBF4] text-[#1C1917]'"
  >
    <header class="px-5 py-3.5 border-b flex items-center justify-between text-xs font-mono" :class="dark ? 'border-stone-800' : 'border-stone-200'">
      <span class="font-bold text-[#FBBF24]">黒味噌 · KUROMISO</span>
      <span>18:00 — 04:00 AM</span>
    </header>

    <!-- 1. Hero -->
    <section class="px-5 py-10 @3xl:px-10 space-y-4">
      <span class="inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest bg-[#EF4444] text-white">
        {{ isZh ? '100% 植物基 · 新宿黄金街' : '100% PLANT-BASED · SHINJUKU' }}
      </span>
      <h1 class="text-3xl @3xl:text-5xl font-black leading-tight">
        {{ isZh ? '十八小时炭火昆布黑味噌，暖透凌晨三点的胃。' : '18-Hour Charred Kelp & Black Miso Broth Until 4 AM.' }}
      </h1>
      <p class="text-sm opacity-80 max-w-xl">
        {{ isZh ? '顺着门店木牌一镜到底浏览：手揉全麦粗面、客制化辣度配料与当前现场等位叫号状态。' : 'One clean vertical menu board—explore our slow-simmered broth, customize noodle toppings inline, and check live counter wait time.' }}
      </p>
    </section>

    <!-- 2. 招牌三款拉面品鉴 -->
    <section class="px-5 py-8 @3xl:px-10 border-t grid gap-3 @md:grid-cols-3" :class="dark ? 'border-stone-800' : 'border-stone-200'">
      <div v-for="bowl in [
        { name: isZh ? '焦香黑蒜油味噌面' : 'Charred Black Garlic Miso', price: '¥1,280', desc: isZh ? '炙烤舞茸菇 + 黑芝麻辣油' : 'Torched maitake & roasted sesame oil' },
        { name: isZh ? '柚子盐味清汤冷面' : 'Yuzu Shio Clear Broth', price: '¥1,150', desc: isZh ? '高知县鲜榨柚子皮配竹笋' : 'Kochi yuzu zest & bamboo shoots' },
        { name: isZh ? '四川风花椒担担素面' : 'Sichuan Sansho Tantanmen', price: '¥1,350', desc: isZh ? '浓厚腰果芝麻酱与植物肉燥' : 'Velvety cashew tare & plant crumble' },
      ]" :key="bowl.name" class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-stone-800 bg-stone-900/70' : 'border-stone-200 bg-white'">
        <div class="flex justify-between font-bold text-sm">
          <span>{{ bowl.name }}</span>
          <span class="text-[#FBBF24] font-mono">{{ bowl.price }}</span>
        </div>
        <p class="text-xs opacity-70">{{ bowl.desc }}</p>
      </div>
    </section>

    <!-- 3. 在线选辣度与加料交互点单 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-4" :class="dark ? 'border-stone-800' : 'border-stone-200'">
      <h2 class="text-base font-bold">{{ isZh ? '食券机预配置（所选辣度与加海苔实时反馈）' : 'Ticket Machine Pre-Config' }}</h2>
      <div class="rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-4 text-xs" :class="dark ? 'border-stone-800 bg-stone-900' : 'border-stone-200 bg-white'">
        <div class="flex items-center gap-2">
          <span class="opacity-70">{{ isZh ? '辣度:' : 'Heat:' }}</span>
          <button v-for="lv in ([1, 2, 3] as const)" :key="lv" type="button" @click="chiliLevel = lv" class="px-2.5 py-1 rounded cursor-pointer font-mono" :class="chiliLevel === lv ? 'bg-[#EF4444] text-white' : 'border opacity-70'">
            {{ '🌶'.repeat(lv) }}
          </button>
        </div>
        <button type="button" @click="extraNori = !extraNori" class="px-3 py-1 rounded border cursor-pointer" :class="extraNori ? 'border-[#FBBF24] text-[#FBBF24]' : 'opacity-65'">
          {{ extraNori ? (isZh ? '✓ 加双倍脆海苔' : '✓ Extra Crispy Nori') : (isZh ? '+ 加双倍脆海苔' : '+ Add Crispy Nori') }}
        </button>
        <button type="button" @click="orderConfirmed = !orderConfirmed" class="rounded-xl px-4 py-2 font-bold cursor-pointer" :class="orderConfirmed ? 'bg-emerald-500 text-white' : 'bg-[#FBBF24] text-black'">
          {{ orderConfirmed ? (isZh ? '✓ 食券 #42 已出票 · 预计等待 4 分钟' : '✓ Ticket #42 Issued · ~4 min wait') : (isZh ? '生成食券取号' : 'Print Ticket') }}
        </button>
      </div>
    </section>
  </div>
</template>
