<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 14：像素风互动编程学院 (CODEQUEST 8-BIT)
 * 风格流派：复古 RPG 像素游戏化教育、经验条与关卡地图、金币成就系统
 * 包含 4 个可浏览网页：冒险地图 (quests)、技能树 (skills)、排行榜 (leaderboard)、导师工坊 (mentors)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'quests')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const xp = ref(1250)
const unlockedSkill = ref(0)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'CODEQUEST // 8-BIT',
        nav: [
          { id: 'quests', label: '冒险地图' },
          { id: 'skills', label: '技能树' },
          { id: 'leaderboard', label: '排行榜' },
          { id: 'mentors', label: '导师营地' },
        ],
        title: '像通关 RPG 游戏一样掌握全栈编程',
        subtitle: '告别枯燥文档！每攻克一个 TypeScript 与算法关卡即可获取 XP 经验值与徽章。',
        quests: [
          { lv: 'LV.01', name: 'HTML/CSS 城堡防线', xp: '+150 XP', done: true },
          { lv: 'LV.02', name: 'TypeScript 类型迷宫', xp: '+300 XP', done: false },
          { lv: 'LV.03', name: 'Pinia 状态魔王塔', xp: '+450 XP', done: false },
        ],
        skills: [
          { name: '组件铸造术', desc: '掌握 Vue 3 Composition API 与泛型插槽。' },
          { name: '异步时间魔法', desc: '彻底理解 Promise 并发调度与错误边界。' },
          { name: '测试护盾', desc: '编写覆盖率 95%+ 的 Vitest 自动化测试。' },
        ],
        ranks: [
          { user: 'PixelWizard', xp: '9,840 XP' },
          { user: 'TeaCoder', xp: '8,420 XP' },
          { user: 'ByteKnight', xp: '7,910 XP' },
        ],
        mentorMsg: '每周四晚 20:00 线上 Code Review 副本开启',
      }
    : {
        brand: 'CODEQUEST // 8-BIT',
        nav: [
          { id: 'quests', label: 'Quests' },
          { id: 'skills', label: 'Skill Tree' },
          { id: 'leaderboard', label: 'Ranks' },
          { id: 'mentors', label: 'Mentors' },
        ],
        title: 'Level Up Your Full-Stack Coding Like an 8-Bit RPG',
        subtitle: 'Clear TypeScript dungeons, defeat async bosses, and earn XP badges with real code challenges.',
        quests: [
          { lv: 'LV.01', name: 'HTML/CSS Castle Gate', xp: '+150 XP', done: true },
          { lv: 'LV.02', name: 'TypeScript Type Labyrinth', xp: '+300 XP', done: false },
          { lv: 'LV.03', name: 'Pinia State Citadel', xp: '+450 XP', done: false },
        ],
        skills: [
          { name: 'Component Forging', desc: 'Master Vue 3 Composition API & typed generics.' },
          { name: 'Async Time Magic', desc: 'Tame concurrent Promises and error boundaries.' },
          { name: 'Vitest Shield', desc: 'Write 95%+ coverage automated test suites.' },
        ],
        ranks: [
          { user: 'PixelWizard', xp: '9,840 XP' },
          { user: 'TeaCoder', xp: '8,420 XP' },
          { user: 'ByteKnight', xp: '7,910 XP' },
        ],
        mentorMsg: 'Live Guild Code Review Raid every Thursday at 20:00',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#121024] text-amber-50' : 'bg-[#FFF7E6] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-5">
      <header class="flex flex-wrap items-center justify-between gap-2 border-4 border-indigo-500 p-3" :class="dark ? 'bg-[#1C1838]' : 'bg-white'">
        <button type="button" @click="goPage('quests')" class="text-sm font-black text-indigo-500 cursor-pointer">🕹️ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-bold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 cursor-pointer" :class="page === item.id ? 'bg-amber-400 text-black' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span class="bg-emerald-500 px-2.5 py-1 text-xs font-black text-black">XP {{ xp }}</span>
      </header>

      <div v-if="page === 'quests'" class="space-y-5">
        <div class="border-4 border-indigo-500 p-5 space-y-2" :class="dark ? 'bg-[#1C1838]' : 'bg-white'">
          <h1 class="text-xl @3xl:text-3xl font-black font-sans">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 font-sans">{{ copy.subtitle }}</p>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="q in copy.quests" :key="q.lv" class="border-4 border-indigo-500 p-4 flex flex-col justify-between gap-3" :class="dark ? 'bg-[#1C1838]' : 'bg-white'">
            <div>
              <span class="bg-indigo-500 px-2 py-0.5 text-[10px] font-black text-white">{{ q.lv }}</span>
              <div class="mt-2 text-sm font-black font-sans">{{ q.name }}</div>
            </div>
            <button type="button" @click="xp += 150" class="w-full bg-amber-400 py-1.5 text-xs font-black text-black cursor-pointer hover:brightness-95">
              START ({{ q.xp }})
            </button>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'skills'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <button v-for="(sk, i) in copy.skills" :key="sk.name" type="button" @click="unlockedSkill = i" class="border-4 p-5 text-left space-y-2 cursor-pointer" :class="[unlockedSkill === i ? 'border-amber-400 bg-amber-400/15' : 'border-indigo-500', dark ? 'bg-[#1C1838]' : 'bg-white']">
          <div class="text-xs font-black text-indigo-400">SKILL 0{{ i + 1 }}</div>
          <div class="text-base font-black font-sans">{{ sk.name }}</div>
          <p class="text-xs opacity-80 font-sans">{{ sk.desc }}</p>
        </button>
      </div>

      <div v-else-if="page === 'leaderboard'" class="border-4 border-indigo-500 p-5 space-y-3" :class="dark ? 'bg-[#1C1838]' : 'bg-white'">
        <div v-for="(rk, i) in copy.ranks" :key="rk.user" class="flex justify-between items-center border-b pb-2 text-sm font-bold" :class="dark ? 'border-indigo-500/30' : 'border-slate-200'">
          <span>#{{ i + 1 }} {{ rk.user }}</span>
          <span class="text-amber-500">{{ rk.xp }}</span>
        </div>
      </div>

      <div v-else class="border-4 border-indigo-500 p-8 text-center space-y-3" :class="dark ? 'bg-[#1C1838]' : 'bg-white'">
        <div class="text-2xl">🧙‍♂️</div>
        <div class="text-base font-bold font-sans">{{ copy.mentorMsg }}</div>
      </div>
    </div>
  </div>
</template>
