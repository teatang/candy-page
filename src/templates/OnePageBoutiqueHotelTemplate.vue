<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #76：冰岛黑沙滩温泉秘境酒店 (Vík Basalt Thermal Sanctuary)
 * 特点：火山玄武岩与冰川地热蓝绿美学，单页顺滑展示套房建筑、地热池实时水温、极光指数预报与房态查询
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
const guests = ref(2)
const checkedAvail = ref(false)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-serif"
    :class="dark ? 'bg-[#121619] text-[#E2E8F0]' : 'bg-[#F3F6F8] text-[#121619]'"
  >
    <header class="px-5 py-4 border-b flex items-center justify-between text-xs font-sans tracking-widest" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <span class="font-bold">VÍK BASALT · ICELAND</span>
      <span class="text-[#2DD4BF] font-mono">KP 5.2 AURORA TONIGHT</span>
    </header>

    <!-- 1. Hero -->
    <section class="px-5 py-12 @3xl:px-10 space-y-4">
      <h1 class="text-3xl @3xl:text-5xl font-light leading-tight">
        {{ isZh ? '卧于黑沙滩尽头，在 40°C 冰川地热中仰望极光。' : 'Soak in 40°C Basalt Lagoons Under Arctic Aurora Skies.' }}
      </h1>
      <p class="text-sm font-sans opacity-75 max-w-2xl">
        {{ isZh ? '整座酒店仅设 14 栋海景石屋。沿此单页纵览地热温浴指标、季节餐饮与今晚套房空房确认。' : 'Only 14 oceanfront basalt villas. Scroll continuously through lagoon temperatures, foraging table, and instant suite checks.' }}
      </p>
    </section>

    <!-- 2. 温泉池与北欧料理实时状态 -->
    <section class="px-5 py-8 @3xl:px-10 border-t grid gap-4 @md:grid-cols-3 font-sans" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="rounded-2xl border p-4 space-y-1" :class="dark ? 'border-slate-800 bg-[#1A2024]' : 'border-slate-200 bg-white'">
        <div class="text-xs opacity-60">{{ isZh ? '海岬主温泉池' : 'Cliff Geothermal Pool' }}</div>
        <div class="text-2xl font-bold font-mono text-[#2DD4BF]">40.5°C</div>
      </div>
      <div class="rounded-2xl border p-4 space-y-1" :class="dark ? 'border-slate-800 bg-[#1A2024]' : 'border-slate-200 bg-white'">
        <div class="text-xs opacity-60">{{ isZh ? '冰海冷水浴缸' : 'North Atlantic Plunge' }}</div>
        <div class="text-2xl font-bold font-mono text-sky-400">4.2°C</div>
      </div>
      <div class="rounded-2xl border p-4 space-y-1" :class="dark ? 'border-slate-800 bg-[#1A2024]' : 'border-slate-200 bg-white'">
        <div class="text-xs opacity-60">{{ isZh ? '极光观星警报' : 'Wake-up Aurora Bell' }}</div>
        <div class="text-2xl font-bold font-mono text-emerald-400">ACTIVE</div>
      </div>
    </section>

    <!-- 3. 套房空房快速确认条 -->
    <section class="px-5 py-8 @3xl:px-10 border-t font-sans" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4" :class="dark ? 'border-slate-800 bg-[#1A2024]' : 'border-slate-200 bg-white'">
        <div class="flex items-center gap-3 text-xs">
          <span class="font-bold">{{ isZh ? '入住人数:' : 'Guests:' }}</span>
          <button v-for="n in [1, 2, 4]" :key="n" type="button" @click="guests = n" class="px-3 py-1 rounded-lg border cursor-pointer font-mono" :class="guests === n ? 'border-[#2DD4BF] text-[#2DD4BF]' : 'opacity-65'">
            {{ n }}
          </button>
        </div>
        <button
          type="button"
          @click="checkedAvail = true"
          class="rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer"
          :class="checkedAvail ? 'bg-emerald-500 text-white' : 'bg-[#2DD4BF] text-slate-950'"
        >
          {{ checkedAvail ? (isZh ? `✓ 为 ${guests} 位宾客锁定海崖套房 (¥4,200/晚)` : `✓ Ocean Villa Available for ${guests} ($590/nt)`) : (isZh ? '查询本周末套房余量' : 'Check Weekend Villa Availability') }}
        </button>
      </div>
    </section>
  </div>
</template>
