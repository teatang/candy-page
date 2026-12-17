<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 42：黑白纪实摄影师画廊 (SILVER HALIDE)
 * 风格流派：暗房银盐极简摄影风、纯黑白灰阶与焦距 EXIF 参数
 * 包含 4 个可浏览网页：展览画廊 (gallery)、专题系列 (series)、暗房工艺 (darkroom)、收藏版画 (prints)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'gallery')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const selectedShot = ref(0)
const printCart = ref(0)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'SILVER HALIDE · 摄影展',
        nav: [
          { id: 'gallery', label: '展览画廊' },
          { id: 'series', label: '专题系列' },
          { id: 'darkroom', label: '暗房工艺' },
          { id: 'prints', label: '收藏版画' },
        ],
        shots: [
          { title: '《冬日渡口》', exif: 'Leica M6 · 35mm f/2 · Ilford HP5 400' },
          { title: '《雨后电车线》', exif: 'Hasselblad 500C/M · 80mm f/2.8 · Tri-X' },
          { title: '《午夜站台》', exif: 'Leica M6 · 50mm f/1.4 · Kodak T-Max' },
        ],
        darkroomNote: '全部作品于东京暗房采用重磅巴莱塔银盐相纸手工显影放大。',
      }
    : {
        brand: 'SILVER HALIDE',
        nav: [
          { id: 'gallery', label: 'Gallery' },
          { id: 'series', label: 'Series' },
          { id: 'darkroom', label: 'Darkroom' },
          { id: 'prints', label: 'Prints' },
        ],
        shots: [
          { title: 'Winter Ferry Pier', exif: 'Leica M6 · 35mm f/2 · Ilford HP5 400' },
          { title: 'Tramlines After Rain', exif: 'Hasselblad 500C/M · 80mm · Tri-X' },
          { title: 'Midnight Platform', exif: 'Leica M6 · 50mm f/1.4 · T-Max 400' },
        ],
        darkroomNote: 'Hand-printed on heavyweight fiber-base baryta silver gelatin paper.',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-black text-zinc-100' : 'bg-zinc-100 text-zinc-950']">
    <div class="mx-auto max-w-5xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-xs font-mono tracking-widest uppercase" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
        <button type="button" @click="goPage('gallery')" class="font-bold cursor-pointer">📷 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-3">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="cursor-pointer" :class="page === item.id ? 'underline underline-offset-8 font-bold' : 'opacity-60 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span>PRINTS ({{ printCart }})</span>
      </header>

      <div v-if="page === 'gallery'" class="space-y-5">
        <div class="aspect-[16/9] border flex flex-col justify-between p-6 bg-gradient-to-br from-zinc-900 via-zinc-800 to-black text-zinc-100" :class="dark ? 'border-zinc-700' : 'border-zinc-400'">
          <span class="font-mono text-[10px] opacity-60">FRAME 0{{ selectedShot + 1 }}</span>
          <div class="font-serif text-2xl @3xl:text-4xl text-center">{{ copy.shots[selectedShot].title }}</div>
          <span class="font-mono text-[11px] text-right opacity-75">{{ copy.shots[selectedShot].exif }}</span>
        </div>
        <div class="flex flex-wrap gap-2">
          <button v-for="(sh, idx) in copy.shots" :key="sh.title" type="button" @click="selectedShot = idx" class="border px-3 py-1.5 text-xs font-mono cursor-pointer" :class="selectedShot === idx ? (dark ? 'bg-white text-black' : 'bg-black text-white') : (dark ? 'border-zinc-800' : 'border-zinc-300')">
            0{{ idx + 1 }} · {{ sh.title }}
          </button>
        </div>
      </div>

      <div v-else-if="page === 'series'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="sh in copy.shots" :key="sh.title" class="border p-5 space-y-2" :class="dark ? 'border-zinc-800' : 'border-zinc-300 bg-white'">
          <div class="font-serif text-lg">{{ sh.title }}</div>
          <div class="font-mono text-[11px] opacity-65">{{ sh.exif }}</div>
        </div>
      </div>

      <div v-else-if="page === 'darkroom'" class="border p-8 text-center font-serif text-lg" :class="dark ? 'border-zinc-800' : 'border-zinc-300 bg-white'">
        {{ copy.darkroomNote }}
      </div>

      <div v-else class="border p-8 text-center space-y-4" :class="dark ? 'border-zinc-800' : 'border-zinc-300 bg-white'">
        <div class="font-serif text-lg">{{ copy.shots[selectedShot].title }} · Signed Edition / 25</div>
        <button type="button" @click="printCart++" class="border px-6 py-2 text-xs font-mono uppercase cursor-pointer" :class="dark ? 'border-white bg-white text-black' : 'border-black bg-black text-white'">
          + Collect Print ($420)
        </button>
      </div>
    </div>
  </div>
</template>
