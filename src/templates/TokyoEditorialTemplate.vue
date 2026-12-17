<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 12：东京杂志街头潮流志 (Tokyo Streetwear Editorial)
 * 风格流派：原宿潮流拼贴、高对比竖排日系编号、明黄/电光蓝/黑胶条幅
 * 包含 4 个可浏览网页：本期特辑 (cover)、街拍图鉴 (lookbook)、联名企划 (collabs)、快闪店 (popup)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'cover')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const district = ref<'ALL' | 'SHIBUYA' | 'HARAJUKU'>('ALL')
const rsvpDone = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'KINETIC // 東京',
        nav: [
          { id: 'cover', label: '本期特辑' },
          { id: 'lookbook', label: '街拍图鉴' },
          { id: 'collabs', label: '联名企划' },
          { id: 'popup', label: '快闪空间' },
        ],
        vol: 'VOL.088 · AUTUMN ISSUE',
        title: '原宿街头的机能剪裁与反叛色彩实验',
        desc: '聚焦 2026 东京新锐设计师群体：解构工装廓形、高反光尼龙与荧光色带的都市碰撞。',
        cta: '查看全部街拍',
        snaps: [
          { loc: 'SHIBUYA', look: 'LOOK 01 · 机能多袋冲锋衣', tag: 'SHIBUYA CROSSING' },
          { loc: 'HARAJUKU', look: 'LOOK 02 · 荧光绿解构卫衣', tag: 'CAT STREET' },
          { loc: 'SHIBUYA', look: 'LOOK 03 · 宽腿工装降落伞裤', tag: 'MIYASHITA PARK' },
        ],
        collabs: [
          { brand: 'KINETIC × NITRO RUN', drop: '12.24 限量 300 双', status: '即将抽签' },
          { brand: 'KINETIC × STUDIO 404', drop: '机能斜挎包胶囊系列', status: '现货发售' },
        ],
        popupInfo: '东京都涩谷区神宫前 4-25-1 · 周末限时 48 小时开放',
        rsvpBtn: rsvpDone.value ? '已登记快闪入场券 ✓' : '领取快闪优先入场券',
      }
    : {
        brand: 'KINETIC // TOKYO',
        nav: [
          { id: 'cover', label: 'Feature' },
          { id: 'lookbook', label: 'Lookbook' },
          { id: 'collabs', label: 'Collabs' },
          { id: 'popup', label: 'Pop-Up' },
        ],
        vol: 'VOL.088 · AUTUMN ISSUE',
        title: 'Harajuku Technical Tailoring & Neon Layering',
        desc: 'Spotlight on Tokyo’s 2026 vanguard labels: deconstructed utility silhouettes, ripstop nylon, and kinetic street hues.',
        cta: 'VIEW LOOKBOOK',
        snaps: [
          { loc: 'SHIBUYA', look: 'LOOK 01 · Multi-Pocket Tech Shell', tag: 'SHIBUYA CROSSING' },
          { loc: 'HARAJUKU', look: 'LOOK 02 · Acid Cutaway Hoodie', tag: 'CAT STREET' },
          { loc: 'SHIBUYA', look: 'LOOK 03 · Parachute Cargo Trouser', tag: 'MIYASHITA PARK' },
        ],
        collabs: [
          { brand: 'KINETIC × NITRO RUN', drop: 'Dec 24 · Limited 300 Pairs', status: 'Raffle Open' },
          { brand: 'KINETIC × STUDIO 404', drop: 'Ripstop Sling Capsule', status: 'In Stock' },
        ],
        popupInfo: '4-25-1 Jingumae, Shibuya-ku, Tokyo · 48-Hour Weekend Pop-Up',
        rsvpBtn: rsvpDone.value ? 'Priority Pass Claimed ✓' : 'Claim Pop-Up Entry Pass',
      },
)

const filteredSnaps = computed(() =>
  district.value === 'ALL' ? copy.value.snaps : copy.value.snaps.filter((s) => s.loc === district.value),
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0E0E10] text-zinc-100' : 'bg-[#F5F5F0] text-zinc-950']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-y-2 py-2.5" :class="dark ? 'border-yellow-400' : 'border-zinc-950'">
        <button type="button" @click="goPage('cover')" class="font-black tracking-tighter text-base @3xl:text-lg cursor-pointer">{{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-black uppercase">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 cursor-pointer" :class="page === item.id ? 'bg-yellow-400 text-black' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span class="hidden @2xl:inline font-mono text-[11px] font-bold">{{ copy.vol }}</span>
      </header>

      <div v-if="page === 'cover'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-6">
        <div class="@3xl:col-span-7 space-y-4">
          <span class="inline-block bg-blue-600 px-3 py-1 text-[11px] font-black text-white uppercase tracking-widest">STREET ZINE // 088</span>
          <h1 class="text-2xl @xl:text-4xl @5xl:text-5xl font-black leading-[1.08] tracking-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 leading-relaxed">{{ copy.desc }}</p>
          <button type="button" @click="goPage('lookbook')" class="bg-yellow-400 px-6 py-2.5 text-xs font-black uppercase text-black cursor-pointer hover:brightness-95">
            {{ copy.cta }} →
          </button>
        </div>
        <div class="@3xl:col-span-5 grid grid-cols-1 gap-3">
          <div v-for="(snap, idx) in copy.snaps" :key="snap.look" @click="goPage('lookbook')" class="border-2 p-4 flex justify-between items-center cursor-pointer" :class="[dark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-950 bg-white', idx === 0 ? 'border-l-8 border-l-yellow-400' : '']">
            <div>
              <div class="font-mono text-[10px] opacity-60">{{ snap.tag }}</div>
              <div class="text-sm font-black mt-0.5">{{ snap.look }}</div>
            </div>
            <span class="font-mono text-xs font-bold text-blue-500">0{{ idx + 1 }}</span>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'lookbook'" class="space-y-4">
        <div class="flex flex-wrap justify-between items-center gap-2">
          <h2 class="text-xl font-black uppercase">{{ copy.nav[1].label }}</h2>
          <div class="flex gap-1.5 text-xs font-black">
            <button v-for="d in (['ALL', 'SHIBUYA', 'HARAJUKU'] as const)" :key="d" type="button" @click="district = d" class="border-2 px-3 py-1 cursor-pointer" :class="[dark ? 'border-zinc-700' : 'border-black', district === d ? 'bg-yellow-400 text-black' : '']">
              {{ d }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="(snap, i) in filteredSnaps" :key="snap.look" class="border-2 p-4 space-y-3" :class="dark ? 'border-zinc-700 bg-zinc-900' : 'border-black bg-white'">
            <div class="h-28 flex items-center justify-center font-black text-3xl" :class="i % 2 === 0 ? 'bg-yellow-400 text-black' : 'bg-blue-600 text-white'">0{{ i + 1 }}</div>
            <div class="text-sm font-black">{{ snap.look }}</div>
            <div class="font-mono text-[11px] opacity-65">{{ snap.tag }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'collabs'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="c in copy.collabs" :key="c.brand" class="border-2 p-6 space-y-3" :class="dark ? 'border-yellow-400/70 bg-zinc-900' : 'border-black bg-white'">
          <span class="bg-blue-600 px-2 py-0.5 text-[10px] font-black text-white">{{ c.status }}</span>
          <div class="text-lg font-black">{{ c.brand }}</div>
          <div class="font-mono text-xs opacity-75">{{ c.drop }}</div>
        </div>
      </div>

      <div v-else class="border-2 p-6 @3xl:p-8 space-y-4 text-center" :class="dark ? 'border-yellow-400 bg-zinc-900' : 'border-black bg-white'">
        <div class="font-mono text-xs font-bold text-blue-500">SHIBUYA POP-UP</div>
        <h2 class="text-xl @3xl:text-2xl font-black">{{ copy.popupInfo }}</h2>
        <button type="button" @click="rsvpDone = true" class="px-6 py-3 text-xs font-black uppercase cursor-pointer" :class="rsvpDone ? 'bg-emerald-500 text-black' : 'bg-yellow-400 text-black'">
          {{ copy.rsvpBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
