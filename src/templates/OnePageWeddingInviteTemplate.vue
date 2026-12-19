<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #69：法式庄园婚礼电子请柬 (Maison Claire & Julian Wedding)
 * 特点：奶油真丝与鼠尾草绿浪漫长卷，单页顺畅呈现情侣誓言、庄园婚礼时刻表、着装色卡与宾客回执 RSVP
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: false, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const rsvpSent = ref(false)
const attendance = ref<'yes' | 'remote'>('yes')
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-serif"
    :class="dark ? 'bg-[#171B18] text-[#F5F2EA]' : 'bg-[#FCFBF8] text-[#2F3B32]'"
  >
    <div class="text-center py-4 border-b text-[11px] font-sans uppercase tracking-[0.25em] text-[#C9A96E]" :class="dark ? 'border-[#2B332C]' : 'border-[#EBE6DA]'">
      CLAIRE &amp; JULIAN · 2026.09.19 · PROVENCE
    </div>

    <!-- 1. Hero 双人花押字礼帖 -->
    <section class="px-5 py-12 @3xl:px-12 text-center space-y-4">
      <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A96E] text-lg italic text-[#C9A96E]">
        C&amp;J
      </div>
      <h1 class="text-3xl @3xl:text-5xl font-normal italic">
        {{ isZh ? '诚挚邀请您，在南法葡萄园共赴秋日之约。' : 'Together with Our Families, Celebrate Under the Olive Groves.' }}
      </h1>
      <p class="text-xs @3xl:text-sm font-sans opacity-75 max-w-lg mx-auto leading-relaxed">
        {{ isZh ? '请沿此电子请柬长卷向下阅读仪式时间、庄园着装色系指南并留下您的出席回执。' : 'Scroll down this continuous invitation for our ceremony schedule, dress-code palette, and RSVP confirmation.' }}
      </p>
    </section>

    <!-- 2. 婚礼当日仪式流程 -->
    <section class="px-5 py-8 @3xl:px-12 border-t max-w-3xl mx-auto" :class="dark ? 'border-[#2B332C]' : 'border-[#EBE6DA]'">
      <h2 class="text-lg font-bold text-center mb-5">{{ isZh ? '婚礼当日时间轴' : 'Weekend Itinerary' }}</h2>
      <div class="grid gap-3 @md:grid-cols-3 text-center font-sans text-xs">
        <div v-for="item in [
          { time: '16:00', title: isZh ? '橄榄树林证婚仪式' : 'Garden Vows' },
          { time: '18:30', title: isZh ? '香槟鸡尾酒漫谈' : 'Aperitif Courtyard' },
          { time: '20:00', title: isZh ? '星空长桌晚宴舞会' : 'Candlelight Dinner' },
        ]" :key="item.time" class="rounded-2xl border p-4 space-y-1" :class="dark ? 'border-[#2B332C] bg-[#1F2520]' : 'border-[#EBE6DA] bg-white'">
          <div class="font-mono text-[#C9A96E] font-bold">{{ item.time }}</div>
          <div class="font-medium">{{ item.title }}</div>
        </div>
      </div>
    </section>

    <!-- 3. 着装色板 & 宾客 RSVP 回执 -->
    <section class="px-5 py-8 @3xl:px-12 border-t max-w-2xl mx-auto space-y-6 font-sans" :class="dark ? 'border-[#2B332C]' : 'border-[#EBE6DA]'">
      <div class="text-center space-y-2">
        <div class="text-xs uppercase tracking-widest opacity-65">{{ isZh ? '宾客着装推荐色卡 · Garden Formal' : 'Guest Attire Palette · Garden Formal' }}</div>
        <div class="flex justify-center gap-3">
          <span v-for="hex in ['#4A5D4E', '#C9A96E', '#E6DDD0', '#8C7A6B']" :key="hex" class="h-7 w-7 rounded-full border border-black/15" :style="{ backgroundColor: hex }" />
        </div>
      </div>

      <div class="rounded-2xl border p-5 space-y-4 text-center" :class="dark ? 'border-[#2B332C] bg-[#1F2520]' : 'border-[#EBE6DA] bg-white'">
        <div class="text-sm font-serif font-bold">{{ isZh ? '宾客出席回执 (RSVP)' : 'Kindly Reply (RSVP)' }}</div>
        <div class="flex justify-center gap-2 text-xs">
          <button type="button" @click="attendance = 'yes'" class="rounded-full px-4 py-1.5 border cursor-pointer" :class="attendance === 'yes' ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]' : ''">
            {{ isZh ? '欣然赴约' : 'Joyfully Accepts' }}
          </button>
          <button type="button" @click="attendance = 'remote'" class="rounded-full px-4 py-1.5 border cursor-pointer" :class="attendance === 'remote' ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]' : ''">
            {{ isZh ? '远程送祝福' : 'Send Warm Wishes' }}
          </button>
        </div>
        <button
          type="button"
          @click="rsvpSent = true"
          class="rounded-xl px-6 py-2 text-xs font-semibold cursor-pointer transition-colors"
          :class="rsvpSent ? 'bg-emerald-600 text-white' : 'bg-[#C9A96E] text-white'"
        >
          {{ rsvpSent ? (isZh ? '✓ 感谢您，回执已记录！' : '✓ Thank you, RSVP Confirmed!') : (isZh ? '提交我的回执' : 'Submit RSVP') }}
        </button>
      </div>
    </section>
  </div>
</template>
