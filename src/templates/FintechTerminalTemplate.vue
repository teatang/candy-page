<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 08：精密金融量化终端看板 (Fintech Precision Terminal)
 * 风格流派：高信息密度等宽数字、精确涨跌色标、交互式资产配置条
 * 响应式适配：手机端行情换行且持仓卡片单列展示，平板与PC端三列持仓并排
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const range = ref<'1D' | '1W' | '1M'>('1W')

const statsByRange = {
  '1D': { total: '$482,910.40', delta: '+1.42%', positive: true },
  '1W': { total: '$482,910.40', delta: '+6.84%', positive: true },
  '1M': { total: '$482,910.40', delta: '+14.20%', positive: true },
}

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'QUANTUM LEDGER · 量化终端',
        portfolio: '总资产净值 (USD)',
        allocation: '实时资产分布',
        assets: [
          { symbol: 'NVDA', name: '英伟达', weight: '42%', change: '+3.8%' },
          { symbol: 'AAPL', name: '苹果公司', weight: '28%', change: '+1.2%' },
          { symbol: 'TBILL', name: '短期美债', weight: '30%', change: '+0.4%' },
        ],
      }
    : {
        brand: 'QUANTUM LEDGER · TERMINAL',
        portfolio: 'Net Portfolio Value (USD)',
        allocation: 'Live Asset Allocation',
        assets: [
          { symbol: 'NVDA', name: 'NVIDIA Corp.', weight: '42%', change: '+3.8%' },
          { symbol: 'AAPL', name: 'Apple Inc.', weight: '28%', change: '+1.2%' },
          { symbol: 'TBILL', name: 'US Treasury', weight: '30%', change: '+0.4%' },
        ],
      },
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[540px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#0B0F14] text-slate-100' : 'bg-[#F8FAFC] text-slate-900',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-5 @3xl:space-y-6">
      <!-- 顶部行情条 -->
      <div
        class="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 @3xl:px-4 py-2.5 text-[11px] @3xl:text-xs font-mono"
        :class="dark ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-white'"
      >
        <span class="font-bold tracking-wider">{{ copy.brand }}</span>
        <div class="flex flex-wrap gap-3 @3xl:gap-4">
          <span class="text-emerald-500">SPX +0.92%</span>
          <span class="text-emerald-500">NDX +1.34%</span>
          <span class="text-rose-500">VIX -4.10%</span>
        </div>
      </div>

      <!-- 主净值卡 -->
      <div
        class="rounded-2xl border p-4 @xl:p-5 @3xl:p-6 space-y-5 @3xl:space-y-6"
        :class="dark ? 'border-slate-800 bg-[#111720]' : 'border-slate-200 bg-white shadow-sm'"
      >
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div class="text-xs font-medium opacity-60">{{ copy.portfolio }}</div>
            <div class="mt-1 flex flex-wrap items-baseline gap-2.5">
              <span class="text-2xl @xl:text-3xl @3xl:text-4xl font-bold font-mono tabular-nums">
                {{ statsByRange[range].total }}
              </span>
              <span class="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs font-mono font-bold text-emerald-500">
                {{ statsByRange[range].delta }}
              </span>
            </div>
          </div>

          <div class="flex rounded-lg p-1 border" :class="dark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-100'">
            <button
              v-for="r in (['1D', '1W', '1M'] as const)"
              :key="r"
              type="button"
              @click="range = r"
              class="rounded-md px-3 py-1 text-xs font-mono font-semibold transition-all cursor-pointer"
              :class="
                range === r
                  ? 'bg-emerald-500 text-slate-950'
                  : 'opacity-70 hover:opacity-100'
              "
            >
              {{ r }}
            </button>
          </div>
        </div>

        <!-- 模拟等宽柱状趋势图 -->
        <div class="flex items-end gap-1.5 @3xl:gap-2 h-24 @3xl:h-28 pt-2">
          <div
            v-for="(val, i) in [38, 44, 41, 55, 62, 58, 70, 66, 79, 86, 84, 96]"
            :key="i"
            class="flex-1 rounded-t-sm transition-all duration-300"
            :class="i >= 9 ? 'bg-emerald-500' : dark ? 'bg-emerald-500/35' : 'bg-emerald-500/45'"
            :style="{ height: `${range === '1D' ? val * 0.75 : range === '1W' ? val * 0.9 : val}%` }"
          />
        </div>

        <!-- 持仓明细：手机单列 -> 平板与PC三列 -->
        <div class="space-y-3 pt-2 border-t" :class="dark ? 'border-slate-800' : 'border-slate-200'">
          <div class="text-xs font-semibold opacity-70">{{ copy.allocation }}</div>
          <div class="grid grid-cols-1 gap-3 @2xl:grid-cols-3">
            <div
              v-for="asset in copy.assets"
              :key="asset.symbol"
              class="rounded-xl border p-3.5 flex items-center justify-between"
              :class="dark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-200 bg-slate-50'"
            >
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
    </div>
  </div>
</template>
