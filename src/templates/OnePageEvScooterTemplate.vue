<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #77：城市折叠碳纤维电滑板车 (Kinetik Urban Carbon E-Scooter)
 * 特点：工业亮银配安全橙美学，单一纵向页展开 11.8kg 整车参数、省电/运动骑行模式估算与车身配色选配
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: false, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const rideMode = ref<'eco' | 'sport'>('eco')
const colorFinish = ref<'silver' | 'orange' | 'carbon'>('orange')
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#0F172A] text-slate-100' : 'bg-[#F1F5F9] text-[#0F172A]'"
  >
    <header class="px-5 py-3.5 border-b flex items-center justify-between text-xs font-mono" :class="dark ? 'border-slate-800' : 'border-slate-300'">
      <span class="font-black">KINETIK // S1 CARBON</span>
      <span class="text-[#EA580C] font-bold">11.8 KG · 3-SEC FOLD</span>
    </header>

    <!-- 1. Hero -->
    <section class="px-5 py-10 @3xl:px-10 space-y-4">
      <h1 class="text-3xl @3xl:text-5xl font-black tracking-tight">
        {{ isZh ? '轻到能单手拎上地铁的碳纤维城市滑板车。' : 'An 11.8 kg Carbon Commuter Built for Tight City Transfers.' }}
      </h1>
      <p class="text-sm opacity-75 max-w-xl">
        {{ isZh ? '全车东丽 T800 碳纤车架与动能回收刹车。向下滑动一页看全续航实测与配色选装。' : 'Toray T800 monocoque frame + regenerative hub braking. Scroll down cleanly to inspect range telemetry and trims.' }}
      </p>
    </section>

    <!-- 2. 骑行模式实时续航切换 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-4" :class="dark ? 'border-slate-800' : 'border-slate-300'">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-bold">{{ isZh ? '骑行档位续航与极速标定' : 'Live Ride Mode Range Estimator' }}</h2>
        <div class="inline-flex rounded-xl border p-0.5 text-xs" :class="dark ? 'border-slate-800 bg-slate-900' : 'border-slate-300 bg-white'">
          <button type="button" @click="rideMode = 'eco'" class="px-3 py-1 rounded-lg cursor-pointer font-bold" :class="rideMode === 'eco' ? 'bg-[#EA580C] text-white' : ''">
            ECO 20 km/h
          </button>
          <button type="button" @click="rideMode = 'sport'" class="px-3 py-1 rounded-lg cursor-pointer font-bold" :class="rideMode === 'sport' ? 'bg-[#EA580C] text-white' : ''">
            SPORT 32 km/h
          </button>
        </div>
      </div>

      <div class="grid gap-3 @md:grid-cols-3 font-mono">
        <div class="rounded-xl border p-4" :class="dark ? 'border-slate-800 bg-slate-900' : 'border-slate-300 bg-white'">
          <div class="text-[10px] opacity-60">{{ isZh ? '实测城市续航' : 'REAL URBAN RANGE' }}</div>
          <div class="text-2xl font-black text-[#EA580C] mt-1">{{ rideMode === 'eco' ? '45 km' : '31 km' }}</div>
        </div>
        <div class="rounded-xl border p-4" :class="dark ? 'border-slate-800 bg-slate-900' : 'border-slate-300 bg-white'">
          <div class="text-[10px] opacity-60">{{ isZh ? '峰值输出扭矩' : 'PEAK MOTOR POWER' }}</div>
          <div class="text-2xl font-black mt-1">{{ rideMode === 'eco' ? '350 W' : '700 W' }}</div>
        </div>
        <div class="rounded-xl border p-4" :class="dark ? 'border-slate-800 bg-slate-900' : 'border-slate-300 bg-white'">
          <div class="text-[10px] opacity-60">{{ isZh ? '快充耗时' : 'USB-C PD CHARGE' }}</div>
          <div class="text-2xl font-black text-emerald-500 mt-1">1.8 HRS</div>
        </div>
      </div>
    </section>

    <!-- 3. 配色选择与预售总结 -->
    <section class="px-5 py-8 @3xl:px-10 border-t flex flex-wrap justify-between items-center gap-4" :class="dark ? 'border-slate-800' : 'border-slate-300'">
      <div class="flex items-center gap-2 text-xs">
        <span class="font-bold">{{ isZh ? '车架涂装:' : 'Frame Finish:' }}</span>
        <button
          v-for="c in (['silver', 'orange', 'carbon'] as const)"
          :key="c"
          type="button"
          @click="colorFinish = c"
          class="px-3 py-1 rounded-full border uppercase font-mono cursor-pointer"
          :class="colorFinish === c ? 'border-[#EA580C] text-[#EA580C] font-bold' : 'opacity-65'"
        >
          {{ c }}
        </button>
      </div>
      <div class="text-xl font-black font-mono">$1,099 · FREE HELMET INCLUDED</div>
    </section>
  </div>
</template>
