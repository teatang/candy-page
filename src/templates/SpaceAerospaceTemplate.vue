<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 34：商业航天发射任务中心 (ASTRA ORBITAL)
 * 风格流派：航天任务控制台风、等宽遥测读数、轨道窗口与直播状态
 * 包含 4 个可浏览网页：发射遥测 (telemetry)、火箭载荷 (vehicles)、轨道窗口 (windows)、任务直播 (live)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'telemetry')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const stage = ref<'MECO' | 'SECO' | 'ORBIT'>('MECO')
const holdLaunch = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'ASTRA // ORBITAL',
        nav: [
          { id: 'telemetry', label: '发射遥测' },
          { id: 'vehicles', label: '火箭载荷' },
          { id: 'windows', label: '发射窗口' },
          { id: 'live', label: '任务直播' },
        ],
        mission: 'MISSION A-19 · 太阳同步轨道部署',
        stages: {
          MECO: { alt: '68.4 km', vel: '7,420 km/h', fuel: '42%' },
          SECO: { alt: '412.0 km', vel: '27,600 km/h', fuel: '14%' },
          ORBIT: { alt: '550.2 km', vel: '27,840 km/h', fuel: '6%' },
        },
        vehicles: [
          { name: 'Astra-9 可回收重型', payload: '22,800 kg (LEO)', reuse: '第 14 次复飞' },
          { name: 'Nova-Light 小型星箭', payload: '1,400 kg (SSO)', reuse: '快速响应 48h' },
        ],
        windows: ['DEC 22 · 04:15 UTC · 酒泉 4 号工位', 'JAN 08 · 11:40 UTC · 文昌商业工位'],
        holdBtn: holdLaunch.value ? '任务已进入 HOLD 暂停检查 ❚❚' : '切换为发射前 HOLD 自检',
      }
    : {
        brand: 'ASTRA // ORBITAL',
        nav: [
          { id: 'telemetry', label: 'Telemetry' },
          { id: 'vehicles', label: 'Vehicles' },
          { id: 'windows', label: 'Windows' },
          { id: 'live', label: 'Live Feed' },
        ],
        mission: 'MISSION A-19 · SUN-SYNCHRONOUS ORBIT',
        stages: {
          MECO: { alt: '68.4 km', vel: '7,420 km/h', fuel: '42%' },
          SECO: { alt: '412.0 km', vel: '27,600 km/h', fuel: '14%' },
          ORBIT: { alt: '550.2 km', vel: '27,840 km/h', fuel: '6%' },
        },
        vehicles: [
          { name: 'Astra-9 Reusable Heavy', payload: '22,800 kg (LEO)', reuse: 'Booster Flight #14' },
          { name: 'Nova-Light Micro Launcher', payload: '1,400 kg (SSO)', reuse: '48h Rapid Turnaround' },
        ],
        windows: ['DEC 22 · 04:15 UTC · Pad 4A', 'JAN 08 · 11:40 UTC · Coastal Pad B'],
        holdBtn: holdLaunch.value ? 'COUNTDOWN ON HOLD ❚❚' : 'Trigger Pre-Launch Hold Check',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#050811] text-sky-50' : 'bg-[#EEF2F7] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-sky-500/25' : 'border-slate-300'">
        <button type="button" @click="goPage('telemetry')" class="text-sm font-black tracking-widest text-sky-500 cursor-pointer">🚀 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded px-2.5 py-1 font-bold cursor-pointer" :class="page === item.id ? 'bg-sky-500 text-slate-950' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'telemetry'" class="space-y-5">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <span class="text-xs font-bold text-amber-500">{{ copy.mission }}</span>
          <div class="flex gap-1.5 text-xs">
            <button v-for="s in (['MECO', 'SECO', 'ORBIT'] as const)" :key="s" type="button" @click="stage = s" class="rounded border px-2.5 py-1 font-bold cursor-pointer" :class="stage === s ? 'border-sky-500 bg-sky-500/20 text-sky-400' : dark ? 'border-slate-800' : 'border-slate-300'">
              {{ s }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div class="rounded-xl border p-5" :class="dark ? 'border-slate-800 bg-slate-950/70' : 'border-slate-300 bg-white'">
            <div class="text-[11px] opacity-60">ALTITUDE</div>
            <div class="text-3xl font-black text-sky-500 mt-1">{{ copy.stages[stage].alt }}</div>
          </div>
          <div class="rounded-xl border p-5" :class="dark ? 'border-slate-800 bg-slate-950/70' : 'border-slate-300 bg-white'">
            <div class="text-[11px] opacity-60">VELOCITY</div>
            <div class="text-3xl font-black text-emerald-500 mt-1">{{ copy.stages[stage].vel }}</div>
          </div>
          <div class="rounded-xl border p-5" :class="dark ? 'border-slate-800 bg-slate-950/70' : 'border-slate-300 bg-white'">
            <div class="text-[11px] opacity-60">LOX / CH4 RESERVE</div>
            <div class="text-3xl font-black text-amber-500 mt-1">{{ copy.stages[stage].fuel }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'vehicles'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="v in copy.vehicles" :key="v.name" class="rounded-xl border p-5 space-y-2" :class="dark ? 'border-slate-800 bg-slate-950/70' : 'border-slate-300 bg-white'">
          <div class="text-base font-bold font-sans">{{ v.name }}</div>
          <div class="text-xs text-sky-500">{{ v.payload }}</div>
          <div class="text-xs opacity-70">{{ v.reuse }}</div>
        </div>
      </div>

      <div v-else-if="page === 'windows'" class="space-y-3">
        <div v-for="w in copy.windows" :key="w" class="rounded-xl border p-4 text-xs font-bold" :class="dark ? 'border-slate-800 bg-slate-950/70' : 'border-slate-300 bg-white'">
          ⏱️ {{ w }}
        </div>
      </div>

      <div v-else class="rounded-xl border p-8 text-center space-y-4" :class="dark ? 'border-slate-800 bg-slate-950/70' : 'border-slate-300 bg-white'">
        <div class="text-xs font-bold text-emerald-500">● STREAMING 4K DOWNLINK</div>
        <button type="button" @click="holdLaunch = !holdLaunch" class="rounded-lg px-5 py-2.5 text-xs font-bold cursor-pointer" :class="holdLaunch ? 'bg-amber-500 text-black' : 'bg-sky-500 text-slate-950'">
          {{ copy.holdBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
