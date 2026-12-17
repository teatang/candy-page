<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 41：深度科技创投通讯专栏 (SIGNAL WEEKLY)
 * 风格流派：Substack 极简高可读性长文通讯风、橙色订阅按钮与专栏归档
 * 包含 4 个可浏览网页：最新一期 (latest)、往期专栏 (archive)、深度专题 (deepdives)、邮件订阅 (subscribe)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'latest')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const liked = ref(false)
const subscribed = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'SIGNAL WEEKLY',
        nav: [
          { id: 'latest', label: '最新通讯' },
          { id: 'archive', label: '往期归档' },
          { id: 'deepdives', label: '深度专题' },
          { id: 'subscribe', label: '免费订阅' },
        ],
        headline: '#148：为什么小而美的高利润 AI 工具正在跑赢巨无霸？',
        excerpt: '过去 12 个月里，超过 40 家仅 3–8 人的垂直软件团队实现了 300 万美元以上的 ARR。本文拆解它们的定价策略与冷启动分发飞轮。',
        issues: ['#147 · 2026 开发者工具定价报告', '#146 · 开源商业化的三条可行路径'],
        dives: ['深度长文：SaaS 净留存率 (NDR) 的秘密', '访谈实录：从零做到 1 万付费用户'],
        subBtn: subscribed.value ? '已订阅！下周一早 08:00 准时送达 ✓' : '加入 48,000+ 订阅读者',
      }
    : {
        brand: 'SIGNAL WEEKLY',
        nav: [
          { id: 'latest', label: 'Latest' },
          { id: 'archive', label: 'Archive' },
          { id: 'deepdives', label: 'Deep Dives' },
          { id: 'subscribe', label: 'Subscribe' },
        ],
        headline: '#148: Why Lean Micro-AI Teams Are Outpacing Giants',
        excerpt: 'Over the past 12 months, 40+ vertical software teams of under 8 people crossed $3M ARR. Here is their distribution and pricing playbook.',
        issues: ['#147 · 2026 DevTools Pricing Report', '#146 · Three Viable Paths for Open-Source Monetization'],
        dives: ['Essay: The Mechanics of 130% Net Dollar Retention', 'Interview: Bootstrapping to 10,000 Paid Seats'],
        subBtn: subscribed.value ? 'Subscribed! Check your inbox Monday 8AM ✓' : 'Join 48,000+ Readers',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#121212] text-stone-100' : 'bg-white text-stone-900']">
    <div class="mx-auto max-w-3xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-stone-800' : 'border-stone-200'">
        <button type="button" @click="goPage('latest')" class="font-serif text-lg font-black text-orange-600 cursor-pointer">📰 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-medium">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-orange-600 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'latest'" class="space-y-5">
        <h1 class="font-serif text-2xl @xl:text-4xl font-bold leading-snug">{{ copy.headline }}</h1>
        <p class="text-sm @3xl:text-base leading-relaxed opacity-80">{{ copy.excerpt }}</p>
        <div class="flex gap-3">
          <button type="button" @click="liked = !liked" class="rounded-full border px-4 py-1.5 text-xs font-semibold cursor-pointer" :class="liked ? 'border-orange-600 text-orange-600' : 'border-current/25'">
            ♥ {{ liked ? '413' : '412' }}
          </button>
          <button type="button" @click="goPage('subscribe')" class="rounded-full bg-orange-600 px-5 py-1.5 text-xs font-bold text-white cursor-pointer">
            Subscribe
          </button>
        </div>
      </div>

      <div v-else-if="page === 'archive'" class="space-y-3">
        <div v-for="iss in copy.issues" :key="iss" class="border-b pb-3 font-serif text-base font-bold" :class="dark ? 'border-stone-800' : 'border-stone-200'">
          {{ iss }}
        </div>
      </div>

      <div v-else-if="page === 'deepdives'" class="space-y-3">
        <div v-for="d in copy.dives" :key="d" class="rounded-xl border p-5 font-serif text-base font-bold" :class="dark ? 'border-stone-800 bg-stone-900' : 'border-stone-200 bg-stone-50'">
          {{ d }}
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-stone-800 bg-stone-900' : 'border-stone-200 bg-orange-50/50'">
        <button type="button" @click="subscribed = true" class="rounded-full px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="subscribed ? 'bg-emerald-600' : 'bg-orange-600'">
          {{ copy.subBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
