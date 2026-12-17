<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 01：赛博霓虹 AI 云平台 (Cyberpunk Neon SaaS)
 * 包含 4 个完整可浏览网页：矩阵首页 (home)、节点拓扑 (nodes)、算力定价 (pricing)、API 文档 (docs)
 * 支持日夜双模式、中英文双语及 PC/平板/手机容器查询响应式布局
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'home')
watch(
  () => props.activePage,
  (val) => {
    if (val) page.value = val
  },
)

const goPage = (id: string) => {
  page.value = id
  emit('update:activePage', id)
  mobileNavOpen.value = false
}

const activeCluster = ref<'tokyo' | 'frankfurt' | 'silicon'>('tokyo')
const boostEnabled = ref(true)
const mobileNavOpen = ref(false)
const regionFilter = ref<'all' | 'asia' | 'eu' | 'us'>('all')
const annualBilling = ref(true)
const gpuCount = ref(8)
const selectedEndpoint = ref(0)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        nav: [
          { id: 'home', label: '矩阵首页' },
          { id: 'nodes', label: '节点拓扑' },
          { id: 'pricing', label: '算力定价' },
          { id: 'docs', label: 'API 文档' },
        ],
        status: '在线 · 11ms',
        title: '下一代分布式 AI 推理矩阵',
        subtitle: '毫秒级冷启动，为全球多模态大模型提供零损耗 GPU 路由调度与零信任安全隔离。',
        ctaPrimary: '部署算力集群',
        ctaSecondary: '查看 API 文档',
        boostLabel: '超频加速模式',
        clusters: {
          tokyo: { label: '东京核心区', gpu: '1,024 × H200', load: '74%', tps: '92,400' },
          frankfurt: { label: '法兰克福区', gpu: '768 × B200', load: '58%', tps: '81,120' },
          silicon: { label: '硅谷主干网', gpu: '2,048 × H200', load: '86%', tps: '148,900' },
        },
        metrics: ['可用算力节点', '当前负载率', '每秒 Token 吞吐'],
        edgeTitle: '全球边缘推理骨干网',
        edgeSub: '24 个 Tier-4 数据中心光纤直连，自动规避拥塞路由',
        partners: ['HYPERION AI', 'SYNAPSE LAB', 'VOID VISION', 'AETHER OS'],
        nodesPage: {
          title: '实时 GPU 集群拓扑监控',
          subtitle: '按地理区域筛选高可用异构算力池，查看实时显存占用与温度遥测。',
          regions: [
            { id: 'all', label: '全部区域' },
            { id: 'asia', label: '亚太区' },
            { id: 'eu', label: '欧洲区' },
            { id: 'us', label: '北美区' },
          ],
          cards: [
            { code: 'TYO-01', region: 'asia', chip: 'NVIDIA H200', vram: '141GB HBM3e', util: 78, temp: '61°C', status: 'OPTIMAL' },
            { code: 'SIN-03', region: 'asia', chip: 'NVIDIA B200', vram: '192GB HBM3e', util: 64, temp: '57°C', status: 'OPTIMAL' },
            { code: 'FRA-02', region: 'eu', chip: 'NVIDIA H200', vram: '141GB HBM3e', util: 52, temp: '54°C', status: 'OPTIMAL' },
            { code: 'AMS-01', region: 'eu', chip: 'NVIDIA L40S', vram: '48GB GDDR6', util: 41, temp: '49°C', status: 'STANDBY' },
            { code: 'SJC-04', region: 'us', chip: 'NVIDIA B200', vram: '192GB HBM3e', util: 89, temp: '66°C', status: 'HIGH LOAD' },
            { code: 'IAD-02', region: 'us', chip: 'NVIDIA H200', vram: '141GB HBM3e', util: 71, temp: '59°C', status: 'OPTIMAL' },
          ],
        },
        pricingPage: {
          title: '弹性算力计费方案',
          subtitle: '按秒计费，零闲置成本，支持随时扩缩容与专属 VPC 网络穿透。',
          billingMonthly: '按月订阅',
          billingAnnual: '年付立省 25%',
          estimatorLabel: '预估并发 GPU 卡数',
          tiers: [
            { name: '极客实验节点', price: annualBilling.value ? '¥1,490' : '¥1,990', desc: '适合独立开发者与原型验证', perks: ['8 × H100 共享池', '100GB 高速 NVMe 缓存', '标准 REST & WebSocket'] },
            { name: '商业推理集群', price: annualBilling.value ? '¥6,800' : '¥8,900', desc: '高并发低延迟生产级业务首选', perks: ['独享 NVLink 节点', '自动冷热模型预加载', '99.99% SLA 赔付保障'], hot: true },
            { name: '主权私有矩阵', price: '定制报价', desc: '金融与政企级物理隔离集群', perks: ['专属机柜与专线互联', 'TEE 机密计算加密', '7×24 架构师驻场'] },
          ],
        },
        docsPage: {
          title: '开发者 API 与遥测接口',
          subtitle: '标准 OpenAI 兼容接口格式，3 行代码接入分布式超频矩阵。',
          endpoints: [
            { method: 'POST', path: '/v1/neural/inference', title: '多模态流式推理', code: `curl -X POST https://api.neongrid.ai/v1/neural/inference \\\n  -H "Authorization: Bearer ng_live_99x" \\\n  -d '{"model":"neon-v4-72b","stream":true,"boost":true}'`, res: '{"id":"inf_8842","latency_ms":11.4,"tokens_per_sec":214}' },
            { method: 'GET', path: '/v1/clusters/telemetry', title: '获取实时集群负载', code: `curl https://api.neongrid.ai/v1/clusters/telemetry?region=tokyo \\\n  -H "Authorization: Bearer ng_live_99x"`, res: '{"cluster":"TYO-01","active_gpus":1024,"temp_c":61,"uptime":"99.998%"}' },
            { method: 'WS', path: '/v1/stream/vision', title: '实时视频流解析', code: `const ws = new WebSocket("wss://api.neongrid.ai/v1/stream/vision");\nws.send(JSON.stringify({ fps: 60, precision: "fp8" }));`, res: '{"frame":420,"objects":14,"infer_time_ms":4.2}' },
          ],
        },
        footerNote: 'NEON//GRID MATRIX © 2026 · 全链路量子抗性加密',
      }
    : {
        nav: [
          { id: 'home', label: 'Matrix Home' },
          { id: 'nodes', label: 'GPU Nodes' },
          { id: 'pricing', label: 'Pricing' },
          { id: 'docs', label: 'API Docs' },
        ],
        status: 'ONLINE · 11ms',
        title: 'Next-Gen Distributed AI Inference Matrix',
        subtitle: 'Sub-millisecond cold starts with lossless global GPU routing and zero-trust enclave isolation.',
        ctaPrimary: 'Deploy Cluster',
        ctaSecondary: 'Explore API Docs',
        boostLabel: 'Turbo Overclock',
        clusters: {
          tokyo: { label: 'Tokyo Core', gpu: '1,024 × H200', load: '74%', tps: '92,400' },
          frankfurt: { label: 'Frankfurt EU', gpu: '768 × B200', load: '58%', tps: '81,120' },
          silicon: { label: 'Silicon Hub', gpu: '2,048 × H200', load: '86%', tps: '148,900' },
        },
        metrics: ['Active GPUs', 'Cluster Load', 'Tokens / Sec'],
        edgeTitle: 'Global Fiber Inference Backbone',
        edgeSub: '24 Tier-4 data centers linked with congestion-free optical routing',
        partners: ['HYPERION AI', 'SYNAPSE LAB', 'VOID VISION', 'AETHER OS'],
        nodesPage: {
          title: 'Live GPU Fleet Topology',
          subtitle: 'Filter regional compute clusters and inspect real-time HBM3e utilization and thermals.',
          regions: [
            { id: 'all', label: 'All Regions' },
            { id: 'asia', label: 'APAC' },
            { id: 'eu', label: 'Europe' },
            { id: 'us', label: 'Americas' },
          ],
          cards: [
            { code: 'TYO-01', region: 'asia', chip: 'NVIDIA H200', vram: '141GB HBM3e', util: 78, temp: '61°C', status: 'OPTIMAL' },
            { code: 'SIN-03', region: 'asia', chip: 'NVIDIA B200', vram: '192GB HBM3e', util: 64, temp: '57°C', status: 'OPTIMAL' },
            { code: 'FRA-02', region: 'eu', chip: 'NVIDIA H200', vram: '141GB HBM3e', util: 52, temp: '54°C', status: 'OPTIMAL' },
            { code: 'AMS-01', region: 'eu', chip: 'NVIDIA L40S', vram: '48GB GDDR6', util: 41, temp: '49°C', status: 'STANDBY' },
            { code: 'SJC-04', region: 'us', chip: 'NVIDIA B200', vram: '192GB HBM3e', util: 89, temp: '66°C', status: 'HIGH LOAD' },
            { code: 'IAD-02', region: 'us', chip: 'NVIDIA H200', vram: '141GB HBM3e', util: 71, temp: '59°C', status: 'OPTIMAL' },
          ],
        },
        pricingPage: {
          title: 'Elastic Compute Pricing',
          subtitle: 'Per-second billing with zero idle tax and instant auto-scaling.',
          billingMonthly: 'Monthly',
          billingAnnual: 'Annual (-25%)',
          estimatorLabel: 'Estimated Dedicated GPUs',
          tiers: [
            { name: 'Hacker Node', price: annualBilling.value ? '$199' : '$269', desc: 'Ideal for indie builders & prototypes', perks: ['8 × H100 Shared Pool', '100GB NVMe Model Cache', 'REST & WebSocket API'] },
            { name: 'Production Cluster', price: annualBilling.value ? '$940' : '$1,250', desc: 'Low-latency throughput for live AI apps', perks: ['Dedicated NVLink Nodes', 'Zero Cold-Start Warmup', '99.99% Uptime SLA'], hot: true },
            { name: 'Sovereign Matrix', price: 'Custom', desc: 'Air-gapped enterprise compute fabric', perks: ['Dedicated Racks & Peering', 'TEE Confidential Compute', '24/7 Solutions Architect'] },
          ],
        },
        docsPage: {
          title: 'Developer API & Telemetry Specs',
          subtitle: 'OpenAI-compatible endpoints ready in 3 lines of code.',
          endpoints: [
            { method: 'POST', path: '/v1/neural/inference', title: 'Streaming Multimodal Inference', code: `curl -X POST https://api.neongrid.ai/v1/neural/inference \\\n  -H "Authorization: Bearer ng_live_99x" \\\n  -d '{"model":"neon-v4-72b","stream":true,"boost":true}'`, res: '{"id":"inf_8842","latency_ms":11.4,"tokens_per_sec":214}' },
            { method: 'GET', path: '/v1/clusters/telemetry', title: 'Live Cluster Telemetry', code: `curl https://api.neongrid.ai/v1/clusters/telemetry?region=tokyo \\\n  -H "Authorization: Bearer ng_live_99x"`, res: '{"cluster":"TYO-01","active_gpus":1024,"temp_c":61,"uptime":"99.998%"}' },
            { method: 'WS', path: '/v1/stream/vision', title: 'Realtime Vision Stream', code: `const ws = new WebSocket("wss://api.neongrid.ai/v1/stream/vision");\nws.send(JSON.stringify({ fps: 60, precision: "fp8" }));`, res: '{"frame":420,"objects":14,"infer_time_ms":4.2}' },
          ],
        },
        footerNote: 'NEON//GRID MATRIX © 2026 · QUANTUM-SAFE ROUTING',
      },
)

const currentCluster = computed(() => copy.value.clusters[activeCluster.value])
const filteredNodes = computed(() =>
  regionFilter.value === 'all'
    ? copy.value.nodesPage.cards
    : copy.value.nodesPage.cards.filter((n) => n.region === regionFilter.value),
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[580px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 font-mono transition-colors duration-300 flex flex-col justify-between',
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
    <div class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl" :class="dark ? 'bg-fuchsia-600/25' : 'bg-fuchsia-400/20'" />
    <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl" :class="dark ? 'bg-cyan-500/25' : 'bg-cyan-400/20'" />

    <div class="relative z-10 mx-auto w-full max-w-5xl space-y-6 @3xl:space-y-8">
      <!-- 顶部多页面导航栏 -->
      <header class="space-y-3 border-b pb-3.5" :class="dark ? 'border-cyan-500/20' : 'border-cyan-700/15'">
        <div class="flex items-center justify-between gap-2">
          <button type="button" @click="goPage('home')" class="flex items-center gap-2 cursor-pointer">
            <span class="inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            <span class="text-sm @3xl:text-base font-bold tracking-widest uppercase">NEON//GRID</span>
          </button>

          <nav class="hidden @3xl:flex items-center gap-1.5 text-xs tracking-wider uppercase">
            <button
              v-for="item in copy.nav"
              :key="item.id"
              type="button"
              @click="goPage(item.id)"
              class="rounded-lg px-3 py-1.5 transition-all cursor-pointer"
              :class="
                page === item.id
                  ? dark
                    ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40'
                    : 'bg-cyan-600 text-white'
                  : 'opacity-75 hover:opacity-100'
              "
            >
              {{ item.label }}
            </button>
          </nav>

          <div class="flex items-center gap-2">
            <div
              class="rounded-full border px-2.5 py-1 text-[10px] @3xl:text-[11px] font-semibold tracking-wider whitespace-nowrap"
              :class="dark ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300' : 'border-emerald-600/30 bg-emerald-500/10 text-emerald-700'"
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

        <nav v-if="mobileNavOpen" class="@3xl:hidden flex flex-wrap gap-2 pt-1 text-xs tracking-wider uppercase">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded-lg px-2.5 py-1 cursor-pointer"
            :class="page === item.id ? 'bg-cyan-500 text-slate-950 font-bold' : 'border border-cyan-500/30 opacity-85'"
          >
            {{ item.label }}
          </button>
        </nav>
      </header>

      <!-- 页面 1：矩阵首页 -->
      <div v-if="page === 'home'" class="space-y-8">
        <div class="grid grid-cols-1 gap-6 @3xl:gap-8 @3xl:grid-cols-12 @3xl:items-center">
          <div class="@3xl:col-span-7 space-y-4">
            <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl @5xl:text-5xl font-extrabold leading-tight tracking-tight font-sans">
              <span
                class="bg-clip-text text-transparent"
                :class="dark ? 'bg-gradient-to-r from-cyan-300 via-sky-200 to-fuchsia-400' : 'bg-gradient-to-r from-cyan-700 via-indigo-700 to-fuchsia-700'"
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
                @click="goPage('nodes')"
                class="rounded-lg px-4 @3xl:px-5 py-2.5 text-xs @3xl:text-sm font-bold tracking-wide transition-all cursor-pointer"
                :class="dark ? 'bg-cyan-400 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.5)] hover:bg-cyan-300' : 'bg-cyan-600 text-white shadow-lg hover:bg-cyan-700'"
              >
                {{ copy.ctaPrimary }} →
              </button>
              <button
                type="button"
                @click="goPage('docs')"
                class="rounded-lg border px-4 py-2.5 text-xs @3xl:text-sm font-medium transition-all cursor-pointer"
                :class="dark ? 'border-cyan-500/40 bg-slate-900/60 text-cyan-200 hover:bg-cyan-500/15' : 'border-cyan-600/30 bg-white text-cyan-800'"
              >
                {{ copy.ctaSecondary }}
              </button>
              <button
                type="button"
                @click="boostEnabled = !boostEnabled"
                class="rounded-lg border px-4 py-2.5 text-xs @3xl:text-sm font-medium transition-all cursor-pointer"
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

          <div
            class="@3xl:col-span-5 rounded-2xl border p-4 @3xl:p-5 backdrop-blur-md space-y-3"
            :class="dark ? 'border-cyan-500/30 bg-slate-950/75 shadow-[0_0_40px_rgba(34,211,238,0.12)]' : 'border-cyan-600/25 bg-white/85 shadow-xl'"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-[11px] uppercase tracking-widest opacity-70">CLUSTER // HUD</span>
              <div class="flex flex-wrap gap-1">
                <button
                  v-for="key in (['tokyo', 'frankfurt', 'silicon'] as const)"
                  :key="key"
                  type="button"
                  @click="activeCluster = key"
                  class="rounded px-2 py-1 text-[10px] font-semibold transition-all cursor-pointer"
                  :class="activeCluster === key ? (dark ? 'bg-cyan-400 text-slate-950' : 'bg-cyan-600 text-white') : (dark ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-600')"
                >
                  {{ copy.clusters[key].label }}
                </button>
              </div>
            </div>
            <div class="grid grid-cols-1 gap-2.5">
              <div class="rounded-xl border p-3 flex items-center justify-between" :class="dark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-slate-50'">
                <span class="text-[11px] opacity-75">{{ copy.metrics[0] }}</span>
                <span class="text-sm font-bold text-cyan-500">{{ currentCluster.gpu }}</span>
              </div>
              <div class="rounded-xl border p-3 flex items-center justify-between" :class="dark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-slate-50'">
                <span class="text-[11px] opacity-75">{{ copy.metrics[1] }}</span>
                <span class="text-sm font-bold text-fuchsia-500">{{ currentCluster.load }}</span>
              </div>
              <div class="rounded-xl border p-3 flex items-center justify-between" :class="dark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-slate-50'">
                <span class="text-[11px] opacity-75">{{ copy.metrics[2] }}</span>
                <span class="text-sm font-bold text-emerald-500">{{ boostEnabled ? `${currentCluster.tps} ⚡` : currentCluster.tps }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 附加详情条：全球骨干网延迟与生态伙伴 -->
        <div class="rounded-2xl border p-4 @3xl:p-5 flex flex-col @3xl:flex-row @3xl:items-center justify-between gap-4" :class="dark ? 'border-cyan-500/20 bg-slate-950/60' : 'border-cyan-600/20 bg-white/75'">
          <div>
            <div class="text-xs font-bold text-cyan-500 uppercase">{{ copy.edgeTitle }}</div>
            <div class="text-xs opacity-75 font-sans mt-0.5">{{ copy.edgeSub }}</div>
          </div>
          <div class="flex flex-wrap gap-2">
            <span v-for="p in copy.partners" :key="p" class="rounded border px-2.5 py-1 text-[10px] font-bold tracking-widest" :class="dark ? 'border-slate-700 text-slate-300' : 'border-slate-300 text-slate-700'">
              {{ p }}
            </span>
          </div>
        </div>
      </div>

      <!-- 页面 2：节点拓扑 -->
      <div v-else-if="page === 'nodes'" class="space-y-5">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 class="text-xl @3xl:text-2xl font-bold font-sans">{{ copy.nodesPage.title }}</h2>
            <p class="text-xs opacity-75 font-sans mt-1">{{ copy.nodesPage.subtitle }}</p>
          </div>
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="reg in copy.nodesPage.regions"
              :key="reg.id"
              type="button"
              @click="regionFilter = reg.id as any"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
              :class="regionFilter === reg.id ? 'bg-cyan-400 text-slate-950' : dark ? 'bg-slate-900 text-slate-300 border border-slate-800' : 'bg-white text-slate-700 border border-slate-200'"
            >
              {{ reg.label }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 @2xl:grid-cols-2 @4xl:grid-cols-3 gap-4">
          <div
            v-for="node in filteredNodes"
            :key="node.code"
            class="rounded-2xl border p-4 space-y-3"
            :class="dark ? 'border-cyan-500/25 bg-slate-950/80' : 'border-cyan-600/20 bg-white/85'"
          >
            <div class="flex items-center justify-between">
              <span class="text-sm font-bold text-cyan-500">{{ node.code }}</span>
              <span class="rounded px-2 py-0.5 text-[10px] font-bold" :class="node.status === 'HIGH LOAD' ? 'bg-fuchsia-500/20 text-fuchsia-400' : 'bg-emerald-500/20 text-emerald-400'">
                {{ node.status }}
              </span>
            </div>
            <div class="text-xs font-sans font-semibold">{{ node.chip }} · {{ node.vram }}</div>
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] opacity-75">
                <span>VRAM UTIL</span>
                <span>{{ node.util }}% · {{ node.temp }}</span>
              </div>
              <div class="h-1.5 w-full rounded-full bg-slate-700/40 overflow-hidden">
                <div class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500" :style="{ width: `${node.util}%` }" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 3：算力定价 -->
      <div v-else-if="page === 'pricing'" class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-xl @3xl:text-2xl font-bold font-sans">{{ copy.pricingPage.title }}</h2>
            <p class="text-xs opacity-75 font-sans mt-1">{{ copy.pricingPage.subtitle }}</p>
          </div>
          <div class="inline-flex rounded-lg border p-1 text-xs" :class="dark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'">
            <button type="button" @click="annualBilling = false" class="rounded px-3 py-1 cursor-pointer" :class="!annualBilling ? 'bg-cyan-500 text-slate-950 font-bold' : 'opacity-70'">
              {{ copy.pricingPage.billingMonthly }}
            </button>
            <button type="button" @click="annualBilling = true" class="rounded px-3 py-1 cursor-pointer" :class="annualBilling ? 'bg-cyan-500 text-slate-950 font-bold' : 'opacity-70'">
              {{ copy.pricingPage.billingAnnual }}
            </button>
          </div>
        </div>

        <!-- 算力卡数估算器 -->
        <div class="rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-3" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white/80'">
          <span class="text-xs">{{ copy.pricingPage.estimatorLabel }}: <strong class="text-cyan-500">{{ gpuCount }} × H200</strong></span>
          <input v-model.number="gpuCount" type="range" min="1" max="64" class="w-40 accent-cyan-400 cursor-pointer" />
        </div>

        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div
            v-for="tier in copy.pricingPage.tiers"
            :key="tier.name"
            class="rounded-2xl border p-5 flex flex-col justify-between gap-4"
            :class="tier.hot ? (dark ? 'border-cyan-400 bg-cyan-950/30 shadow-[0_0_30px_rgba(34,211,238,0.15)]' : 'border-cyan-600 bg-white shadow-lg') : (dark ? 'border-slate-800 bg-slate-950/70' : 'border-slate-200 bg-white/80')"
          >
            <div class="space-y-2">
              <div class="text-sm font-bold font-sans">{{ tier.name }}</div>
              <div class="text-2xl font-black text-cyan-500">{{ tier.price }}</div>
              <p class="text-xs opacity-75 font-sans">{{ tier.desc }}</p>
              <ul class="pt-2 space-y-1.5 text-xs font-sans">
                <li v-for="perk in tier.perks" :key="perk">✓ {{ perk }}</li>
              </ul>
            </div>
            <button type="button" class="w-full rounded-lg py-2 text-xs font-bold cursor-pointer" :class="tier.hot ? 'bg-cyan-400 text-slate-950' : dark ? 'bg-slate-800 text-cyan-200' : 'bg-slate-100 text-slate-800'">
              {{ copy.ctaPrimary }}
            </button>
          </div>
        </div>
      </div>

      <!-- 页面 4：API 文档 -->
      <div v-else class="space-y-5">
        <div>
          <h2 class="text-xl @3xl:text-2xl font-bold font-sans">{{ copy.docsPage.title }}</h2>
          <p class="text-xs opacity-75 font-sans mt-1">{{ copy.docsPage.subtitle }}</p>
        </div>

        <div class="grid grid-cols-1 @3xl:grid-cols-12 gap-4">
          <div class="@3xl:col-span-5 space-y-2">
            <button
              v-for="(ep, idx) in copy.docsPage.endpoints"
              :key="ep.path"
              type="button"
              @click="selectedEndpoint = idx"
              class="w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer"
              :class="selectedEndpoint === idx ? (dark ? 'border-cyan-400 bg-cyan-950/40' : 'border-cyan-600 bg-cyan-50') : (dark ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-white/80')"
            >
              <div class="flex items-center gap-2 text-[11px] font-bold">
                <span class="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-fuchsia-400">{{ ep.method }}</span>
                <span class="truncate">{{ ep.path }}</span>
              </div>
              <div class="mt-1 text-xs font-sans opacity-80">{{ ep.title }}</div>
            </button>
          </div>

          <div class="@3xl:col-span-7 space-y-3 min-w-0">
            <pre class="rounded-xl border p-4 text-[11px] overflow-x-auto" :class="dark ? 'border-slate-800 bg-black/70 text-cyan-300' : 'border-slate-200 bg-slate-900 text-cyan-300'"><code>{{ copy.docsPage.endpoints[selectedEndpoint].code }}</code></pre>
            <div class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-emerald-600/25 bg-emerald-50'">
              <div class="text-[10px] font-bold uppercase text-emerald-500">200 OK · RESPONSE</div>
              <pre class="text-[11px] overflow-x-auto">{{ copy.docsPage.endpoints[selectedEndpoint].res }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 模版页脚快捷跳转 -->
    <footer class="relative z-10 mx-auto mt-8 w-full max-w-5xl border-t pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] opacity-70" :class="dark ? 'border-cyan-500/20' : 'border-cyan-700/15'">
      <span>{{ copy.footerNote }}</span>
      <div class="flex flex-wrap gap-3">
        <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="hover:text-cyan-400 cursor-pointer">
          {{ item.label }}
        </button>
      </div>
    </footer>
  </div>
</template>
