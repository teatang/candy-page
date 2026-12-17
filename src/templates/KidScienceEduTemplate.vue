<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 27：趣味儿童科学探索馆 (WONDERLAB KIDS)
 * 风格流派：明快积木插画童趣交互风、大圆角明黄天蓝、互动科普实验
 * 包含 4 个可浏览网页：探索实验室 (labs)、趣味实验 (experiments)、成长勋章 (badges)、家长指南 (parents)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'labs')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const stars = ref(15)
const volcanoStage = ref<'ready' | 'erupted'>('ready')

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'WONDERLAB 奇趣科学',
        nav: [
          { id: 'labs', label: '探索乐园' },
          { id: 'experiments', label: '动手实验' },
          { id: 'badges', label: '科学勋章' },
          { id: 'parents', label: '家长指南' },
        ],
        title: '把客厅变成小小科学家的宇宙实验室！',
        desc: '专为 6-12 岁孩子设计的 3D 互动科学实验：火山为什么喷发？彩虹是怎么折射出来的？',
        labs: [
          { icon: '🌋', name: '小苏打火山实验室', color: 'bg-amber-400/20 border-amber-400' },
          { icon: '🚀', name: '气球反冲力火箭', color: 'bg-sky-400/20 border-sky-400' },
          { icon: '🌈', name: '三棱镜彩虹工坊', color: 'bg-pink-400/20 border-pink-400' },
        ],
        volcanoBtn: volcanoStage.value === 'ready' ? '🧪 倒入柠檬酸并触发喷发！' : '🌋 哇！泡沫喷出来啦！(+5⭐)',
        badges: ['小小化学家', '宇宙宇航员', '光学魔法师'],
        parentNote: '所有家庭实验均采用厨房安全食材，零明火、无刺激性化学品。',
      }
    : {
        brand: 'WONDERLAB KIDS',
        nav: [
          { id: 'labs', label: 'Labs' },
          { id: 'experiments', label: 'Experiments' },
          { id: 'badges', label: 'Badges' },
          { id: 'parents', label: 'For Parents' },
        ],
        title: 'Turn Your Living Room into a Cosmic Science Lab!',
        desc: 'Playful hands-on science adventures for ages 6–12: erupting fizz volcanoes, balloon rockets, and rainbow prisms.',
        labs: [
          { icon: '🌋', name: 'Baking Soda Volcano', color: 'bg-amber-400/20 border-amber-400' },
          { icon: '🚀', name: 'Balloon Thrust Rocket', color: 'bg-sky-400/20 border-sky-400' },
          { icon: '🌈', name: 'Prism Rainbow Studio', color: 'bg-pink-400/20 border-pink-400' },
        ],
        volcanoBtn: volcanoStage.value === 'ready' ? '🧪 Pour Citric Acid & Erupt!' : '🌋 WHOOSH! Foam Erupted! (+5⭐)',
        badges: ['Junior Chemist', 'Space Explorer', 'Light Wizard'],
        parentNote: 'Every home experiment uses 100% kitchen-safe ingredients with zero open flames.',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#171C2D] text-sky-50' : 'bg-[#FFFDF2] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-sky-400 p-3" :class="dark ? 'bg-[#212840]' : 'bg-white'">
        <button type="button" @click="goPage('labs')" class="text-sm font-black text-sky-500 cursor-pointer">🔬 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-bold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1.5 cursor-pointer" :class="page === item.id ? 'bg-amber-400 text-slate-900' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span class="rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-slate-900">⭐ {{ stars }}</span>
      </header>

      <div v-if="page === 'labs'" class="space-y-6">
        <div class="space-y-2 max-w-2xl">
          <h1 class="text-2xl @xl:text-4xl font-black leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80">{{ copy.desc }}</p>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="l in copy.labs" :key="l.name" @click="goPage('experiments')" class="rounded-3xl border-2 p-5 space-y-3 cursor-pointer hover:-translate-y-1 transition-transform" :class="l.color">
            <div class="text-3xl">{{ l.icon }}</div>
            <div class="text-base font-black">{{ l.name }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'experiments'" class="rounded-3xl border-2 border-amber-400 p-8 text-center space-y-4" :class="dark ? 'bg-[#212840]' : 'bg-white'">
        <div class="text-4xl">{{ volcanoStage === 'ready' ? '🧪' : '🌋' }}</div>
        <button type="button" @click="volcanoStage = volcanoStage === 'ready' ? 'erupted' : 'ready'; stars += 5" class="rounded-2xl bg-amber-400 px-6 py-3 text-sm font-black text-slate-900 cursor-pointer">
          {{ copy.volcanoBtn }}
        </button>
      </div>

      <div v-else-if="page === 'badges'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="b in copy.badges" :key="b" class="rounded-3xl border-2 border-sky-400 p-6 text-center font-black" :class="dark ? 'bg-[#212840]' : 'bg-white'">
          🏅 {{ b }}
        </div>
      </div>

      <div v-else class="rounded-3xl border-2 border-emerald-400 p-6 text-sm font-bold text-center" :class="dark ? 'bg-[#212840]' : 'bg-white'">
        🛡️ {{ copy.parentNote }}
      </div>
    </div>
  </div>
</template>
