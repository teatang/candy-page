<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 01：赛博霓虹 AI 云平台 (Cyberpunk Neon SaaS)
 * 风格流派：赛博朋克霓虹暗黑/荧光矩阵风
 * 响应式适配：基于 @container 容器查询，兼容手机 (390px)、平板 (768px) 与 PC 桌面端
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const activeCluster = ref<'tokyo' | 'frankfurt' | 'silicon'>('tokyo')
const boostEnabled = ref(true)
const mobileNavOpen = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        nav: ['神经节点', '算力定价', '安全协议'],
        status: '在线 · 11ms',
        title: '下一代分布式 AI 推理矩阵',
        subtitle: '毫秒级冷启动，为全球多模态大模型提供零损耗 GPU 路由调度。',
        ctaPrimary: '立即部署集群',
        ctaSecondary: '查看实时遥测',
        boostLabel: '超频加速模式',
        clusters: {
          tokyo: { label: '东京核心区', gpu: '1,024 × H200', load: '74%', tps: '92,400' },
          frankfurt: { label: '法兰克福区', gpu: '768 × B200', load: '58%', tps: '81,120' },
          silicon: { label: '硅谷主干网', gpu: '2,048 × H200', load: '86%', tps: '148,900' },
        },
        metrics: ['可用算力节点', '当前负载率', '每秒 Token 吞吐'],
      }
    : {
        nav: ['Neural Nodes', 'Pricing', 'Zero-Trust'],
        status: 'ONLINE · 11ms',
        title: 'Next-Gen Distributed AI Inference Matrix',
        subtitle: 'Sub-millisecond cold starts with lossless global GPU routing for multimodal foundation models.',
        ctaPrimary: 'Deploy Cluster',
        ctaSecondary: 'Live Telemetry',
        boostLabel: 'Turbo Overclock',
        clusters: {
          tokyo: { label: 'Tokyo Core', gpu: '1,024 × H200', load: '74%', tps: '92,400' },
          frankfurt: { label: 'Frankfurt EU', gpu: '768 × B200', load: '58%', tps: '81,120' },
          silicon: { label: 'Silicon Hub', gpu: '2,048 × H200', load: '86%', tps: '148,900' },
        },
        metrics: ['Active GPUs', 'Cluster Load', 'Tokens / Sec'],
      },
)

const currentCluster = computed(() => copy.value.clusters[activeCluster.value])
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[540px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 font-mono transition-colors duration-300',
      dark
        ? 'bg-[#060714] text-cyan-50'
        : 'bg-gradient-to-br from-slate-50 via-cyan-50/40 to-fuchsia-50/50 text-slate-900',
    ]"
  >
    <!-- 背景赛博网格线 -->
    <div
      class="pointer-events-none absolute inset-0 opacity-20"
      :style="{
        backgroundImage: dark
          ? 'linear-gradient(to right, rgba(34,211,238,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,70,239,0.18) 1px, transparent 1px)'
          : 'linear-gradient(to right, rgba(8,145,178,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(192,38,211,0.12) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }"
    />
    <!-- 霓虹光晕 -->
    <div
      class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl"
      :class="dark ? 'bg-fuchsia-600/25' : 'bg-fuchsia-400/20'"
    />
    <div
      class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl"
      :class="dark ? 'bg-cyan-500/25' : 'bg-cyan-400/20'"
    />

    <div class="relative z-10 mx-auto max-w-5xl space-y-6 @3xl:space-y-8">
      <!-- 响应式顶部导航栏：手机端折叠菜单，平板与PC横向展开 -->
      <header
        class="space-y-3 border-b pb-3.5 @3xl:pb-4"
        :class="dark ? 'border-cyan-500/20' : 'border-cyan-700/15'"
      >
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            <span class="text-sm @3xl:text-base font-bold tracking-widest uppercase">NEON//GRID</span>
          </div>

          <nav class="hidden @3xl:flex items-center gap-6 text-xs tracking-wider uppercase opacity-80">
            <span v-for="item in copy.nav" :key="item" class="hover:text-cyan-400 transition-colors cursor-pointer">
              {{ item }}
            </span>
          </nav>

          <div class="flex items-center gap-2">
            <div
              class="rounded-full border px-2.5 py-1 text-[10px] @3xl:text-[11px] font-semibold tracking-wider whitespace-nowrap"
              :class="
                dark
                  ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                  : 'border-emerald-600/30 bg-emerald-500/10 text-emerald-700'
              "
            >
              ● {{ copy.status }}
            </div>
            <button
              type="button"
              @click="mobileNavOpen = !mobileNavOpen"
              class="@3xl:hidden rounded-lg border px-2 py-1 text-xs cursor-pointer"
              :class="dark ? 'border-cyan-500/30 text-cyan-300' : 'border-cyan-700/25 text-cyan-800'"
            >
              {{ mobileNavOpen ? '✕' : '☰' }}
            </button>
          </div>
        </div>

        <!-- 手机端展开导航 -->
        <nav
          v-if="mobileNavOpen"
          class="@3xl:hidden flex flex-wrap gap-3 pt-1 text-xs tracking-wider uppercase opacity-85"
        >
          <span v-for="item in copy.nav" :key="item" class="hover:text-cyan-400 cursor-pointer">
            {{ item }}
          </span>
        </nav>
      </header>

      <!-- 主体响应式分栏：手机单列 -> 平板及PC左右双列 -->
      <div class="grid grid-cols-1 gap-6 @3xl:gap-8 @3xl:grid-cols-12 @3xl:items-center">
        <div class="@3xl:col-span-7 space-y-4 @3xl:space-y-5">
          <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl @5xl:text-5xl font-extrabold leading-tight tracking-tight font-sans">
            <span
              class="bg-clip-text text-transparent"
              :class="
                dark
                  ? 'bg-gradient-to-r from-cyan-300 via-sky-200 to-fuchsia-400'
                  : 'bg-gradient-to-r from-cyan-700 via-indigo-700 to-fuchsia-700'
              "
            >
              {{ copy.title }}
            </span>
          </h1>
          <p class="text-xs @xl:text-sm @3xl:text-base leading-relaxed font-sans" :class="dark ? 'text-slate-300' : 'text-slate-600'">
            {{ copy.subtitle }}
          </p>
          <div class="flex flex-col @sm:flex-row flex-wrap items-stretch @sm:items-center gap-2.5 pt-1">
            <button
              type="button"
              class="rounded-lg px-4 @3xl:px-5 py-2.5 text-xs @3xl:text-sm font-bold tracking-wide transition-all cursor-pointer text-center"
              :class="
                dark
                  ? 'bg-cyan-400 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.5)] hover:bg-cyan-300'
                  : 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/25 hover:bg-cyan-700'
              "
            >
              {{ copy.ctaPrimary }} →
            </button>
            <button
              type="button"
              @click="boostEnabled = !boostEnabled"
              class="rounded-lg border px-4 py-2.5 text-xs @3xl:text-sm font-medium transition-all cursor-pointer text-center"
              :class="
                boostEnabled
                  ? dark
                    ? 'border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-200'
                    : 'border-fuchsia-600 bg-fuchsia-500/15 text-fuchsia-700'
                  : dark
                    ? 'border-slate-700 bg-slate-900/60 text-slate-300'
                    : 'border-slate-300 bg-white text-slate-700'
              "
            >
              ⚡ {{ copy.boostLabel }}: {{ boostEnabled ? 'ON' : 'OFF' }}
            </button>
          </div>
        </div>

        <!-- 交互式 HUD 集群监控面板 -->
        <div
          class="@3xl:col-span-5 rounded-2xl border p-4 @3xl:p-5 backdrop-blur-md space-y-3.5"
          :class="
            dark
              ? 'border-cyan-500/30 bg-slate-950/75 shadow-[0_0_40px_rgba(34,211,238,0.12)]'
              : 'border-cyan-600/25 bg-white/85 shadow-xl shadow-cyan-900/5'
          "
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-[11px] uppercase tracking-widest opacity-70">CLUSTER // HUD</span>
            <div class="flex flex-wrap gap-1">
              <button
                v-for="key in (['tokyo', 'frankfurt', 'silicon'] as const)"
                :key="key"
                type="button"
                @click="activeCluster = key"
                class="rounded px-2 py-1 text-[10px] @3xl:text-[11px] font-semibold transition-all cursor-pointer"
                :class="
                  activeCluster === key
                    ? dark
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-cyan-600 text-white'
                    : dark
                      ? 'bg-slate-900 text-slate-400 hover:text-cyan-300'
                      : 'bg-slate-100 text-slate-600 hover:text-cyan-700'
                "
              >
                {{ copy.clusters[key].label }}
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 gap-2.5">
            <div
              class="rounded-xl border p-3 flex items-center justify-between gap-2"
              :class="dark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-slate-50'"
            >
              <span class="text-[11px] @3xl:text-xs opacity-75">{{ copy.metrics[0] }}</span>
              <span class="text-sm @3xl:text-base font-bold text-cyan-500">{{ currentCluster.gpu }}</span>
            </div>
            <div
              class="rounded-xl border p-3 flex items-center justify-between gap-2"
              :class="dark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-slate-50'"
            >
              <span class="text-[11px] @3xl:text-xs opacity-75">{{ copy.metrics[1] }}</span>
              <span class="text-sm @3xl:text-base font-bold text-fuchsia-500">{{ currentCluster.load }}</span>
            </div>
            <div
              class="rounded-xl border p-3 flex items-center justify-between gap-2"
              :class="dark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-slate-50'"
            >
              <span class="text-[11px] @3xl:text-xs opacity-75">{{ copy.metrics[2] }}</span>
              <span class="text-sm @3xl:text-base font-bold text-emerald-500">
                {{ boostEnabled ? `${currentCluster.tps} ⚡` : currentCluster.tps }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
