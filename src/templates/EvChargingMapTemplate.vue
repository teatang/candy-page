<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 51：城市超充网络运营看板 (VOLTGRID OPS)
 * 风格流派：地图网格能源调度风、充电桩状态监控与工单派发
 * 包含 4 个可浏览网页：站点状态 (stations)、充电负载 (load)、收益结算 (revenue)、运维工单 (tickets)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'stations')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const statusFilter = ref<'ALL' | 'ONLINE' | 'BUSY'>('ALL')
const ticketFixed = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'VOLTGRID OPS',
        nav: [
          { id: 'stations', label: '站点状态' },
          { id: 'load', label: '电网负载' },
          { id: 'revenue', label: '结算统计' },
          { id: 'tickets', label: '运维工单' },
        ],
        stations: [
          { id: 'SH-01', name: '张江科学城 480kW 液冷超充', status: 'ONLINE', power: '320 kW' },
          { id: 'SH-08', name: '虹桥枢纽地下超充站', status: 'BUSY', power: '640 kW' },
          { id: 'HZ-03', name: '西湖科创园光储充一体站', status: 'ONLINE', power: '180 kW' },
        ],
        revenue: '今日充电服务总营收：¥ 148,920 · 累计供电 92,400 kWh',
        ticketBtn: ticketFixed.value ? '工单 #T-884 已派发远程重启 ✓' : '远程重启 #T-884 故障枪头',
      }
    : {
        brand: 'VOLTGRID OPS',
        nav: [
          { id: 'stations', label: 'Stations' },
          { id: 'load', label: 'Grid Load' },
          { id: 'revenue', label: 'Revenue' },
          { id: 'tickets', label: 'Tickets' },
        ],
        stations: [
          { id: 'SH-01', name: 'Tech Park 480kW Liquid-Cooled Hub', status: 'ONLINE', power: '320 kW' },
          { id: 'SH-08', name: 'Airport Terminal Supercharger', status: 'BUSY', power: '640 kW' },
          { id: 'HZ-03', name: 'Solar + Storage Microgrid Hub', status: 'ONLINE', power: '180 kW' },
        ],
        revenue: 'Daily Charging Revenue: $21,480 · 92,400 kWh Delivered',
        ticketBtn: ticketFixed.value ? 'Ticket #T-884 Remote Reset Sent ✓' : 'Remote Reset Connector #T-884',
      },
)

const filteredStations = computed(() =>
  statusFilter.value === 'ALL' ? copy.value.stations : copy.value.stations.filter((s) => s.status === statusFilter.value),
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#081014] text-cyan-50' : 'bg-[#F0F7F9] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-cyan-800/40' : 'border-cyan-200'">
        <button type="button" @click="goPage('stations')" class="text-sm font-black text-cyan-500 cursor-pointer">⚡ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded px-2.5 py-1 font-bold cursor-pointer" :class="page === item.id ? 'bg-cyan-500 text-slate-950' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'stations'" class="space-y-4">
        <div class="flex gap-1.5 text-xs">
          <button v-for="st in (['ALL', 'ONLINE', 'BUSY'] as const)" :key="st" type="button" @click="statusFilter = st" class="rounded px-2.5 py-1 font-bold cursor-pointer" :class="statusFilter === st ? 'bg-cyan-500 text-slate-950' : dark ? 'bg-slate-900' : 'bg-white'">
            {{ st }}
          </button>
        </div>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
          <div v-for="s in filteredStations" :key="s.id" class="rounded-xl border p-4 space-y-2" :class="dark ? 'border-cyan-900/50 bg-slate-950/60' : 'border-cyan-200 bg-white'">
            <div class="flex justify-between text-[11px] font-bold">
              <span class="text-cyan-500">{{ s.id }}</span>
              <span :class="s.status === 'BUSY' ? 'text-amber-500' : 'text-emerald-500'">{{ s.status }}</span>
            </div>
            <div class="text-xs font-sans font-bold">{{ s.name }}</div>
            <div class="text-lg font-black">{{ s.power }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'load'" class="rounded-xl border p-6 space-y-3" :class="dark ? 'border-cyan-900/50 bg-slate-950/60' : 'border-cyan-200 bg-white'">
        <div class="flex justify-between text-xs font-bold"><span>PEAK SUBSTATION LOAD</span><span class="text-emerald-500">68%</span></div>
        <div class="h-3 rounded-full bg-cyan-500/20 overflow-hidden"><div class="h-full w-2/3 bg-cyan-500" /></div>
      </div>

      <div v-else-if="page === 'revenue'" class="rounded-xl border p-6 text-sm font-bold text-emerald-500" :class="dark ? 'border-cyan-900/50 bg-slate-950/60' : 'border-cyan-200 bg-white'">
        {{ copy.revenue }}
      </div>

      <div v-else class="rounded-xl border p-8 text-center" :class="dark ? 'border-cyan-900/50 bg-slate-950/60' : 'border-cyan-200 bg-white'">
        <button type="button" @click="ticketFixed = true" class="rounded-lg px-5 py-2.5 text-xs font-bold cursor-pointer" :class="ticketFixed ? 'bg-emerald-500 text-slate-950' : 'bg-cyan-500 text-slate-950'">
          {{ copy.ticketBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
