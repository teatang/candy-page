<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 24：职业电竞赛事与战队主页 (APEX VALKYRIE)
 * 风格流派：锐利斜切竞技荧光黄黑风、战队数据与赛程表
 * 包含 4 个可浏览网页：赛事中心 (arena)、战队选手 (roster)、赛程积分 (schedule)、粉丝应援 (fanclub)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'arena')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const cheers = ref(4890)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'APEX VALKYRIE',
        nav: [
          { id: 'arena', label: '赛事中心' },
          { id: 'roster', label: '战队选手' },
          { id: 'schedule', label: '赛程积分' },
          { id: 'fanclub', label: '粉丝应援' },
        ],
        title: '2026 全球大师赛总决赛 · 冲击三连冠',
        roster: [
          { ign: 'KAI_ZERO', role: '突破手 / Duelist', kd: '1.38 K/D' },
          { ign: 'NOVA_7', role: '指挥 / IGL', kd: '1.19 K/D' },
          { ign: 'VIPER_X', role: '狙击手 / Sniper', kd: '1.44 K/D' },
        ],
        matches: [
          { vs: 'VALKYRIE vs PHANTOM', score: '2 : 0 WIN', date: 'DEC 14' },
          { vs: 'VALKYRIE vs TITAN EU', score: 'DEC 20 · 19:00', date: 'UPCOMING' },
        ],
        cheerBtn: '⚡ 为战队充能应援',
      }
    : {
        brand: 'APEX VALKYRIE',
        nav: [
          { id: 'arena', label: 'Arena' },
          { id: 'roster', label: 'Roster' },
          { id: 'schedule', label: 'Schedule' },
          { id: 'fanclub', label: 'Fan Club' },
        ],
        title: '2026 Global Masters Finals · Chasing the Three-Peat',
        roster: [
          { ign: 'KAI_ZERO', role: 'Entry Duelist', kd: '1.38 K/D' },
          { ign: 'NOVA_7', role: 'In-Game Leader', kd: '1.19 K/D' },
          { ign: 'VIPER_X', role: 'AWP Sniper', kd: '1.44 K/D' },
        ],
        matches: [
          { vs: 'VALKYRIE vs PHANTOM', score: '2 : 0 WIN', date: 'DEC 14' },
          { vs: 'VALKYRIE vs TITAN EU', score: 'DEC 20 · 19:00', date: 'UPCOMING' },
        ],
        cheerBtn: '⚡ SEND TEAM ENERGY',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#09090B] text-zinc-100' : 'bg-[#F4F4F5] text-zinc-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-lime-400 pb-3">
        <button type="button" @click="goPage('arena')" class="font-black italic tracking-wider text-base cursor-pointer">⚡ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-black uppercase">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-lime-400 text-black' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'arena'" class="space-y-5">
        <div class="rounded-2xl border-2 border-lime-400/60 p-6 bg-gradient-to-br from-lime-400/15 to-transparent space-y-3">
          <span class="bg-lime-400 px-2.5 py-0.5 text-[11px] font-black text-black">CHAMPIONS LEAGUE</span>
          <h1 class="text-2xl @3xl:text-4xl font-black italic uppercase">{{ copy.title }}</h1>
          <button type="button" @click="cheers += 10" class="bg-lime-400 px-5 py-2.5 text-xs font-black text-black cursor-pointer">
            {{ copy.cheerBtn }} ({{ cheers }})
          </button>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="r in copy.roster" :key="r.ign" class="rounded-xl border p-4" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
            <div class="font-black text-base text-lime-500">{{ r.ign }}</div>
            <div class="text-xs opacity-70">{{ r.role }}</div>
            <div class="mt-2 font-mono text-sm font-bold">{{ r.kd }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'roster'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="r in copy.roster" :key="r.ign" class="rounded-xl border-2 border-lime-400/40 p-5 space-y-2" :class="dark ? 'bg-zinc-900' : 'bg-white'">
          <div class="text-xl font-black italic text-lime-500">{{ r.ign }}</div>
          <div class="text-xs font-bold">{{ r.role }}</div>
          <div class="font-mono text-sm">{{ r.kd }}</div>
        </div>
      </div>

      <div v-else-if="page === 'schedule'" class="space-y-3">
        <div v-for="m in copy.matches" :key="m.vs" class="rounded-xl border p-4 flex flex-wrap justify-between items-center gap-2" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
          <span class="font-black text-sm">{{ m.vs }}</span>
          <span class="font-mono text-xs font-bold text-lime-500">{{ m.score }}</span>
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
        <div class="text-3xl font-black text-lime-500 font-mono">{{ cheers }} ENERGY</div>
        <button type="button" @click="cheers += 50" class="bg-lime-400 px-6 py-2.5 text-xs font-black text-black cursor-pointer">
          {{ copy.cheerBtn }} (+50)
        </button>
      </div>
    </div>
  </div>
</template>
