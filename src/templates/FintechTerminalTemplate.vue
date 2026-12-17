<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 08：精密金融量化终端看板 (Fintech Precision Terminal)
 * 包含 4 个完整可浏览网页：资产总览 (overview)、全球行情 (markets)、归因分析 (analytics)、风控预警 (alerts)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'overview')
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

const range = ref<'1D' | '1W' | '1M'>('1W')
const marketFilter = ref<'all' | 'equity' | 'bond'>('all')
const alertStates = ref([true, true, false])

const statsByRange = {
  '1D': { total: '$482,910.40', delta: '+1.42%' },
  '1W': { total: '$482,910.40', delta: '+6.84%' },
  '1M': { total: '$482,910.40', delta: '+14.20%' },
}

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'QUANTUM LEDGER',
        nav: [
          { id: 'overview', label: '资产总览' },
          { id: 'markets', label: '全球行情' },
          { id: 'analytics', label: '归因分析' },
          { id: 'alerts', label: '风控预警' },
        ],
        portfolio: '总资产净值 (USD)',
        allocation: '实时资产分布',
        riskMetrics: [
          { label: '夏普比率', value: '2.41' },
          { label: '组合 Beta', value: '0.84' },
          { label: '最大回撤', value: '-3.12%' },
        ],
        assets: [
          { symbol: 'NVDA', name: '英伟达', weight: '42%', change: '+3.8%', cat: 'equity', price: '$142.80' },
          { symbol: 'AAPL', name: '苹果公司', weight: '28%', change: '+1.2%', cat: 'equity', price: '$238.15' },
          { symbol: 'TBILL', name: '短期美债', weight: '30%', change: '+0.4%', cat: 'bond', price: '$99.42' },
          { symbol: 'MSFT', name: '微软', weight: '14%', change: '+1.9%', cat: 'equity', price: '$448.60' },
        ],
        sectors: [
          { name: 'AI 半导体与算力', pct: 46 },
          { name: '消费电子与云服务', pct: 24 },
          { name: '主权短期国债', pct: 30 },
        ],
        alerts: [
          { rule: 'VIX 恐慌指数突破 22.0', level: 'HIGH' },
          { rule: 'NVDA 单日波动超过 ±4.5%', level: 'MED' },
          { rule: '组合净值回撤触及 -5.0%', level: 'CRITICAL' },
        ],
      }
    : {
        brand: 'QUANTUM LEDGER',
        nav: [
          { id: 'overview', label: 'Portfolio' },
          { id: 'markets', label: 'Markets' },
          { id: 'analytics', label: 'Analytics' },
          { id: 'alerts', label: 'Risk Alerts' },
        ],
        portfolio: 'Net Portfolio Value (USD)',
        allocation: 'Live Asset Allocation',
        riskMetrics: [
          { label: 'Sharpe Ratio', value: '2.41' },
          { label: 'Portfolio Beta', value: '0.84' },
          { label: 'Max Drawdown', value: '-3.12%' },
        ],
        assets: [
          { symbol: 'NVDA', name: 'NVIDIA Corp.', weight: '42%', change: '+3.8%', cat: 'equity', price: '$142.80' },
          { symbol: 'AAPL', name: 'Apple Inc.', weight: '28%', change: '+1.2%', cat: 'equity', price: '$238.15' },
          { symbol: 'TBILL', name: 'US Treasury', weight: '30%', change: '+0.4%', cat: 'bond', price: '$99.42' },
          { symbol: 'MSFT', name: 'Microsoft', weight: '14%', change: '+1.9%', cat: 'equity', price: '$448.60' },
        ],
        sectors: [
          { name: 'AI Semiconductors', pct: 46 },
          { name: 'Cloud & Platforms', pct: 24 },
          { name: 'Short-Term Treasuries', pct: 30 },
        ],
        alerts: [
          { rule: 'VIX Volatility Index > 22.0', level: 'HIGH' },
          { rule: 'NVDA Intraday Move > ±4.5%', level: 'MED' },
          { rule: 'Portfolio Drawdown > -5.0%', level: 'CRITICAL' },
        ],
      },
)

const filteredMarkets = computed(() =>
  marketFilter.value === 'all'
    ? copy.value.assets
    : copy.value.assets.filter((a) => a.cat === marketFilter.value),
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#0B0F14] text-slate-100' : 'bg-[#F8FAFC] text-slate-900',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-5">
      <!-- 顶部终端导航 + 实时指数 -->
      <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-mono" :class="dark ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-white'">
        <button type="button" @click="goPage('overview')" class="font-bold tracking-wider cursor-pointer">{{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-md px-2.5 py-1 text-[11px] font-semibold cursor-pointer" :class="page === item.id ? 'bg-emerald-500 text-slate-950' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <div class="hidden @3xl:flex gap-3 text-[11px]">
          <span class="text-emerald-500">SPX +0.92%</span>
          <span class="text-emerald-500">NDX +1.34%</span>
          <span class="text-rose-500">VIX -4.10%</span>
        </div>
      </div>

      <!-- 页面 1：资产总览 -->
      <div v-if="page === 'overview'" class="rounded-2xl border p-4 @xl:p-6 space-y-5" :class="dark ? 'border-slate-800 bg-[#111720]' : 'border-slate-200 bg-white shadow-sm'">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div class="text-xs font-medium opacity-60">{{ copy.portfolio }}</div>
            <div class="mt-1 flex flex-wrap items-baseline gap-2.5">
              <span class="text-2xl @xl:text-3xl @3xl:text-4xl font-bold font-mono tabular-nums">{{ statsByRange[range].total }}</span>
              <span class="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-mono font-bold text-emerald-500">{{ statsByRange[range].delta }}</span>
            </div>
          </div>
          <div class="flex rounded-lg p-1 border" :class="dark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-100'">
            <button v-for="r in (['1D', '1W', '1M'] as const)" :key="r" type="button" @click="range = r" class="rounded-md px-3 py-1 text-xs font-mono font-semibold cursor-pointer" :class="range === r ? 'bg-emerald-500 text-slate-950' : 'opacity-70'">
              {{ r }}
            </button>
          </div>
        </div>

        <div class="flex items-end gap-1.5 @3xl:gap-2 h-24 @3xl:h-28 pt-2">
          <div v-for="(val, i) in [38, 44, 41, 55, 62, 58, 70, 66, 79, 86, 84, 96]" :key="i" class="flex-1 rounded-t-sm transition-all duration-300" :class="i >= 9 ? 'bg-emerald-500' : dark ? 'bg-emerald-500/35' : 'bg-emerald-500/45'" :style="{ height: `${range === '1D' ? val * 0.75 : range === '1W' ? val * 0.9 : val}%` }" />
        </div>

        <div class="grid grid-cols-3 gap-3 border-t pt-4 font-mono" :class="dark ? 'border-slate-800' : 'border-slate-200'">
          <div v-for="rm in copy.riskMetrics" :key="rm.label">
            <div class="text-[10px] opacity-60">{{ rm.label }}</div>
            <div class="text-sm @3xl:text-base font-bold">{{ rm.value }}</div>
          </div>
        </div>

        <div class="space-y-3 pt-2 border-t" :class="dark ? 'border-slate-800' : 'border-slate-200'">
          <div class="text-xs font-semibold opacity-70">{{ copy.allocation }}</div>
          <div class="grid grid-cols-1 gap-3 @2xl:grid-cols-3">
            <div v-for="asset in copy.assets.slice(0, 3)" :key="asset.symbol" class="rounded-xl border p-3.5 flex items-center justify-between" :class="dark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-200 bg-slate-50'">
              <div>
                <div class="font-mono text-sm font-bold">{{ asset.symbol }}</div>
                <div class="text-xs opacity-65">{{ asset.name }}</div>
              </div>
              <div class="text-right font-mono">
                <div class="text-sm font-bold">{{ asset.weight }}</div>
                <div class="text-xs text-emerald-500">{{ asset.change }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 2：全球行情 -->
      <div v-else-if="page === 'markets'" class="rounded-2xl border p-5 space-y-4" :class="dark ? 'border-slate-800 bg-[#111720]' : 'border-slate-200 bg-white'">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base font-bold font-mono">{{ copy.nav[1].label }}</h2>
          <div class="flex gap-1.5 font-mono text-xs">
            <button v-for="f in (['all', 'equity', 'bond'] as const)" :key="f" type="button" @click="marketFilter = f" class="rounded px-2.5 py-1 uppercase cursor-pointer" :class="marketFilter === f ? 'bg-emerald-500 text-slate-950 font-bold' : 'opacity-65'">
              {{ f }}
            </button>
          </div>
        </div>
        <div class="divide-y font-mono text-xs" :class="dark ? 'divide-slate-800' : 'divide-slate-200'">
          <div v-for="m in filteredMarkets" :key="m.symbol" class="py-3 flex items-center justify-between">
            <div>
              <span class="font-bold">{{ m.symbol }}</span>
              <span class="ml-2 opacity-65 font-sans">{{ m.name }}</span>
            </div>
            <div class="flex items-center gap-4">
              <span>{{ m.price }}</span>
              <span class="text-emerald-500 font-bold">{{ m.change }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 3：归因分析 -->
      <div v-else-if="page === 'analytics'" class="rounded-2xl border p-5 space-y-5" :class="dark ? 'border-slate-800 bg-[#111720]' : 'border-slate-200 bg-white'">
        <h2 class="text-base font-bold font-mono">{{ copy.nav[2].label }}</h2>
        <div class="space-y-4">
          <div v-for="sec in copy.sectors" :key="sec.name" class="space-y-1.5">
            <div class="flex justify-between text-xs">
              <span>{{ sec.name }}</span>
              <span class="font-mono font-bold text-emerald-500">{{ sec.pct }}%</span>
            </div>
            <div class="h-2.5 w-full rounded-full bg-slate-700/30 overflow-hidden">
              <div class="h-full rounded-full bg-emerald-500" :style="{ width: `${sec.pct}%` }" />
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 4：风控预警 -->
      <div v-else class="rounded-2xl border p-5 space-y-4" :class="dark ? 'border-slate-800 bg-[#111720]' : 'border-slate-200 bg-white'">
        <h2 class="text-base font-bold font-mono">{{ copy.nav[3].label }}</h2>
        <div class="space-y-3">
          <div v-for="(al, idx) in copy.alerts" :key="al.rule" class="rounded-xl border p-3.5 flex items-center justify-between gap-3" :class="dark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-200 bg-slate-50'">
            <div>
              <span class="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-mono font-bold text-amber-500">{{ al.level }}</span>
              <div class="mt-1 text-xs font-medium">{{ al.rule }}</div>
            </div>
            <button type="button" @click="alertStates[idx] = !alertStates[idx]" class="rounded-full px-3 py-1 text-[11px] font-mono font-bold cursor-pointer" :class="alertStates[idx] ? 'bg-emerald-500 text-slate-950' : 'bg-slate-600/30 opacity-70'">
              {{ alertStates[idx] ? 'ACTIVE' : 'MUTED' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
