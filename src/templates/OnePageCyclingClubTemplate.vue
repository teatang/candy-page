<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #67：阿尔卑斯公路自行车俱乐部 (Veloce Alpine Cycling Collective)
 * 特点：瑞士户外竞技黄黑美学，单页顺畅展示爬升里程、周末约骑路线选择器、队服参数与车手入会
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
const selectedRouteIdx = ref(0)
const joinedConvoy = ref(false)

const routes = computed(() => [
  { name: isZh.value ? '松花湖环山拉练线' : 'Stelvio Ridge Tempo Loop', dist: '92 km', elev: '1,680 m', speed: '31 km/h' },
  { name: isZh.value ? '清晨咖啡轻骑线' : 'Dawn Espresso Peloton', dist: '48 km', elev: '420 m', speed: '26 km/h' },
  { name: isZh.value ? '高难度碎石破风挑战' : 'Alpine Gravel Century', dist: '135 km', elev: '2,450 m', speed: '28 km/h' },
])
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#121215] text-zinc-100' : 'bg-[#F4F4F0] text-zinc-900'"
  >
    <header class="px-5 py-4 border-b flex items-center justify-between text-xs font-mono uppercase tracking-widest" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
      <span class="font-black">VELOCE // CC</span>
      <span class="rounded bg-[#EAB308] px-2 py-0.5 text-black font-bold">GPX VERIFIED</span>
    </header>

    <!-- 1. Hero 首屏与骑行实时数据带 -->
    <section class="px-5 py-10 @3xl:px-10 space-y-5">
      <h1 class="text-3xl @3xl:text-5xl font-black uppercase tracking-tight leading-none">
        {{ isZh ? '破风而行，直到云海之上。' : 'CHASE THE PASS. OWN THE DESCENT.' }}
      </h1>
      <p class="text-sm opacity-75 max-w-2xl">
        {{ isZh ? '每周六 06:00 准时发车。无需来回切页，滑到底即可预览周末精选路书、后勤保障车配置与年度俱乐部招募。' : 'Saturday 06:00 sharp rollout. Scroll through weekend GPX routes, support car specs, and membership registration.' }}
      </p>
      <div class="grid gap-3 @md:grid-cols-3 font-mono text-xs">
        <div class="rounded-xl p-3.5 border" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
          <div class="opacity-60">{{ isZh ? '年度累计爬升' : 'CLUB CLIMBING' }}</div>
          <div class="text-xl font-black text-[#EAB308]">428,900 m</div>
        </div>
        <div class="rounded-xl p-3.5 border" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
          <div class="opacity-60">{{ isZh ? '在籍车手' : 'ACTIVE RIDERS' }}</div>
          <div class="text-xl font-black">312</div>
        </div>
        <div class="rounded-xl p-3.5 border" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
          <div class="opacity-60">{{ isZh ? '电摩领航 + 补给车' : 'SUPPORT VAN' }}</div>
          <div class="text-xl font-black text-emerald-500">100% COVERED</div>
        </div>
      </div>
    </section>

    <!-- 2. 本周约骑路书切换展示 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-4" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
      <h2 class="text-lg font-black uppercase">{{ isZh ? '周末精选骑行路线（单页点击预览参数）' : 'Weekend Route Lineup' }}</h2>
      <div class="grid gap-3 @md:grid-cols-3">
        <button
          v-for="(r, idx) in routes"
          :key="r.name"
          type="button"
          @click="selectedRouteIdx = idx"
          class="text-left rounded-xl border p-4 cursor-pointer transition-all"
          :class="[
            selectedRouteIdx === idx ? 'border-[#EAB308] ring-2 ring-[#EAB308]/40' : (dark ? 'border-zinc-800' : 'border-zinc-300'),
            dark ? 'bg-zinc-900' : 'bg-white',
          ]"
        >
          <div class="text-xs font-mono text-[#EAB308] font-bold">ROUTE 0{{ idx + 1 }}</div>
          <div class="text-sm font-bold mt-1">{{ r.name }}</div>
          <div class="text-xs font-mono opacity-75 mt-2 flex justify-between">
            <span>{{ r.dist }}</span>
            <span>↑ {{ r.elev }}</span>
          </div>
        </button>
      </div>
      <div class="rounded-xl p-3.5 text-xs font-mono flex flex-wrap justify-between gap-2 bg-[#EAB308]/15 border border-[#EAB308]/40">
        <span>{{ isZh ? '当前选中配速分组：' : 'Selected Pace Group:' }} <strong>{{ routes[selectedRouteIdx].speed }}</strong></span>
        <span>{{ isZh ? '出发点：北山单车咖啡基地 06:00' : 'Meetup: Basecamp Espresso 06:00' }}</span>
      </div>
    </section>

    <!-- 3. 加入车队行动条 -->
    <section class="px-5 py-8 @3xl:px-10 border-t flex flex-col @md:flex-row items-start @md:items-center justify-between gap-4" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
      <div>
        <h3 class="font-bold text-sm">{{ isZh ? '领取本周六晨骑电子号码牌' : 'Claim Saturday Peloton Rider Pass' }}</h3>
        <p class="text-xs opacity-70">{{ isZh ? '含运动保险、终点冰美式补给与专业摄影师跟拍。' : 'Includes ride insurance, finish-line cold brew & pro photography.' }}</p>
      </div>
      <button
        type="button"
        @click="joinedConvoy = !joinedConvoy"
        class="rounded-xl px-5 py-2.5 text-xs font-black uppercase cursor-pointer"
        :class="joinedConvoy ? 'bg-emerald-500 text-white' : 'bg-[#EAB308] text-black'"
      >
        {{ joinedConvoy ? (isZh ? '✓ 已报名本周六拉练' : '✓ Registered for Saturday') : (isZh ? '加入本周拉练' : 'Join Peloton') }}
      </button>
    </section>
  </div>
</template>
