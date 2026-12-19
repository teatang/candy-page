<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #64：京都柴烧手作陶艺馆 (Tsuchi Stoneware Ceramic Atelier)
 * 特点：侘寂素雅陶瓷美学，单一纵览长页包含柴烧理念、釉色标本矩阵、展陈年表与工坊体验预约表单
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
const bookedSession = ref(false)
const selectedGlaze = ref(0)

const glazes = computed(() => [
  { name: isZh.value ? '灰釉 · Ash Celadon' : 'Wood Ash Celadon', color: '#8A9A8B', temp: '1,280°C', note: isZh.value ? '松木灰自然落于器表形成的温润青翠开片。' : 'Natural pine ash melts into soft translucent jade crackle.' },
  { name: isZh.value ? '铁赤 · Iron Ochre' : 'Kiln Iron Ochre', color: '#9E5A40', temp: '1,300°C', note: isZh.value ? '含铁原矿土在还原焰下烧制出赤褐粗粝肌理。' : 'Iron-rich mountain clay toasted to rustic red-ochre.' },
  { name: isZh.value ? '炭黑 · Smoked Carbon' : 'Smoked Kuro', color: '#38322C', temp: '1,180°C', note: isZh.value ? '出窑前闷窑渗碳，赋予器皿丝绸般的哑光黑。' : 'Post-firing carbon reduction yields velvety matte charcoal.' },
])
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-serif"
    :class="dark ? 'bg-[#1A1715] text-[#EDE6DC]' : 'bg-[#F2EDE4] text-[#38322C]'"
  >
    <!-- 顶部静谧标头 -->
    <header class="px-5 py-4 border-b flex items-center justify-between text-xs font-sans tracking-widest uppercase" :class="dark ? 'border-[#312B26]' : 'border-[#DDD4C6]'">
      <span>TSUCHI ATELIER · {{ isZh ? '土与窑' : 'KYOTO KILN' }}</span>
      <span class="opacity-60">{{ isZh ? '单页风物志' : 'SINGLE SCROLL ARCHIVE' }}</span>
    </header>

    <!-- 1. Hero 侘寂导语 -->
    <section class="px-5 py-12 @3xl:px-12 space-y-5">
      <div class="text-xs font-sans uppercase tracking-[0.25em] text-[#9E5A40]">
        {{ isZh ? '72 小时松木穴窑柴烧' : '72-HOUR WOOD-FIRED ANAGAMA KILN' }}
      </div>
      <h1 class="text-3xl @3xl:text-5xl font-light leading-snug">
        {{ isZh ? '泥土记住火焰的温度，器物安放日常的呼吸。' : 'Clay remembers the flame; vessels hold quiet daily rituals.' }}
      </h1>
      <p class="text-sm font-sans opacity-75 max-w-2xl leading-relaxed">
        {{ isZh ? '我们在京都左京区延续四代手工拉坯工艺。不设繁复弹窗，只顺着时间与器物从上至下静静陈列。' : 'Four generations of wheel-thrown stoneware in Sakyo-ku. Presented in one continuous, unhurried scroll.' }}
      </p>
    </section>

    <!-- 2. 交互釉色标本墙 -->
    <section class="px-5 py-8 @3xl:px-12 border-t" :class="dark ? 'border-[#312B26]' : 'border-[#DDD4C6]'">
      <h2 class="text-lg font-bold mb-4 font-sans">{{ isZh ? '当季柴烧釉色标本' : 'Seasonal Wood-Kiln Glazes' }}</h2>
      <div class="grid gap-4 @md:grid-cols-3 font-sans">
        <button
          v-for="(g, idx) in glazes"
          :key="g.name"
          type="button"
          @click="selectedGlaze = idx"
          class="text-left rounded-2xl border p-4 space-y-3 transition-all cursor-pointer"
          :class="[
            selectedGlaze === idx ? 'border-[#9E5A40] ring-1 ring-[#9E5A40]' : (dark ? 'border-[#312B26]' : 'border-[#DDD4C6]'),
            dark ? 'bg-[#231E1B]' : 'bg-white/75',
          ]"
        >
          <div class="h-10 w-10 rounded-full border border-black/10" :style="{ backgroundColor: g.color }" />
          <div>
            <div class="font-bold text-sm">{{ g.name }}</div>
            <div class="text-[11px] font-mono opacity-60">{{ g.temp }}</div>
          </div>
          <p class="text-xs opacity-75 leading-relaxed">{{ g.note }}</p>
        </button>
      </div>
    </section>

    <!-- 3. 制器工序纵向流程图 -->
    <section class="px-5 py-8 @3xl:px-12 border-t font-sans" :class="dark ? 'border-[#312B26]' : 'border-[#DDD4C6]'">
      <h2 class="text-lg font-bold mb-4">{{ isZh ? '手造四步骤' : 'Four-Stage Craft' }}</h2>
      <div class="grid gap-3 @md:grid-cols-4 text-xs">
        <div
          v-for="step in [
            { num: 'I', label: isZh ? '采土陈腐' : 'Clay Aging', desc: isZh ? '信乐原生矿土静置陈腐 180 天。' : 'Mineral-rich earth aged 180 days.' },
            { num: 'II', label: isZh ? '踢辘轳拉坯' : 'Kick Wheel', desc: isZh ? '留存指腹轻抚的螺旋拉坯纹路。' : 'Hand-thrown without electric guides.' },
            { num: 'III', label: isZh ? '阴干修坯' : 'Leather Trim', desc: isZh ? '自然风干七日后削出利落足圈。' : 'Trimmed foot rings after 7-day dry.' },
            { num: 'IV', label: isZh ? '三昼夜入窑' : '72h Firing', desc: isZh ? '赤松木添柴至千三百度化灰成釉。' : 'Red pine firing to 1,300°C.' },
          ]"
          :key="step.num"
          class="rounded-xl border p-3.5 space-y-1"
          :class="dark ? 'border-[#312B26]' : 'border-[#DDD4C6] bg-white/50'"
        >
          <span class="font-serif italic text-[#9E5A40] text-sm">{{ step.num }}</span>
          <div class="font-bold">{{ step.label }}</div>
          <p class="opacity-70">{{ step.desc }}</p>
        </div>
      </div>
    </section>

    <!-- 4. 拉坯工坊体验一键预约 -->
    <section class="px-5 py-10 @3xl:px-12 border-t font-sans" :class="dark ? 'border-[#312B26]' : 'border-[#DDD4C6]'">
      <div class="rounded-2xl border p-5 flex flex-col @md:flex-row items-start @md:items-center justify-between gap-4" :class="dark ? 'border-[#312B26] bg-[#231E1B]' : 'border-[#DDD4C6] bg-white'">
        <div>
          <h3 class="font-bold text-sm">{{ isZh ? '预约周末手工拉坯私教体验课' : 'Book Weekend Private Wheel Session' }}</h3>
          <p class="text-xs opacity-70 mt-1">{{ isZh ? '每场仅限 4 人，含两件作品代烧及全球寄送。' : 'Max 4 guests · includes kiln firing & parcel shipping for 2 pieces.' }}</p>
        </div>
        <button
          type="button"
          @click="bookedSession = !bookedSession"
          class="rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer shrink-0 transition-colors"
          :class="bookedSession ? 'bg-emerald-600 text-white' : 'bg-[#9E5A40] text-white'"
        >
          {{ bookedSession ? (isZh ? '✓ 已预约周六 14:00 场次' : '✓ Reserved Sat 14:00') : (isZh ? '预约体验席位' : 'Book Seat') }}
        </button>
      </div>
    </section>
  </div>
</template>
