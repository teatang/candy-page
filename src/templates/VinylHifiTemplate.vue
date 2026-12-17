<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 15：胶片唱片与 Hi-Fi 音响 (ANALOGUE ECHO)
 * 风格流派：暖黑胶模拟音频、胡桃木与琥珀真空管光泽、黑胶唱片旋转视觉
 * 包含 4 个可浏览网页：精选黑胶 (records)、胆机设备 (gear)、试听室 (listening)、黑胶俱乐部 (club)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'records')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const spinning = ref(true)
const bag = ref(1)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'ANALOGUE ECHO',
        nav: [
          { id: 'records', label: '精选黑胶' },
          { id: 'gear', label: '胆机设备' },
          { id: 'listening', label: '试听预约' },
          { id: 'club', label: '月度黑胶会' },
        ],
        title: '听见真空管里的温暖模拟声场',
        desc: '180g 德国首版重压黑胶、手工胡桃木黑胶唱机与 A 类纯甲类胆机，还原呼吸级录音室现场。',
        album: 'Blue Train (1957 Mono Remaster)',
        price: '¥320',
        gearList: [
          { name: 'ECHO-T1 300B 真空管功放', spec: '2 × 8W 纯甲类单端输出', price: '¥14,800' },
          { name: 'WALNUT-MK2 皮带直驱唱盘', spec: 'Ortofon 2M Red 动磁唱头', price: '¥6,200' },
        ],
        roomNote: '全声学扩散吸音听音室 · 支持自带唱片试听',
        clubPerks: ['每月严选 1 张限量彩胶直邮', '免费超声波唱片清洗服务'],
      }
    : {
        brand: 'ANALOGUE ECHO',
        nav: [
          { id: 'records', label: 'Records' },
          { id: 'gear', label: 'Hi-Fi Gear' },
          { id: 'listening', label: 'Listening Room' },
          { id: 'club', label: 'Vinyl Club' },
        ],
        title: 'Warm Vacuum-Tube Fidelity & 180g Pressed Vinyl',
        desc: 'Audiophile-grade German pressings, walnut belt-drive turntables, and Class-A tube amplification.',
        album: 'Blue Train (1957 Mono Remaster)',
        price: '$46',
        gearList: [
          { name: 'ECHO-T1 300B Tube Amplifier', spec: '2 × 8W Pure Class-A SET', price: '$2,100' },
          { name: 'WALNUT-MK2 Belt Turntable', spec: 'Ortofon 2M Red Cartridge', price: '$890' },
        ],
        roomNote: 'Acoustically treated cedar listening room · Bring your own records',
        clubPerks: ['1 curated limited-edition LP shipped monthly', 'Complimentary ultrasonic record cleaning'],
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#171311] text-[#F5EBE0]' : 'bg-[#F4EDE4] text-[#2B211B]']">
    <div class="mx-auto max-w-5xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-amber-900/40' : 'border-stone-300'">
        <button type="button" @click="goPage('records')" class="font-serif text-base font-bold tracking-wider cursor-pointer">◉ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-amber-600 text-white' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span class="text-xs font-mono">BAG ({{ bag }})</span>
      </header>

      <div v-if="page === 'records'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-8 @3xl:items-center">
        <div class="@3xl:col-span-6 space-y-4">
          <h1 class="font-serif text-2xl @xl:text-3xl @3xl:text-4xl font-bold leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed">{{ copy.desc }}</p>
          <div class="flex items-center gap-3 pt-2">
            <button type="button" @click="bag++" class="rounded-full bg-amber-600 px-5 py-2.5 text-xs font-bold text-white cursor-pointer">
              + {{ copy.price }} · {{ copy.album }}
            </button>
            <button type="button" @click="spinning = !spinning" class="rounded-full border px-4 py-2.5 text-xs font-mono cursor-pointer" :class="dark ? 'border-amber-700' : 'border-stone-400'">
              {{ spinning ? '❚❚ PAUSE' : '▶ SPIN' }}
            </button>
          </div>
        </div>
        <div class="@3xl:col-span-6 flex justify-center">
          <div class="relative h-56 w-56 rounded-full bg-zinc-900 border-8 border-zinc-800 shadow-2xl flex items-center justify-center" :class="spinning ? 'animate-spin' : ''" style="animation-duration: 8s">
            <div class="h-20 w-20 rounded-full bg-amber-600 flex items-center justify-center text-[10px] font-mono text-white text-center p-2">
              33⅓ RPM
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'gear'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="g in copy.gearList" :key="g.name" class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-amber-900/40 bg-[#221C18]' : 'border-stone-300 bg-white'">
          <div class="font-serif text-lg font-bold">{{ g.name }}</div>
          <div class="text-xs opacity-70">{{ g.spec }}</div>
          <div class="pt-2 flex justify-between items-center">
            <span class="font-mono font-bold text-amber-600">{{ g.price }}</span>
            <button type="button" @click="bag++" class="rounded-full bg-amber-600 px-3 py-1 text-xs text-white cursor-pointer">+ Add</button>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'listening'" class="rounded-2xl border p-8 text-center space-y-3" :class="dark ? 'border-amber-900/40 bg-[#221C18]' : 'border-stone-300 bg-white'">
        <div class="text-2xl">🎧</div>
        <div class="font-serif text-xl">{{ copy.roomNote }}</div>
      </div>

      <div v-else class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="p in copy.clubPerks" :key="p" class="rounded-2xl border p-6 text-sm font-medium" :class="dark ? 'border-amber-900/40 bg-[#221C18]' : 'border-stone-300 bg-white'">
          ✦ {{ p }}
        </div>
      </div>
    </div>
  </div>
</template>
