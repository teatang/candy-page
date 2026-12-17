<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 20：软萌 3D 黏土风创意代理 (BUBBLE POP STUDIO)
 * 风格流派：糖果 3D 膨胀软萌拟物风 (Claymorphism)、柔和立体内阴影与马卡龙色调
 * 包含 4 个可浏览网页：创意案例 (cases)、服务能力 (services)、奖项墙 (awards)、发起合作 (hello)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'cases')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const popScore = ref(12)
const helloSent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'BUBBLE POP',
        nav: [
          { id: 'cases', label: '创意案例' },
          { id: 'services', label: '服务能力' },
          { id: 'awards', label: '奖项荣誉' },
          { id: 'hello', label: '发起合作' },
        ],
        title: '用软萌 3D 视觉与交互魔法，让品牌瞬间出圈',
        desc: '专注于新消费品牌、潮玩 IP 与社交应用的 3D 动效设计、微交互原型及数字体验落地。',
        cases: [
          { name: '蜜桃气泡水 3D 互动罐', tag: '品牌官网', color: 'from-pink-400 to-rose-400' },
          { name: '云朵睡眠 App 吉祥物', tag: '3D 角色系统', color: 'from-sky-400 to-indigo-400' },
          { name: '糖果盲盒元宇宙展厅', tag: 'WebGL 交互', color: 'from-amber-400 to-orange-400' },
        ],
        services: ['3D 软萌角色建模', 'Lottie / Rive 交互动效', '品牌全案视觉升级'],
        awards: ['Awwwards Site of the Day × 3', 'FWA of the Day × 2', 'Red Dot 设计奖'],
        helloBtn: helloSent.value ? '收到！24 小时内给您发糖果提案 🍬' : '发送项目合作意向',
      }
    : {
        brand: 'BUBBLE POP',
        nav: [
          { id: 'cases', label: 'Work' },
          { id: 'services', label: 'Services' },
          { id: 'awards', label: 'Awards' },
          { id: 'hello', label: 'Say Hi' },
        ],
        title: 'Playful 3D Clay Visuals & Delightful Brand Worlds',
        desc: 'Boutique creative studio crafting tactile 3D characters, micro-interactions, and memorable consumer launches.',
        cases: [
          { name: 'Peach Soda 3D Interactive Can', tag: 'Campaign Site', color: 'from-pink-400 to-rose-400' },
          { name: 'CloudNap Mascot Universe', tag: '3D System', color: 'from-sky-400 to-indigo-400' },
          { name: 'Candy Blind-Box WebGL', tag: 'Interactive', color: 'from-amber-400 to-orange-400' },
        ],
        services: ['3D Clay Illustration', 'Rive & Motion Systems', 'Consumer Brand Identity'],
        awards: ['Awwwards Site of the Day × 3', 'FWA of the Day × 2', 'Red Dot Design Award'],
        helloBtn: helloSent.value ? 'Sweet! Proposal coming in 24h 🍬' : 'Start a Sweet Project',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#1F1A2E] text-pink-50' : 'bg-[#FFF0F6] text-slate-800']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-3xl p-3.5 shadow-[0_10px_25px_rgba(236,72,153,0.12)]" :class="dark ? 'bg-[#2B2440]' : 'bg-white'">
        <button type="button" @click="goPage('cases')" class="text-sm font-black text-pink-500 cursor-pointer">🫧 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-bold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-2xl px-3 py-1.5 transition-all cursor-pointer" :class="page === item.id ? 'bg-pink-500 text-white shadow-md' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <button type="button" @click="popScore++" class="rounded-2xl bg-amber-300 px-3 py-1 text-xs font-black text-slate-900 cursor-pointer">
          🍬 {{ popScore }}
        </button>
      </header>

      <div v-if="page === 'cases'" class="space-y-6">
        <div class="text-center max-w-2xl mx-auto space-y-3">
          <h1 class="text-2xl @xl:text-4xl font-black leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80">{{ copy.desc }}</p>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="c in copy.cases" :key="c.name" class="rounded-[2rem] p-5 shadow-[0_14px_30px_rgba(0,0,0,0.08)] space-y-4" :class="dark ? 'bg-[#2B2440]' : 'bg-white'">
            <div class="h-28 rounded-3xl bg-gradient-to-br shadow-inner" :class="c.color" />
            <div class="text-xs font-bold text-pink-500">{{ c.tag }}</div>
            <div class="text-base font-black">{{ c.name }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'services'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="(s, i) in copy.services" :key="s" class="rounded-[2rem] p-6 shadow-lg space-y-2" :class="dark ? 'bg-[#2B2440]' : 'bg-white'">
          <div class="text-2xl">{{ ['🎨', '✨', '🚀'][i] }}</div>
          <div class="text-base font-black">{{ s }}</div>
        </div>
      </div>

      <div v-else-if="page === 'awards'" class="space-y-3">
        <div v-for="a in copy.awards" :key="a" class="rounded-3xl p-4 font-bold text-sm shadow-md" :class="dark ? 'bg-[#2B2440]' : 'bg-white'">
          🏆 {{ a }}
        </div>
      </div>

      <div v-else class="rounded-[2rem] p-8 text-center space-y-4 shadow-xl" :class="dark ? 'bg-[#2B2440]' : 'bg-white'">
        <div class="text-3xl">💌</div>
        <h2 class="text-xl font-black">{{ copy.nav[3].label }}</h2>
        <button type="button" @click="helloSent = true" class="rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3 text-xs font-black text-white shadow-lg cursor-pointer">
          {{ copy.helloBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
