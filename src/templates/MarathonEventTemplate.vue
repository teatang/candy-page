<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 49：国际城市马拉松赛事官网 (METRO MARATHON)
 * 风格流派：运动流线渐变活力风、组别报名与赛道海拔
 * 包含 4 个可浏览网页：赛事组别 (races)、赛道海拔 (course)、领物指南 (expo)、选手报名 (register)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'races')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const division = ref<'42K' | '21K' | '5K'>('42K')
const registered = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'METRO MARATHON 2026',
        nav: [
          { id: 'races', label: '赛事组别' },
          { id: 'course', label: '赛道海拔' },
          { id: 'expo', label: '领物指南' },
          { id: 'register', label: '立即报名' },
        ],
        title: '迎着城市晨光奔跑 · 2026 金标马拉松',
        divisions: {
          '42K': { name: '全程马拉松 42.195km', fee: '¥200', limit: '限 18,000 人' },
          '21K': { name: '半程马拉松 21.0975km', fee: '¥160', limit: '限 12,000 人' },
          '5K': { name: '欢乐城市跑 5km', fee: '¥80', limit: '限 8,000 人' },
        },
        courseNote: '国际田联 AIMS 认证平坦快速赛道 · 累计爬升仅 84 米',
        expoNote: '赛前 3 日于城市会展中心凭身份证领取参赛包与计时芯片',
        btn: registered.value ? `已报名 ${division.value} 组别抽签 ✓` : `提交 ${division.value} 报名申请`,
      }
    : {
        brand: 'METRO MARATHON 2026',
        nav: [
          { id: 'races', label: 'Divisions' },
          { id: 'course', label: 'Course Map' },
          { id: 'expo', label: 'Race Expo' },
          { id: 'register', label: 'Register' },
        ],
        title: 'Run the Sunrise Skyline · Gold Label Marathon',
        divisions: {
          '42K': { name: 'Full Marathon 42.195km', fee: '$120', limit: '18,000 Runners' },
          '21K': { name: 'Half Marathon 21.1km', fee: '$85', limit: '12,000 Runners' },
          '5K': { name: 'City Fun Run 5km', fee: '$40', limit: '8,000 Runners' },
        },
        courseNote: 'World Athletics Gold Label fast flat course · Only 84m total elevation gain',
        expoNote: 'Bib & timing chip pickup at Metro Convention Hall 3 days prior to race day',
        btn: registered.value ? `Entered ${division.value} Ballot ✓` : `Register for ${division.value}`,
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0A0F1A] text-white' : 'bg-[#F3F8FF] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-blue-800/40' : 'border-blue-200'">
        <button type="button" @click="goPage('races')" class="font-black italic text-sm text-blue-500 cursor-pointer">🏃 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-bold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-blue-600 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'races'" class="space-y-5">
        <h1 class="text-2xl @3xl:text-4xl font-black italic uppercase">{{ copy.title }}</h1>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
          <button v-for="d in (['42K', '21K', '5K'] as const)" :key="d" type="button" @click="division = d; registered = false" class="text-left rounded-2xl border p-5 space-y-2 cursor-pointer" :class="division === d ? 'border-blue-500 bg-blue-500/15' : dark ? 'border-slate-800 bg-slate-900/70' : 'border-blue-200 bg-white'">
            <div class="text-xl font-black text-blue-500">{{ d }}</div>
            <div class="text-sm font-bold">{{ copy.divisions[d].name }}</div>
            <div class="text-xs opacity-70">{{ copy.divisions[d].fee }} · {{ copy.divisions[d].limit }}</div>
          </button>
        </div>
      </div>

      <div v-else-if="page === 'course'" class="rounded-2xl border p-6 space-y-4" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-blue-200 bg-white'">
        <div class="text-sm font-bold">{{ copy.courseNote }}</div>
        <div class="flex items-end gap-1.5 h-20">
          <div v-for="(h, i) in [20, 28, 35, 22, 48, 42, 30, 24, 18]" :key="i" class="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-cyan-400" :style="{ height: `${h}%` }" />
        </div>
      </div>

      <div v-else-if="page === 'expo'" class="rounded-2xl border p-6 text-sm font-bold" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-blue-200 bg-white'">
        🎒 {{ copy.expoNote }}
      </div>

      <div v-else class="rounded-2xl border p-8 text-center" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-blue-200 bg-white'">
        <button type="button" @click="registered = true" class="rounded-full px-6 py-3 text-xs font-black uppercase cursor-pointer" :class="registered ? 'bg-emerald-500 text-black' : 'bg-blue-600 text-white'">
          {{ copy.btn }}
        </button>
      </div>
    </div>
  </div>
</template>
