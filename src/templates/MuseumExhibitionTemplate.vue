<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 44：当代数字艺术双年展 (KUNSTHALLE 26)
 * 风格流派：瑞士展览海报大字体风、荧光橙红几何海报与语音导览
 * 包含 4 个可浏览网页：正在展出 (exhibitions)、艺术家 (artists)、语音导览 (audio)、购票参观 (tickets)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'exhibitions')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const ticketCount = ref(2)
const audioPlaying = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'KUNSTHALLE // 26',
        nav: [
          { id: 'exhibitions', label: '正在展出' },
          { id: 'artists', label: '参展艺术家' },
          { id: 'audio', label: '语音导览' },
          { id: 'tickets', label: '在线购票' },
        ],
        title: '光的折射：算法、空间与未来雕塑双年展',
        dates: '2026.10.01 — 2027.02.28 · 3号主展厅',
        artists: ['Refik Anadol · 数据雕塑', ' teamLab · 沉浸光影矩阵', '林一凡 · 动态金属装置'],
        audioNote: audioPlaying.value ? '▶ 正在播放：展厅 A01《棱镜回声》中文导览 (03:42)' : '点击收听 12 件重点展品语音导览',
      }
    : {
        brand: 'KUNSTHALLE // 26',
        nav: [
          { id: 'exhibitions', label: 'Exhibitions' },
          { id: 'artists', label: 'Artists' },
          { id: 'audio', label: 'Audio Guide' },
          { id: 'tickets', label: 'Tickets' },
        ],
        title: 'Refractions of Light: Algorithmic Space & Sculpture',
        dates: 'OCT 01, 2026 — FEB 28, 2027 · HALL 03',
        artists: ['Refik Anadol · Data Sculpture', 'teamLab · Light Matrix', 'Yifan Lin · Kinetic Metal'],
        audioNote: audioPlaying.value ? '▶ Playing: Room A01 "Prism Echoes" Guide (03:42)' : 'Tap to listen to curator audio notes',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#121212] text-white' : 'bg-[#F3F2EE] text-black']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b-2 pb-3" :class="dark ? 'border-white' : 'border-black'">
        <button type="button" @click="goPage('exhibitions')" class="text-sm font-black tracking-tighter cursor-pointer">{{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-black uppercase">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 cursor-pointer" :class="page === item.id ? 'bg-[#FF4D00] text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'exhibitions'" class="space-y-6">
        <div class="bg-[#FF4D00] p-6 @3xl:p-10 text-white space-y-3">
          <div class="font-mono text-xs">{{ copy.dates }}</div>
          <h1 class="text-2xl @xl:text-4xl @5xl:text-5xl font-black leading-none">{{ copy.title }}</h1>
        </div>
      </div>

      <div v-else-if="page === 'artists'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="(a, i) in copy.artists" :key="a" class="border-2 p-5 font-black" :class="dark ? 'border-white' : 'border-black bg-white'">
          <div class="text-xs text-[#FF4D00] mb-1">0{{ i + 1 }}</div>
          {{ a }}
        </div>
      </div>

      <div v-else-if="page === 'audio'" class="border-2 p-8 text-center space-y-4" :class="dark ? 'border-white' : 'border-black bg-white'">
        <div class="text-sm font-bold">{{ copy.audioNote }}</div>
        <button type="button" @click="audioPlaying = !audioPlaying" class="bg-[#FF4D00] px-6 py-2.5 text-xs font-black uppercase text-white cursor-pointer">
          {{ audioPlaying ? '❚❚ PAUSE GUIDE' : '▶ PLAY AUDIO' }}
        </button>
      </div>

      <div v-else class="border-2 p-8 text-center space-y-4" :class="dark ? 'border-white' : 'border-black bg-white'">
        <div class="flex justify-center items-center gap-4 text-lg font-black">
          <button type="button" @click="ticketCount = Math.max(1, ticketCount - 1)" class="border-2 px-3 py-1 cursor-pointer">-</button>
          <span>{{ ticketCount }} × ¥120</span>
          <button type="button" @click="ticketCount++" class="border-2 px-3 py-1 cursor-pointer">+</button>
        </div>
      </div>
    </div>
  </div>
</template>
