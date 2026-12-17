<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 46：多语言沉浸口语教练 (LINGO SPARK)
 * 风格流派：糖果渐变卡片学习风、连胜天数与口语跟读挑战
 * 包含 4 个可浏览网页：每日打卡 (daily)、口语对话 (speaking)、单词本 (vocab)、会员计划 (plus)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'daily')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const streak = ref(21)
const answered = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'LINGO SPARK',
        nav: [
          { id: 'daily', label: '每日打卡' },
          { id: 'speaking', label: 'AI 口语' },
          { id: 'vocab', label: '生词本' },
          { id: 'plus', label: '会员计划' },
        ],
        prompt: '情景翻译：如何在东京咖啡馆礼貌点一杯冰拿铁？',
        answerBtn: answered.value ? '回答正确！连续打卡 +1 🔥' : '“アイスラテを一つお願いします。” (点击验证)',
        dialogue: ['AI 导师：Welcome! What would you like today?', '你：Could I have an oat flat white, please?'],
        vocab: ['Serendipity · 意外惊喜', 'Resilience · 韧性恢复力', 'Eloquent · 雄辩流利的'],
        plus: 'Super Spark 年费会员 · 无限 AI 语音纠音 · ¥198/年',
      }
    : {
        brand: 'LINGO SPARK',
        nav: [
          { id: 'daily', label: 'Daily' },
          { id: 'speaking', label: 'AI Coach' },
          { id: 'vocab', label: 'Vocab' },
          { id: 'plus', label: 'Plus' },
        ],
        prompt: 'Quick Challenge: Order an iced latte politely in Japanese!',
        answerBtn: answered.value ? 'Spot On! Streak +1 🔥' : '“Aisu rate o hitotsu onegaishimasu.” (Verify)',
        dialogue: ['AI Tutor: Welcome! What would you like today?', 'You: Could I have an oat flat white, please?'],
        vocab: ['Serendipity · Fortunate discovery', 'Resilience · Quick recovery', 'Eloquent · Fluent & expressive'],
        plus: 'Super Spark Annual · Unlimited AI Voice Coach · $39/yr',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#111827] text-white' : 'bg-[#F0FDF4] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3" :class="dark ? 'border-emerald-500/30 bg-[#1E293B]' : 'border-emerald-200 bg-white'">
        <button type="button" @click="goPage('daily')" class="text-sm font-black text-emerald-500 cursor-pointer">🦉 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-bold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1.5 cursor-pointer" :class="page === item.id ? 'bg-emerald-500 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span class="rounded-full bg-orange-500/15 px-3 py-1 text-xs font-black text-orange-500">🔥 {{ streak }}D</span>
      </header>

      <div v-if="page === 'daily'" class="rounded-3xl border p-6 @3xl:p-8 space-y-5" :class="dark ? 'border-emerald-500/30 bg-[#1E293B]' : 'border-emerald-200 bg-white shadow-sm'">
        <h1 class="text-xl @3xl:text-2xl font-black">{{ copy.prompt }}</h1>
        <button type="button" @click="if (!answered) { answered = true; streak++ }" class="w-full rounded-2xl py-4 px-5 text-sm font-bold text-left transition-colors cursor-pointer" :class="answered ? 'bg-emerald-500 text-white' : dark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-emerald-50 hover:bg-emerald-100'">
          {{ copy.answerBtn }}
        </button>
      </div>

      <div v-else-if="page === 'speaking'" class="space-y-3">
        <div v-for="d in copy.dialogue" :key="d" class="rounded-2xl border p-4 text-sm font-semibold" :class="dark ? 'border-slate-700 bg-[#1E293B]' : 'border-emerald-200 bg-white'">
          {{ d }}
        </div>
      </div>

      <div v-else-if="page === 'vocab'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="v in copy.vocab" :key="v" class="rounded-2xl border p-5 text-sm font-bold" :class="dark ? 'border-slate-700 bg-[#1E293B]' : 'border-emerald-200 bg-white'">
          📘 {{ v }}
        </div>
      </div>

      <div v-else class="rounded-3xl border p-8 text-center font-black text-lg text-emerald-500" :class="dark ? 'border-emerald-500/30 bg-[#1E293B]' : 'border-emerald-200 bg-white'">
        ✨ {{ copy.plus }}
      </div>
    </div>
  </div>
</template>
