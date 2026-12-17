<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 28：全屋智能中控面板 (AURA HOME OS)
 * 风格流派：温和拟物智能家居控制台、空调温控调节与全屋设备开关
 * 包含 4 个可浏览网页：房间中控 (rooms)、能耗统计 (energy)、智能场景 (scenes)、安防监控 (security)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'rooms')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const targetTemp = ref(23)
const lightsOn = ref(true)
const activeScene = ref(0)
const armed = ref(true)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'AURA HOME OS',
        nav: [
          { id: 'rooms', label: '房间中控' },
          { id: 'energy', label: '能耗统计' },
          { id: 'scenes', label: '自动化场景' },
          { id: 'security', label: '全屋安防' },
        ],
        thermostat: '客厅恒温空调',
        lights: '全屋氛围主灯',
        energyStats: [
          { label: '今日光伏发电', val: '18.4 kWh' },
          { label: '当前家庭耗电', val: '1.2 kW' },
          { label: '本月绿电自给率', val: '76%' },
        ],
        scenes: ['☀️ 清晨唤醒：窗帘开启 70% + 咖啡机预热', '🎬 影院模式：主灯关闭 + 幕布下降', '🌙 晚安守护：锁门检查 + 恒温 22°C'],
        secStatus: armed.value ? '离家布防中 · 门窗传感器正常' : '已撤防 · 欢迎回家',
      }
    : {
        brand: 'AURA HOME OS',
        nav: [
          { id: 'rooms', label: 'Rooms' },
          { id: 'energy', label: 'Energy' },
          { id: 'scenes', label: 'Scenes' },
          { id: 'security', label: 'Security' },
        ],
        thermostat: 'Living Room Climate',
        lights: 'Ambient Ceiling Lights',
        energyStats: [
          { label: 'Solar Harvest Today', val: '18.4 kWh' },
          { label: 'Live Grid Draw', val: '1.2 kW' },
          { label: 'Clean Self-Supply', val: '76%' },
        ],
        scenes: ['☀️ Morning Rise: Blinds 70% + Espresso Warmup', '🎬 Cinema Mode: Dim Lights + Drop Screen', '🌙 Goodnight: Lock Doors + Eco 22°C'],
        secStatus: armed.value ? 'ARMED AWAY · All Sensors Nominal' : 'DISARMED · Welcome Home',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#12151B] text-slate-100' : 'bg-[#EEF1F5] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3" :class="dark ? 'border-slate-800 bg-[#1A1E26]' : 'border-white bg-white/80 shadow-sm'">
        <button type="button" @click="goPage('rooms')" class="text-sm font-bold text-amber-500 cursor-pointer">🏠 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-medium">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-amber-500 text-slate-950 font-bold' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'rooms'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div class="rounded-3xl border p-6 space-y-4" :class="dark ? 'border-slate-800 bg-[#1A1E26]' : 'border-white bg-white shadow-sm'">
          <div class="text-xs opacity-65">{{ copy.thermostat }}</div>
          <div class="flex items-center justify-between">
            <span class="text-4xl font-black text-amber-500">{{ targetTemp }}°C</span>
            <div class="flex gap-2">
              <button type="button" @click="targetTemp--" class="h-9 w-9 rounded-full border font-bold cursor-pointer" :class="dark ? 'border-slate-700' : 'border-slate-200'">-</button>
              <button type="button" @click="targetTemp++" class="h-9 w-9 rounded-full border font-bold cursor-pointer" :class="dark ? 'border-slate-700' : 'border-slate-200'">+</button>
            </div>
          </div>
        </div>
        <div class="rounded-3xl border p-6 flex flex-col justify-between gap-4" :class="dark ? 'border-slate-800 bg-[#1A1E26]' : 'border-white bg-white shadow-sm'">
          <div class="text-xs opacity-65">{{ copy.lights }}</div>
          <button type="button" @click="lightsOn = !lightsOn" class="w-full rounded-2xl py-3 text-sm font-bold transition-colors cursor-pointer" :class="lightsOn ? 'bg-amber-400 text-slate-950' : dark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'">
            💡 {{ lightsOn ? 'ON (85%)' : 'OFF' }}
          </button>
        </div>
      </div>

      <div v-else-if="page === 'energy'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="es in copy.energyStats" :key="es.label" class="rounded-3xl border p-5" :class="dark ? 'border-slate-800 bg-[#1A1E26]' : 'border-white bg-white shadow-sm'">
          <div class="text-xs opacity-65">{{ es.label }}</div>
          <div class="mt-2 text-2xl font-black text-emerald-500">{{ es.val }}</div>
        </div>
      </div>

      <div v-else-if="page === 'scenes'" class="space-y-3">
        <button v-for="(sc, i) in copy.scenes" :key="sc" type="button" @click="activeScene = i" class="w-full text-left rounded-2xl border p-4 text-sm font-semibold cursor-pointer" :class="activeScene === i ? 'border-amber-500 bg-amber-500/15' : dark ? 'border-slate-800 bg-[#1A1E26]' : 'border-white bg-white'">
          {{ sc }}
        </button>
      </div>

      <div v-else class="rounded-3xl border p-8 text-center space-y-4" :class="dark ? 'border-slate-800 bg-[#1A1E26]' : 'border-white bg-white shadow-sm'">
        <div class="text-base font-bold">{{ copy.secStatus }}</div>
        <button type="button" @click="armed = !armed" class="rounded-full px-6 py-2.5 text-xs font-bold cursor-pointer" :class="armed ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-slate-950'">
          {{ armed ? 'DISARM' : 'ARM SYSTEM' }}
        </button>
      </div>
    </div>
  </div>
</template>
