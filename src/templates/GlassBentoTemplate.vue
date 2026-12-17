<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 03：现代毛玻璃便当盒落地页 (Glassmorphism Bento Grid)
 * 风格流派：柔和弥散渐变背景、半透明毛玻璃卡片、模块化 Bento 宫格布局
 * 响应式适配：手机端 1 列垂直堆叠，平板端 2 列指标卡并排，PC 端 6 列 Bento 宫格
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const selectedPlan = ref<'free' | 'pro'>('pro')

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        badge: 'SDK v4.2 正式发布',
        title: '为现代开发者打造的优雅 API 编排引擎',
        subtitle: '用声明式配置文件串联认证、缓存与边缘计算，零配置全球分发。',
        cta: '免费构建',
        bento: {
          speedTitle: '边缘响应速度',
          speedValue: '18ms',
          speedSub: '全球 310+ 节点自动路由',
          codeTitle: '一行命令部署',
          uptimeTitle: '年度 SLA 可用性',
          uptimeValue: '99.99%',
          planFree: '开源版 · ¥0',
          planPro: '团队版 · ¥199/月',
        },
      }
    : {
        badge: 'SDK v4.2 Now Available',
        title: 'The Effortless API Orchestration Engine for Builders',
        subtitle: 'Connect auth, edge caching, and serverless workflows in one declarative manifest.',
        cta: 'Start Building',
        bento: {
          speedTitle: 'Edge Latency',
          speedValue: '18ms',
          speedSub: 'Auto-routed across 310+ PoPs',
          codeTitle: 'One-Line Ship',
          uptimeTitle: 'Annual Uptime SLA',
          uptimeValue: '99.99%',
          planFree: 'Hobby · $0',
          planPro: 'Team · $29/mo',
        },
      },
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[540px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark
        ? 'bg-[#090d16] text-slate-100'
        : 'bg-gradient-to-br from-indigo-50 via-sky-50 to-rose-50 text-slate-900',
    ]"
  >
    <!-- 弥散彩色背景球 -->
    <div
      class="pointer-events-none absolute top-10 left-1/4 h-72 w-72 rounded-full blur-3xl"
      :class="dark ? 'bg-indigo-600/30' : 'bg-indigo-300/50'"
    />
    <div
      class="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full blur-3xl"
      :class="dark ? 'bg-sky-500/25' : 'bg-sky-300/50'"
    />

    <div class="relative z-10 mx-auto max-w-5xl space-y-6 @3xl:space-y-8">
      <!-- 居中 Hero -->
      <div class="text-center space-y-3 @3xl:space-y-4 max-w-2xl mx-auto">
        <span
          class="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] @3xl:text-xs font-medium backdrop-blur-md"
          :class="
            dark
              ? 'border-white/15 bg-white/10 text-sky-200'
              : 'border-indigo-200 bg-white/75 text-indigo-700'
          "
        >
          ✦ {{ copy.badge }}
        </span>
        <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl font-bold tracking-tight leading-tight">
          {{ copy.title }}
        </h1>
        <p class="text-xs @xl:text-sm @3xl:text-base opacity-75">
          {{ copy.subtitle }}
        </p>
      </div>

      <!-- 响应式 Bento 宫格区 -->
      <div class="grid grid-cols-1 gap-4 @3xl:grid-cols-6">
        <!-- 大卡片：命令行展示 -->
        <div
          class="@3xl:col-span-4 rounded-3xl border p-4 @3xl:p-6 backdrop-blur-xl flex flex-col justify-between gap-4 min-w-0"
          :class="
            dark
              ? 'border-white/10 bg-white/[0.06] shadow-2xl'
              : 'border-white/70 bg-white/65 shadow-xl shadow-indigo-900/5'
          "
        >
          <div class="flex items-center justify-between">
            <span class="text-xs @3xl:text-sm font-semibold">{{ copy.bento.codeTitle }}</span>
            <div class="flex gap-1.5">
              <span class="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span class="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span class="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
          </div>
          <pre
            class="rounded-2xl p-3.5 @3xl:p-4 text-[11px] @3xl:text-sm font-mono overflow-x-auto max-w-full"
            :class="dark ? 'bg-black/50 text-sky-300' : 'bg-slate-900 text-sky-300'"
          ><code>$ pnpm dlx pulse-edge deploy --global
✓ Bundled 14 edge routes in 320ms
✓ Live at https://api.candy-edge.dev</code></pre>
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex flex-wrap gap-1.5">
              <button
                type="button"
                @click="selectedPlan = 'free'"
                class="rounded-full px-3 py-1 text-[11px] @3xl:text-xs font-medium transition-all cursor-pointer"
                :class="
                  selectedPlan === 'free'
                    ? 'bg-indigo-600 text-white'
                    : dark
                      ? 'bg-white/10 text-slate-300'
                      : 'bg-slate-200/80 text-slate-700'
                "
              >
                {{ copy.bento.planFree }}
              </button>
              <button
                type="button"
                @click="selectedPlan = 'pro'"
                class="rounded-full px-3 py-1 text-[11px] @3xl:text-xs font-medium transition-all cursor-pointer"
                :class="
                  selectedPlan === 'pro'
                    ? 'bg-indigo-600 text-white'
                    : dark
                      ? 'bg-white/10 text-slate-300'
                      : 'bg-slate-200/80 text-slate-700'
                "
              >
                {{ copy.bento.planPro }}
              </button>
            </div>
            <button
              type="button"
              class="rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md hover:opacity-95 cursor-pointer"
            >
              {{ copy.cta }}
            </button>
          </div>
        </div>

        <!-- 指标卡：手机单列/双列小卡，平板及PC端右侧堆叠 -->
        <div class="@3xl:col-span-2 grid grid-cols-1 @xl:grid-cols-2 @3xl:grid-cols-1 gap-4">
          <div
            class="rounded-3xl border p-4 @3xl:p-5 backdrop-blur-xl flex flex-col justify-between"
            :class="
              dark
                ? 'border-white/10 bg-white/[0.06]'
                : 'border-white/70 bg-white/65 shadow-lg shadow-indigo-900/5'
            "
          >
            <span class="text-xs font-medium opacity-70">{{ copy.bento.speedTitle }}</span>
            <div class="text-3xl @3xl:text-4xl font-extrabold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent my-1">
              {{ copy.bento.speedValue }}
            </div>
            <span class="text-xs opacity-70">{{ copy.bento.speedSub }}</span>
          </div>

          <div
            class="rounded-3xl border p-4 @3xl:p-5 backdrop-blur-xl flex flex-col justify-between"
            :class="
              dark
                ? 'border-white/10 bg-white/[0.06]'
                : 'border-white/70 bg-white/65 shadow-lg shadow-indigo-900/5'
            "
          >
            <span class="text-xs font-medium opacity-70">{{ copy.bento.uptimeTitle }}</span>
            <div class="text-3xl @3xl:text-4xl font-extrabold text-emerald-500 my-1">
              {{ copy.bento.uptimeValue }}
            </div>
            <div class="h-1.5 w-full rounded-full bg-emerald-500/20 overflow-hidden">
              <div class="h-full w-[98%] rounded-full bg-emerald-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
