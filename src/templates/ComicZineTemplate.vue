<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 37：美式复古漫画出版社 (KAPOW! COMICS)
 * 风格流派：波普网点漫画分镜风、对话气泡与粗黑框线
 * 包含 4 个可浏览网页：连载新刊 (issues)、英雄图鉴 (heroes)、创作者 (creators)、漫画商店 (store)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'issues')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const comicBag = ref(0)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'KAPOW! COMICS',
        nav: [
          { id: 'issues', label: '连载新刊' },
          { id: 'heroes', label: '英雄图鉴' },
          { id: 'creators', label: '作者专栏' },
          { id: 'store', label: '实体店' },
        ],
        bubble: 'POW!! 第 100 期纪念特刊今日上架！',
        issues: [
          { title: '《星际快递侠 #100》', price: '¥38', tag: '热卖' },
          { title: '《量子侦探社 #42》', price: '¥32', tag: '新作' },
        ],
        heroes: ['星际快递侠 · 音速滑板', '量子侦探 · 时间回溯'],
        creators: ['主笔：Jack Lee · 12 年美漫分镜经验', '色彩：Mina · 波普网点大师'],
      }
    : {
        brand: 'KAPOW! COMICS',
        nav: [
          { id: 'issues', label: 'Issues' },
          { id: 'heroes', label: 'Heroes' },
          { id: 'creators', label: 'Creators' },
          { id: 'store', label: 'Shop' },
        ],
        bubble: 'POW!! ISSUE #100 COLLECTOR EDITION OUT TODAY!',
        issues: [
          { title: 'ASTRO COURIER #100', price: '$5.99', tag: 'HOT' },
          { title: 'QUANTUM DETECTIVE #42', price: '$4.99', tag: 'NEW' },
        ],
        heroes: ['Astro Courier · Supersonic Hoverboard', 'Quantum Sleuth · Time Rewind'],
        creators: ['Pencils: Jack Lee', 'Halftone Colors: Mina'],
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#181622] text-white' : 'bg-[#FFF3B0] text-black']">
    <div class="mx-auto max-w-5xl space-y-5">
      <header class="flex flex-wrap items-center justify-between gap-2 border-[3px] border-black bg-red-500 px-4 py-2.5 text-white shadow-[4px_4px_0px_0px_#000]">
        <button type="button" @click="goPage('issues')" class="font-black italic text-base cursor-pointer">💥 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-black uppercase">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="border-2 border-black px-2.5 py-0.5 cursor-pointer" :class="page === item.id ? 'bg-yellow-300 text-black' : 'bg-white text-black'">
            {{ item.label }}
          </button>
        </nav>
        <span class="border-2 border-black bg-cyan-300 px-2 py-0.5 text-xs font-black text-black">BAG {{ comicBag }}</span>
      </header>

      <div v-if="page === 'issues'" class="space-y-4">
        <div class="inline-block rounded-2xl border-[3px] border-black bg-white px-5 py-3 text-sm font-black text-black shadow-[4px_4px_0px_0px_#000]">
          💬 {{ copy.bubble }}
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
          <div v-for="iss in copy.issues" :key="iss.title" class="border-[3px] border-black bg-white p-5 text-black shadow-[5px_5px_0px_0px_#000] flex justify-between items-center">
            <div>
              <span class="bg-red-500 px-2 py-0.5 text-[10px] font-black text-white">{{ iss.tag }}</span>
              <div class="mt-2 text-lg font-black">{{ iss.title }}</div>
            </div>
            <button type="button" @click="comicBag++" class="border-2 border-black bg-yellow-300 px-3 py-1.5 text-xs font-black cursor-pointer">
              + {{ iss.price }}
            </button>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'heroes'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="h in copy.heroes" :key="h" class="border-[3px] border-black bg-cyan-300 p-5 text-black font-black shadow-[4px_4px_0px_0px_#000]">
          ⚡ {{ h }}
        </div>
      </div>

      <div v-else-if="page === 'creators'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="c in copy.creators" :key="c" class="border-[3px] border-black bg-white p-5 text-black font-black shadow-[4px_4px_0px_0px_#000]">
          ✏️ {{ c }}
        </div>
      </div>

      <div v-else class="border-[3px] border-black bg-white p-6 text-black text-center font-black shadow-[5px_5px_0px_0px_#000]">
        🛒 BAG ITEMS: {{ comicBag }} — COLLECTOR PRINT SHIPPING WORLDWIDE!
      </div>
    </div>
  </div>
</template>
