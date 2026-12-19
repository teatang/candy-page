<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #63：落日电子音乐节 (Solstice Sunset Music Festival)
 * 特点：单一长页面垂直流动呈现倒计时 Hero、三大舞台阵容按点击过滤、三日演出时间轴与通票 FAQ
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
const selectedStage = ref<'all' | 'main' | 'sunset' | 'warehouse'>('all')
const openFaq = ref<number | null>(0)

const artists = computed(() => [
  { name: 'KAIRO WAVE', stage: 'main', day: 'FRI 22:30', genre: 'Melodic Techno' },
  { name: 'SOLAR DRIFT', stage: 'sunset', day: 'SAT 18:45', genre: 'Organic House' },
  { name: 'NEON PULSE', stage: 'warehouse', day: 'SAT 01:00', genre: 'Acid Breakbeat' },
  { name: 'MIRA YU', stage: 'main', day: 'SUN 21:15', genre: 'Live Modular' },
])

const visibleArtists = computed(() =>
  selectedStage.value === 'all' ? artists.value : artists.value.filter((a) => a.stage === selectedStage.value),
)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#120822] text-white' : 'bg-[#FFF7F2] text-[#1D0F2E]'"
  >
    <!-- 顶部霓虹节庆条 -->
    <div class="bg-gradient-to-r from-[#FF5E1A] via-[#E838F5] to-[#6366F1] px-4 py-1.5 text-center text-[11px] font-bold tracking-widest uppercase text-white">
      SOLSTICE FESTIVAL · OCT 16–18 · SEAFRONT ARENA
    </div>

    <!-- 1. Hero 首屏 -->
    <section class="px-5 py-10 @3xl:px-10 @3xl:py-14 space-y-4">
      <h1 class="text-4xl @3xl:text-6xl font-black tracking-tight uppercase leading-[1.02]">
        <span class="bg-gradient-to-r from-[#FF5E1A] to-[#E838F5] bg-clip-text text-transparent">SOLSTICE 2026</span>
        <span class="block mt-1">{{ isZh ? '海岸落日电子声浪' : 'THREE NIGHTS OF SONIC HORIZONS' }}</span>
      </h1>
      <p class="text-sm opacity-80 max-w-xl">
        {{ isZh ? '42 组国际先锋音乐人、360° 海湾环绕声场与全天候艺术装置。沿页面向下滚动，查看完整舞台演出表与通票指南。' : '42 pioneering electronic acts across 3 coastal stages. Scroll straight down for full stage lineups, set times, and passes.' }}
      </p>
      <div class="flex flex-wrap gap-3 pt-2 text-xs font-mono">
        <span class="rounded-lg border px-3 py-1.5" :class="dark ? 'border-fuchsia-500/40 bg-fuchsia-500/10' : 'border-fuchsia-300 bg-fuchsia-100/70'">
          3 DAYS · 42 ARTISTS
        </span>
        <span class="rounded-lg border px-3 py-1.5" :class="dark ? 'border-orange-500/40 bg-orange-500/10' : 'border-orange-300 bg-orange-100/70'">
          4K LASER DOME
        </span>
      </div>
    </section>

    <!-- 2. 阵容舞台筛选展示 -->
    <section class="px-5 py-8 @3xl:px-10 border-t" :class="dark ? 'border-white/10' : 'border-purple-200'">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 class="text-xl font-black uppercase">{{ isZh ? '主打艺人阵容 / LINEUP' : 'HEADLINERS / LINEUP' }}</h2>
        <div class="flex flex-wrap gap-1.5 text-xs">
          <button
            v-for="st in (['all', 'main', 'sunset', 'warehouse'] as const)"
            :key="st"
            type="button"
            @click="selectedStage = st"
            class="px-3 py-1 rounded-full font-bold uppercase cursor-pointer transition-colors"
            :class="selectedStage === st ? 'bg-[#FF5E1A] text-white' : (dark ? 'bg-white/10 text-white/75' : 'bg-purple-100 text-purple-900')"
          >
            {{ st }}
          </button>
        </div>
      </div>

      <div class="grid gap-3 @md:grid-cols-2">
        <div
          v-for="artist in visibleArtists"
          :key="artist.name"
          class="rounded-2xl border p-4 flex items-center justify-between"
          :class="dark ? 'border-white/15 bg-white/5' : 'border-purple-200 bg-white'"
        >
          <div>
            <div class="text-lg font-black tracking-tight">{{ artist.name }}</div>
            <div class="text-xs text-[#FF5E1A] font-medium">{{ artist.genre }}</div>
          </div>
          <div class="text-right font-mono text-xs">
            <div class="font-bold uppercase">{{ artist.stage }}</div>
            <div class="opacity-65">{{ artist.day }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. 3 日垂直日程流 -->
    <section class="px-5 py-8 @3xl:px-10 border-t" :class="dark ? 'border-white/10' : 'border-purple-200'">
      <h2 class="text-xl font-black uppercase mb-5">{{ isZh ? '三日全时段流程' : '3-DAY SCHEDULE TIMELINE' }}</h2>
      <div class="space-y-3 border-l-2 border-[#E838F5] pl-4">
        <div v-for="slot in [
          { day: 'DAY 01 · FRI', desc: isZh ? '16:00 入场检票 -> 18:30 海滨落日开场 Set -> 23:00 主舞台全息激光首秀' : '16:00 Doors Open -> 18:30 Sunset Warmup -> 23:00 Main Laser Premiere' },
          { day: 'DAY 02 · SAT', desc: isZh ? '14:00 模块合成器工作坊 -> 19:00 日落大道派对 -> 02:00 地下仓库压轴' : '14:00 Modular Workshop -> 19:00 Boardwalk Party -> 02:00 Warehouse Afters' },
          { day: 'DAY 03 · SUN', desc: isZh ? '15:00 环境音疗愈 -> 21:00 全阵容 B2B 大合唱闭幕烟火' : '15:00 Ambient Lounge -> 21:00 All-Star B2B Finale Fireworks' },
        ]" :key="slot.day" class="space-y-1">
          <div class="text-xs font-mono font-bold text-[#FF5E1A]">{{ slot.day }}</div>
          <p class="text-xs opacity-85">{{ slot.desc }}</p>
        </div>
      </div>
    </section>

    <!-- 4. 通票价目与 FAQ 手风琴 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-5" :class="dark ? 'border-white/10' : 'border-purple-200'">
      <div class="grid gap-3 @md:grid-cols-2">
        <div class="rounded-2xl border p-4" :class="dark ? 'border-white/15 bg-white/5' : 'border-purple-200 bg-white'">
          <div class="text-xs font-bold text-[#FF5E1A]">EARLY BIRD</div>
          <div class="text-2xl font-black mt-1">{{ isZh ? '¥680 三日通票' : '$119 3-Day GA' }}</div>
        </div>
        <div class="rounded-2xl border p-4 bg-gradient-to-br from-[#FF5E1A]/20 to-[#E838F5]/20 border-[#E838F5]/50">
          <div class="text-xs font-bold text-[#E838F5]">VIP BACKSTAGE</div>
          <div class="text-2xl font-black mt-1">{{ isZh ? '¥1,280 后台观礼' : '$249 VIP Deck' }}</div>
        </div>
      </div>

      <div class="space-y-2">
        <button
          v-for="(faq, idx) in [
            { q: isZh ? '现场支持哪些无现金支付？' : 'How does cashless wristband payment work?', a: isZh ? '入场核验腕带绑定二维码后即可在餐饮与周边区一碰支付，离场余额原路退回。' : 'Tap your NFC festival wristband at any bar or merch booth; unused balance auto-refunds.' },
            { q: isZh ? '雨天演出是否正常举行？' : 'Is Solstice rain or shine?', a: isZh ? '全场地搭建防雨顶棚与防水声学系统，风雨无阻如期开演。' : 'Yes! All stages feature weatherproof canopies and marine-grade audio arrays.' },
          ]"
          :key="idx"
          type="button"
          @click="openFaq = openFaq === idx ? null : idx"
          class="w-full text-left rounded-xl border p-3.5 text-xs cursor-pointer"
          :class="dark ? 'border-white/15 bg-white/5' : 'border-purple-200 bg-white'"
        >
          <div class="font-bold flex justify-between">
            <span>{{ faq.q }}</span>
            <span>{{ openFaq === idx ? '−' : '+' }}</span>
          </div>
          <p v-if="openFaq === idx" class="mt-2 opacity-75 leading-relaxed">{{ faq.a }}</p>
        </button>
      </div>
    </section>
  </div>
</template>
