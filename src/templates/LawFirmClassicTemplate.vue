<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 35：国际商事律所官网 (VERITAS & PARTNERS)
 * 风格流派：藏青深蓝与鎏金细线权威风、衬线字体与案例检索
 * 包含 4 个可浏览网页：业务领域 (practice)、合伙人 (partners)、经典判例 (cases)、法律咨询 (consult)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'practice')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const consultSent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'VERITAS & PARTNERS',
        nav: [
          { id: 'practice', label: '业务领域' },
          { id: 'partners', label: '合伙人' },
          { id: 'cases', label: '代表案例' },
          { id: 'consult', label: '预约咨询' },
        ],
        title: '以精密跨境法律架构，护航全球商业决策',
        desc: '在伦敦、新加坡与上海设有执业办公室，专注跨境并购、AI 数据合规与国际商事仲裁。',
        areas: ['跨境并购与资本市场', 'AI 数据合规与隐私保护', '国际商事仲裁与争议解决'],
        partners: ['张维明 · 管理合伙人 (20年跨境并购)', 'Claire Vance · 伦敦仲裁首席律师'],
        cases: ['协助某新能源车企完成 14 亿美元欧洲合资并购', '胜诉涉外知识产权技术秘密仲裁案'],
        btn: consultSent.value ? '保密咨询已登记，2小时内回电 ✓' : '预约资深合伙人保密咨询',
      }
    : {
        brand: 'VERITAS & PARTNERS',
        nav: [
          { id: 'practice', label: 'Practice' },
          { id: 'partners', label: 'Partners' },
          { id: 'cases', label: 'Cases' },
          { id: 'consult', label: 'Consult' },
        ],
        title: 'Cross-Border Legal Precision for Global Enterprises',
        desc: 'Offices in London, Singapore, and Shanghai advising on M&A, AI regulatory compliance, and international arbitration.',
        areas: ['Cross-Border M&A & Capital Markets', 'AI Governance & Data Privacy', 'International Commercial Arbitration'],
        partners: ['Weiming Zhang · Managing Partner (M&A)', 'Claire Vance · Head of London Arbitration'],
        cases: ['Advised $1.4B EV joint venture acquisition across EU', 'Prevailed in $180M cross-border IP trade-secret arbitration'],
        btn: consultSent.value ? 'Confidential Brief Logged ✓' : 'Book Confidential Consultation',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#0B1320] text-[#F4F1EA]' : 'bg-[#F8F7F4] text-[#0F1E36]']">
    <div class="mx-auto max-w-5xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-amber-500/30' : 'border-[#0F1E36]/20'">
        <button type="button" @click="goPage('practice')" class="font-serif text-sm @3xl:text-base font-bold tracking-widest cursor-pointer">⚖️ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-2 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-3 py-1 rounded cursor-pointer" :class="page === item.id ? 'bg-[#C59B49] text-slate-950 font-bold' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'practice'" class="space-y-6">
        <div class="space-y-3 max-w-2xl">
          <h1 class="font-serif text-2xl @xl:text-4xl font-normal leading-snug">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed">{{ copy.desc }}</p>
        </div>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
          <div v-for="(a, i) in copy.areas" :key="a" class="border-t-2 border-[#C59B49] pt-4 space-y-1">
            <div class="font-mono text-xs text-[#C59B49]">0{{ i + 1 }}</div>
            <div class="font-serif text-base font-semibold">{{ a }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'partners'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="p in copy.partners" :key="p" class="border p-6 font-serif text-base" :class="dark ? 'border-slate-800 bg-slate-900/40' : 'border-stone-300 bg-white'">
          {{ p }}
        </div>
      </div>

      <div v-else-if="page === 'cases'" class="space-y-3">
        <div v-for="c in copy.cases" :key="c" class="border-l-2 border-[#C59B49] pl-4 py-2 text-sm font-serif">
          {{ c }}
        </div>
      </div>

      <div v-else class="border p-8 text-center space-y-4" :class="dark ? 'border-slate-800 bg-slate-900/40' : 'border-stone-300 bg-white'">
        <button type="button" @click="consultSent = true" class="px-6 py-3 text-xs font-bold uppercase tracking-widest cursor-pointer" :class="consultSent ? 'bg-emerald-600 text-white' : 'bg-[#C59B49] text-slate-950'">
          {{ copy.btn }}
        </button>
      </div>
    </div>
  </div>
</template>
