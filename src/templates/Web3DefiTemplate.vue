<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 19：去中心化流动性协议看板 (ORBIT PROTOCOL)
 * 风格流派：宇宙深空液态金属暗黑风、紫银渐变边框、实时 APY 与链上治理
 * 包含 4 个可浏览网页：流动性池 (pools)、质押挖矿 (stake)、治理提案 (governance)、安全审计 (audits)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'pools')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const stakeAmount = ref(2500)
const voted = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'ORBIT // PROTOCOL',
        nav: [
          { id: 'pools', label: '流动性池' },
          { id: 'stake', label: '质押收益' },
          { id: 'governance', label: '链上治理' },
          { id: 'audits', label: '安全审计' },
        ],
        tvl: '总锁仓价值 (TVL): $1,482,900,000',
        pools: [
          { pair: 'ETH / USDC', tvl: '$482M', apy: '12.4%' },
          { pair: 'WBTC / ETH', tvl: '$319M', apy: '8.9%' },
          { pair: 'ORB / USDC', tvl: '$124M', apy: '24.6%' },
        ],
        govTitle: 'OIP-42：将协议手续费的 35% 分配至质押金库',
        voteBtn: voted.value ? '已投赞成票 (78.4% 通过中) ✓' : '投赞成票 FOR',
        auditors: ['Trail of Bits · 0 Critical', 'OpenZeppelin · Verified', 'Immunefi · $2M Bug Bounty'],
      }
    : {
        brand: 'ORBIT // PROTOCOL',
        nav: [
          { id: 'pools', label: 'Pools' },
          { id: 'stake', label: 'Stake' },
          { id: 'governance', label: 'Governance' },
          { id: 'audits', label: 'Audits' },
        ],
        tvl: 'Total Value Locked: $1,482,900,000',
        pools: [
          { pair: 'ETH / USDC', tvl: '$482M', apy: '12.4%' },
          { pair: 'WBTC / ETH', tvl: '$319M', apy: '8.9%' },
          { pair: 'ORB / USDC', tvl: '$124M', apy: '24.6%' },
        ],
        govTitle: 'OIP-42: Route 35% of Protocol Fees to Staking Vaults',
        voteBtn: voted.value ? 'Voted FOR (78.4% Quorum) ✓' : 'Vote FOR Proposal',
        auditors: ['Trail of Bits · 0 Critical', 'OpenZeppelin · Verified', 'Immunefi · $2M Bug Bounty'],
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#080612] text-slate-100' : 'bg-[#F4F3FA] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-2.5" :class="dark ? 'border-purple-500/30 bg-purple-950/20' : 'border-purple-200 bg-white'">
        <button type="button" @click="goPage('pools')" class="text-sm font-black tracking-wider text-purple-400 cursor-pointer">🪐 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1 font-bold cursor-pointer" :class="page === item.id ? 'bg-purple-500 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'pools'" class="space-y-4">
        <div class="rounded-2xl border p-5 bg-gradient-to-r from-purple-500/15 to-sky-500/15" :class="dark ? 'border-purple-500/30' : 'border-purple-200'">
          <div class="text-xs opacity-70">PROTOCOL TELEMETRY</div>
          <div class="text-xl @3xl:text-2xl font-black mt-1">{{ copy.tvl }}</div>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="pl in copy.pools" :key="pl.pair" class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-white/10 bg-white/[0.04]' : 'border-purple-200 bg-white'">
            <div class="text-sm font-black">{{ pl.pair }}</div>
            <div class="text-xs opacity-65">TVL {{ pl.tvl }}</div>
            <div class="text-2xl font-black text-emerald-400">{{ pl.apy }} APY</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'stake'" class="max-w-lg mx-auto rounded-2xl border p-6 space-y-4" :class="dark ? 'border-purple-500/30 bg-white/[0.04]' : 'border-purple-200 bg-white'">
        <div class="text-sm font-bold">ORB STAKING · 18.2% APR</div>
        <div class="text-2xl font-black text-purple-400">{{ stakeAmount }} ORB</div>
        <input v-model.number="stakeAmount" type="range" min="100" max="10000" step="100" class="w-full accent-purple-500 cursor-pointer" />
        <div class="text-xs opacity-75">Est. Yearly Yield: {{ Math.round(stakeAmount * 0.182) }} ORB</div>
      </div>

      <div v-else-if="page === 'governance'" class="rounded-2xl border p-6 space-y-4" :class="dark ? 'border-purple-500/30 bg-white/[0.04]' : 'border-purple-200 bg-white'">
        <span class="rounded bg-purple-500/20 px-2 py-0.5 text-[11px] font-bold text-purple-400">ACTIVE VOTE</span>
        <div class="text-base font-bold font-sans">{{ copy.govTitle }}</div>
        <button type="button" @click="voted = true" class="rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer" :class="voted ? 'bg-emerald-500 text-black' : 'bg-purple-500 text-white'">
          {{ copy.voteBtn }}
        </button>
      </div>

      <div v-else class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="au in copy.auditors" :key="au" class="rounded-2xl border p-5 text-xs font-bold text-emerald-400" :class="dark ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-emerald-200 bg-white'">
          🛡️ {{ au }}
        </div>
      </div>
    </div>
  </div>
</template>
