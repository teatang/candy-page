<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 25：清爽企业级协作 CRM 看板 (FLOWSYNC CRM)
 * 风格流派：Linear 式极简高效率白/灰夜看板、交易看板拖拽感与规则自动化
 * 包含 4 个可浏览网页：销售管道 (pipeline)、客户列表 (contacts)、业绩报表 (reports)、自动化 (automations)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'pipeline')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const stageFilter = ref<'all' | 'qualified' | 'won'>('all')
const autoRules = ref([true, true])

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'FLOWSYNC CRM',
        nav: [
          { id: 'pipeline', label: '销售管道' },
          { id: 'contacts', label: '客户列表' },
          { id: 'reports', label: '业绩报表' },
          { id: 'automations', label: '自动化' },
        ],
        deals: [
          { company: 'Nova Cloud Ltd.', val: '$48,000', stage: 'qualified', owner: 'Lin' },
          { company: 'Apex Robotics', val: '$92,000', stage: 'won', owner: 'Chen' },
          { company: 'Pixel Commerce', val: '$24,500', stage: 'qualified', owner: 'Ava' },
        ],
        reports: [
          { label: '本月新增商机', val: '$384,000' },
          { label: '平均成交周期', val: '14 天' },
          { label: '季度赢单率', val: '38.4%' },
        ],
        rules: ['新线索进入后 5 分钟内自动分配销售顾问', '商机进入谈判阶段自动同步 Slack 提醒'],
      }
    : {
        brand: 'FLOWSYNC CRM',
        nav: [
          { id: 'pipeline', label: 'Pipeline' },
          { id: 'contacts', label: 'Contacts' },
          { id: 'reports', label: 'Reports' },
          { id: 'automations', label: 'Automations' },
        ],
        deals: [
          { company: 'Nova Cloud Ltd.', val: '$48,000', stage: 'qualified', owner: 'Lin' },
          { company: 'Apex Robotics', val: '$92,000', stage: 'won', owner: 'Chen' },
          { company: 'Pixel Commerce', val: '$24,500', stage: 'qualified', owner: 'Ava' },
        ],
        reports: [
          { label: 'New Pipeline (MTD)', val: '$384,000' },
          { label: 'Avg Sales Cycle', val: '14 Days' },
          { label: 'Quarterly Win Rate', val: '38.4%' },
        ],
        rules: ['Auto-assign inbound leads within 5 minutes', 'Notify #deals Slack channel on contract stage'],
      },
)

const filteredDeals = computed(() =>
  stageFilter.value === 'all' ? copy.value.deals : copy.value.deals.filter((d) => d.stage === stageFilter.value),
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0F1012] text-zinc-100' : 'bg-[#FAFAFB] text-zinc-900']">
    <div class="mx-auto max-w-5xl space-y-5">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3" :class="dark ? 'border-zinc-800' : 'border-zinc-200'">
        <button type="button" @click="goPage('pipeline')" class="text-sm font-bold tracking-tight cursor-pointer">◈ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-medium">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-lg px-3 py-1 cursor-pointer" :class="page === item.id ? (dark ? 'bg-zinc-800 text-white' : 'bg-zinc-900 text-white') : 'opacity-65 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'pipeline'" class="space-y-4">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <h2 class="text-lg font-bold">{{ copy.nav[0].label }}</h2>
          <div class="flex gap-1.5 text-xs">
            <button v-for="st in (['all', 'qualified', 'won'] as const)" :key="st" type="button" @click="stageFilter = st" class="rounded-md border px-2.5 py-1 uppercase cursor-pointer" :class="stageFilter === st ? 'bg-blue-600 text-white border-blue-600' : dark ? 'border-zinc-800' : 'border-zinc-200 bg-white'">
              {{ st }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="d in filteredDeals" :key="d.company" class="rounded-xl border p-4 space-y-2" :class="dark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-200 bg-white shadow-2xs'">
            <div class="flex justify-between text-[11px] font-mono">
              <span class="uppercase text-blue-500 font-bold">{{ d.stage }}</span>
              <span class="opacity-60">@{{ d.owner }}</span>
            </div>
            <div class="text-sm font-bold">{{ d.company }}</div>
            <div class="text-lg font-mono font-bold">{{ d.val }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'contacts'" class="rounded-xl border divide-y" :class="dark ? 'border-zinc-800 divide-zinc-800 bg-zinc-900/50' : 'border-zinc-200 divide-zinc-200 bg-white'">
        <div v-for="d in copy.deals" :key="d.company" class="p-4 flex justify-between items-center text-xs">
          <span class="font-bold">{{ d.company }}</span>
          <span class="font-mono opacity-70">Owner: {{ d.owner }}</span>
        </div>
      </div>

      <div v-else-if="page === 'reports'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="r in copy.reports" :key="r.label" class="rounded-xl border p-5" :class="dark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-200 bg-white'">
          <div class="text-xs opacity-65">{{ r.label }}</div>
          <div class="mt-2 text-2xl font-bold font-mono text-blue-500">{{ r.val }}</div>
        </div>
      </div>

      <div v-else class="space-y-3">
        <div v-for="(rule, i) in copy.rules" :key="rule" class="rounded-xl border p-4 flex items-center justify-between gap-3" :class="dark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-200 bg-white'">
          <span class="text-xs font-medium">{{ rule }}</span>
          <button type="button" @click="autoRules[i] = !autoRules[i]" class="rounded-full px-3 py-1 text-[11px] font-bold cursor-pointer" :class="autoRules[i] ? 'bg-emerald-500 text-white' : 'bg-zinc-500/20 opacity-60'">
            {{ autoRules[i] ? 'ON' : 'OFF' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
