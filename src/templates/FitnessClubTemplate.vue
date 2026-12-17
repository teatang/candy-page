<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 36：高燃都市拳击与体能俱乐部 (PULSE IRON CLUB)
 * 风格流派：高能黑红运动脉冲风、实时课表预约
 * 包含 4 个可浏览网页：每日课表 (classes)、教练天团 (coaches)、会籍方案 (memberships)、免费体验 (trial)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'classes')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const bookedClass = ref<string | null>(null)
const trialClaimed = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'PULSE IRON',
        nav: [
          { id: 'classes', label: '今日课表' },
          { id: 'coaches', label: '教练团队' },
          { id: 'memberships', label: '会籍方案' },
          { id: 'trial', label: '免费体验' },
        ],
        title: '45 分钟高强度燃脂拳击 + 战绳循环',
        classes: [
          { time: '18:30', name: '暗夜拳击燃脂 HIIT', spots: '仅剩 3 席' },
          { time: '20:00', name: '核心爆发与壶铃力量', spots: '余 8 席' },
        ],
        coaches: ['MARCUS · 前全国轻量级拳击冠军', 'SOPHIA · CrossFit L2 体能导师'],
        plans: [
          { name: '月度畅练卡', price: '¥699 / 月' },
          { name: '10 次灵活性课程包', price: '¥1,180' },
        ],
        trialBtn: trialClaimed.value ? '首节免费体验券已发放至手机 ✓' : '领取 0 元新人体验课',
      }
    : {
        brand: 'PULSE IRON',
        nav: [
          { id: 'classes', label: 'Schedule' },
          { id: 'coaches', label: 'Coaches' },
          { id: 'memberships', label: 'Plans' },
          { id: 'trial', label: 'Free Trial' },
        ],
        title: '45-Min High-Octane Boxing & Conditioning Club',
        classes: [
          { time: '18:30', name: 'Midnight Heavy-Bag HIIT', spots: '3 spots left' },
          { time: '20:00', name: 'Kettlebell & Core Power', spots: '8 spots left' },
        ],
        coaches: ['MARCUS · National Amateur Boxing Champ', 'SOPHIA · CrossFit L2 Conditioning Coach'],
        plans: [
          { name: 'Unlimited Monthly', price: '$129 / mo' },
          { name: '10-Class Pack', price: '$199' },
        ],
        trialBtn: trialClaimed.value ? 'First Free Class Pass Claimed ✓' : 'Claim Free Intro Session',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0C0A0B] text-white' : 'bg-[#F7F5F6] text-zinc-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b-2 border-rose-600 pb-3">
        <button type="button" @click="goPage('classes')" class="font-black italic text-base tracking-wider text-rose-600 cursor-pointer">🥊 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-black uppercase">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-rose-600 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'classes'" class="space-y-5">
        <h1 class="text-2xl @3xl:text-4xl font-black italic uppercase">{{ copy.title }}</h1>
        <div class="space-y-3">
          <div v-for="c in copy.classes" :key="c.name" class="rounded-xl border p-4 flex flex-wrap justify-between items-center gap-3" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
            <div>
              <span class="font-mono text-xs font-bold text-rose-500">{{ c.time }}</span>
              <div class="text-base font-black">{{ c.name }}</div>
            </div>
            <button type="button" @click="bookedClass = c.name" class="rounded-lg px-4 py-2 text-xs font-black uppercase cursor-pointer" :class="bookedClass === c.name ? 'bg-emerald-500 text-black' : 'bg-rose-600 text-white'">
              {{ bookedClass === c.name ? 'BOOKED ✓' : c.spots }}
            </button>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'coaches'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="ch in copy.coaches" :key="ch" class="rounded-xl border-2 border-rose-600/40 p-6 font-black text-sm" :class="dark ? 'bg-zinc-900' : 'bg-white'">
          🔥 {{ ch }}
        </div>
      </div>

      <div v-else-if="page === 'memberships'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="pl in copy.plans" :key="pl.name" class="rounded-xl border p-6 space-y-2" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
          <div class="text-sm font-bold">{{ pl.name }}</div>
          <div class="text-2xl font-black text-rose-600">{{ pl.price }}</div>
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
        <button type="button" @click="trialClaimed = true" class="px-6 py-3 text-xs font-black uppercase cursor-pointer" :class="trialClaimed ? 'bg-emerald-500 text-black' : 'bg-rose-600 text-white'">
          {{ copy.trialBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
