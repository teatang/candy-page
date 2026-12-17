<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 03：现代毛玻璃便当盒落地页 (Glassmorphism Bento Grid)
 * 包含 4 个完整可浏览网页：产品概览 (overview)、边缘能力 (features)、团队方案 (pricing)、更新日志 (changelog)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'overview')
watch(
  () => props.activePage,
  (val) => {
    if (val) page.value = val
  },
)
const goPage = (id: string) => {
  page.value = id
  emit('update:activePage', id)
}

const selectedPlan = ref<'free' | 'pro'>('pro')
const activeFeature = ref(0)
const annualDiscount = ref(true)
const changelogTag = ref<'all' | 'feat' | 'perf'>('all')

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'PULSE EDGE',
        nav: [
          { id: 'overview', label: '产品概览' },
          { id: 'features', label: '边缘能力' },
          { id: 'pricing', label: '团队方案' },
          { id: 'changelog', label: '更新日志' },
        ],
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
          sdkTitle: '原生 SDK 支持',
          securityTitle: '零信任 mTLS 加密',
          securitySub: '每次边缘请求自动签发短期证书',
        },
        featuresPage: {
          title: '全栈边缘编排核心能力',
          items: [
            { name: 'Zero-Trust 边缘鉴权', ms: '3ms', desc: '在距离用户最近的 PoP 节点完成 JWT 与 OAuth2 令牌校验，拦截非法流量。' },
            { name: '分布式 KV 热缓存', ms: '5ms', desc: '支持基于 Tag 的毫秒级缓存失效，读多写少接口提速 12 倍。' },
            { name: '持久化任务队列', ms: '9ms', desc: '内建死信重试与指数退避机制，告别繁琐的外部消息中间件运维。' },
            { name: '全链路 OpenTelemetry', ms: '1ms', desc: '自动捕获每次路由瀑布流耗时，实时导出到任意观测平台。' },
          ],
        },
        pricingPage: {
          title: '透明灵活的开发者定价',
          annual: '按年订阅（省 20%）',
          tiers: [
            { name: 'Hobby 个人版', price: '¥0', desc: '适合个人作品与开源项目', items: ['每月 10 万次边缘请求', '10 个全球 PoP 节点', '社区支持'] },
            { name: 'Pro 团队版', price: annualDiscount.value ? '¥159' : '¥199', desc: '快速成长的 SaaS 团队首选', items: ['每月 1,000 万次请求', '310+ 全球节点自动路由', '实时日志流与告警'], highlight: true },
            { name: 'Scale 企业版', price: '¥899', desc: '高吞吐与定制 SLA 保障', items: ['无限并发边缘函数', '专属静态 IP 与 mTLS', '1 对 1 技术群支持'] },
          ],
        },
        changelogPage: {
          title: '产品演进与发布日志',
          releases: [
            { ver: 'v4.2.0', type: 'feat', date: '2026-12-10', title: '新增边缘 WebSocket 状态同步与容器查询预览', note: '支持单节点 10 万级长连接保持。' },
            { ver: 'v4.1.4', type: 'perf', date: '2026-11-24', title: 'V8 Isolate 冷启动耗时降低至 1.8ms', note: '内存占用相比上一代减少 38%。' },
            { ver: 'v4.0.0', type: 'feat', date: '2026-10-15', title: '全新 Bento 声明式路由编排引擎发布', note: '全面支持 TypeScript 5.9 类型推导。' },
          ],
        },
      }
    : {
        brand: 'PULSE EDGE',
        nav: [
          { id: 'overview', label: 'Overview' },
          { id: 'features', label: 'Capabilities' },
          { id: 'pricing', label: 'Pricing' },
          { id: 'changelog', label: 'Changelog' },
        ],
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
          sdkTitle: 'Native SDKs',
          securityTitle: 'Zero-Trust mTLS',
          securitySub: 'Ephemeral edge certificates on every hop',
        },
        featuresPage: {
          title: 'Core Edge Orchestration Capabilities',
          items: [
            { name: 'Zero-Trust Edge Auth', ms: '3ms', desc: 'Verify JWT & OAuth2 sessions at the nearest PoP before traffic hits your origin.' },
            { name: 'Distributed Hot KV Cache', ms: '5ms', desc: 'Tag-based instant invalidation delivering 12x faster read-heavy API responses.' },
            { name: 'Durable Background Queues', ms: '9ms', desc: 'Built-in retries and exponential backoff with zero broker maintenance.' },
            { name: 'OpenTelemetry Tracing', ms: '1ms', desc: 'Automatic request waterfall profiling exported to any observability sink.' },
          ],
        },
        pricingPage: {
          title: 'Transparent Builder Pricing',
          annual: 'Annual Billing (-20%)',
          tiers: [
            { name: 'Hobby', price: '$0', desc: 'For side projects & open source', items: ['100K requests / mo', '10 Edge PoPs', 'Community Discord'] },
            { name: 'Pro Team', price: annualDiscount.value ? '$23' : '$29', desc: 'For fast-moving product teams', items: ['10M requests / mo', 'All 310+ Global PoPs', 'Realtime Log Streaming'], highlight: true },
            { name: 'Scale', price: '$129', desc: 'High throughput & custom SLAs', items: ['Unlimited concurrency', 'Dedicated IP & mTLS', 'Priority Slack Channel'] },
          ],
        },
        changelogPage: {
          title: 'Release History & Updates',
          releases: [
            { ver: 'v4.2.0', type: 'feat', date: '2026-12-10', title: 'Stateful Edge WebSockets & TypeScript 5.9 support', note: 'Supports 100K concurrent sockets per PoP.' },
            { ver: 'v4.1.4', type: 'perf', date: '2026-11-24', title: 'V8 Isolate cold start reduced to 1.8ms', note: '38% lower memory footprint across all regions.' },
            { ver: 'v4.0.0', type: 'feat', date: '2026-10-15', title: 'Declarative Bento Workflow Engine 4.0', note: 'Zero-config edge routing manifest.' },
          ],
        },
      },
)

const filteredChangelog = computed(() =>
  changelogTag.value === 'all'
    ? copy.value.changelogPage.releases
    : copy.value.changelogPage.releases.filter((r) => r.type === changelogTag.value),
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[580px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#090d16] text-slate-100' : 'bg-gradient-to-br from-indigo-50 via-sky-50 to-rose-50 text-slate-900',
    ]"
  >
    <div class="pointer-events-none absolute top-10 left-1/4 h-72 w-72 rounded-full blur-3xl" :class="dark ? 'bg-indigo-600/30' : 'bg-indigo-300/50'" />
    <div class="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full blur-3xl" :class="dark ? 'bg-sky-500/25' : 'bg-sky-300/50'" />

    <div class="relative z-10 mx-auto max-w-5xl space-y-6">
      <!-- 毛玻璃悬浮导航栏 -->
      <header
        class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 backdrop-blur-xl"
        :class="dark ? 'border-white/10 bg-white/[0.06]' : 'border-white/80 bg-white/70 shadow-sm'"
      >
        <button type="button" @click="goPage('overview')" class="text-xs @3xl:text-sm font-extrabold tracking-wider cursor-pointer">
          ✦ {{ copy.brand }}
        </button>
        <nav class="flex flex-wrap gap-1">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded-xl px-2.5 @3xl:px-3 py-1 text-[11px] @3xl:text-xs font-medium transition-all cursor-pointer"
            :class="page === item.id ? 'bg-indigo-600 text-white shadow-xs' : 'opacity-75 hover:opacity-100'"
          >
            {{ item.label }}
          </button>
        </nav>
      </header>

      <!-- 页面 1：产品概览 Bento -->
      <div v-if="page === 'overview'" class="space-y-6">
        <div class="text-center space-y-3 max-w-2xl mx-auto">
          <span class="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-medium backdrop-blur-md" :class="dark ? 'border-white/15 bg-white/10 text-sky-200' : 'border-indigo-200 bg-white/75 text-indigo-700'">
            ✦ {{ copy.badge }}
          </span>
          <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl font-bold tracking-tight leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @xl:text-sm @3xl:text-base opacity-75">{{ copy.subtitle }}</p>
        </div>

        <div class="grid grid-cols-1 gap-4 @3xl:grid-cols-6">
          <div class="@3xl:col-span-4 rounded-3xl border p-4 @3xl:p-6 backdrop-blur-xl flex flex-col justify-between gap-4 min-w-0" :class="dark ? 'border-white/10 bg-white/[0.06] shadow-2xl' : 'border-white/70 bg-white/65 shadow-xl'">
            <div class="flex items-center justify-between">
              <span class="text-xs @3xl:text-sm font-semibold">{{ copy.bento.codeTitle }}</span>
              <div class="flex gap-1.5">
                <span class="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span class="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span class="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
            </div>
            <pre class="rounded-2xl p-3.5 text-[11px] @3xl:text-sm font-mono overflow-x-auto" :class="dark ? 'bg-black/50 text-sky-300' : 'bg-slate-900 text-sky-300'"><code>$ pnpm dlx pulse-edge deploy --global
✓ Bundled 14 edge routes in 320ms
✓ Live at https://api.candy-edge.dev</code></pre>
            <div class="flex flex-wrap items-center justify-between gap-2.5">
              <div class="flex flex-wrap gap-1.5">
                <button type="button" @click="selectedPlan = 'free'" class="rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer" :class="selectedPlan === 'free' ? 'bg-indigo-600 text-white' : dark ? 'bg-white/10 text-slate-300' : 'bg-slate-200/80 text-slate-700'">{{ copy.bento.planFree }}</button>
                <button type="button" @click="selectedPlan = 'pro'" class="rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer" :class="selectedPlan === 'pro' ? 'bg-indigo-600 text-white' : dark ? 'bg-white/10 text-slate-300' : 'bg-slate-200/80 text-slate-700'">{{ copy.bento.planPro }}</button>
              </div>
              <button type="button" @click="goPage('features')" class="rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md cursor-pointer">
                {{ copy.cta }} →
              </button>
            </div>
          </div>

          <div class="@3xl:col-span-2 grid grid-cols-1 @xl:grid-cols-2 @3xl:grid-cols-1 gap-4">
            <div class="rounded-3xl border p-4 @3xl:p-5 backdrop-blur-xl flex flex-col justify-between" :class="dark ? 'border-white/10 bg-white/[0.06]' : 'border-white/70 bg-white/65 shadow-lg'">
              <span class="text-xs font-medium opacity-70">{{ copy.bento.speedTitle }}</span>
              <div class="text-3xl font-extrabold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent my-1">{{ copy.bento.speedValue }}</div>
              <span class="text-xs opacity-70">{{ copy.bento.speedSub }}</span>
            </div>
            <div class="rounded-3xl border p-4 @3xl:p-5 backdrop-blur-xl flex flex-col justify-between" :class="dark ? 'border-white/10 bg-white/[0.06]' : 'border-white/70 bg-white/65 shadow-lg'">
              <span class="text-xs font-medium opacity-70">{{ copy.bento.uptimeTitle }}</span>
              <div class="text-3xl font-extrabold text-emerald-500 my-1">{{ copy.bento.uptimeValue }}</div>
              <div class="h-1.5 w-full rounded-full bg-emerald-500/20 overflow-hidden"><div class="h-full w-[98%] rounded-full bg-emerald-500" /></div>
            </div>
          </div>

          <!-- 底部第二排 Bento 小卡片 -->
          <div class="@3xl:col-span-3 rounded-3xl border p-4 backdrop-blur-xl flex items-center justify-between gap-3" :class="dark ? 'border-white/10 bg-white/[0.06]' : 'border-white/70 bg-white/65'">
            <div>
              <div class="text-xs font-bold">{{ copy.bento.securityTitle }}</div>
              <div class="text-[11px] opacity-70 mt-0.5">{{ copy.bento.securitySub }}</div>
            </div>
            <span class="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">TLS 1.3</span>
          </div>
          <div class="@3xl:col-span-3 rounded-3xl border p-4 backdrop-blur-xl flex items-center justify-between gap-3" :class="dark ? 'border-white/10 bg-white/[0.06]' : 'border-white/70 bg-white/65'">
            <span class="text-xs font-bold">{{ copy.bento.sdkTitle }}</span>
            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
              <span class="rounded-lg bg-indigo-500/15 px-2 py-1 text-indigo-400">TypeScript</span>
              <span class="rounded-lg bg-sky-500/15 px-2 py-1 text-sky-400">Go</span>
              <span class="rounded-lg bg-rose-500/15 px-2 py-1 text-rose-400">Rust</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 2：边缘能力 -->
      <div v-else-if="page === 'features'" class="space-y-5">
        <h2 class="text-xl @3xl:text-2xl font-bold text-center">{{ copy.featuresPage.title }}</h2>
        <div class="grid grid-cols-1 @3xl:grid-cols-12 gap-4">
          <div class="@3xl:col-span-5 space-y-2.5">
            <button
              v-for="(feat, idx) in copy.featuresPage.items"
              :key="feat.name"
              type="button"
              @click="activeFeature = idx"
              class="w-full text-left rounded-2xl border p-4 backdrop-blur-xl transition-all cursor-pointer"
              :class="activeFeature === idx ? 'border-indigo-500 bg-indigo-500/15' : dark ? 'border-white/10 bg-white/[0.05]' : 'border-white/70 bg-white/65'"
            >
              <div class="flex justify-between items-center">
                <span class="text-sm font-bold">{{ feat.name }}</span>
                <span class="text-xs font-mono text-sky-500">+{{ feat.ms }}</span>
              </div>
            </button>
          </div>
          <div class="@3xl:col-span-7 rounded-3xl border p-6 backdrop-blur-xl flex flex-col justify-between gap-5" :class="dark ? 'border-white/10 bg-white/[0.06]' : 'border-white/70 bg-white/75'">
            <div class="space-y-2">
              <span class="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-400">EDGE MODULE 0{{ activeFeature + 1 }}</span>
              <h3 class="text-xl font-bold">{{ copy.featuresPage.items[activeFeature].name }}</h3>
              <p class="text-sm opacity-80 leading-relaxed">{{ copy.featuresPage.items[activeFeature].desc }}</p>
            </div>
            <div class="space-y-2">
              <div class="flex justify-between text-xs font-mono opacity-70">
                <span>REQUEST WATERFALL</span>
                <span>{{ copy.featuresPage.items[activeFeature].ms }} overhead</span>
              </div>
              <div class="h-3 w-full rounded-full bg-indigo-500/15 overflow-hidden flex">
                <div class="h-full w-1/4 bg-indigo-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 3：团队方案 -->
      <div v-else-if="page === 'pricing'" class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-xl @3xl:text-2xl font-bold">{{ copy.pricingPage.title }}</h2>
          <button
            type="button"
            @click="annualDiscount = !annualDiscount"
            class="rounded-full border px-4 py-1.5 text-xs font-semibold backdrop-blur-md cursor-pointer"
            :class="annualDiscount ? 'border-indigo-500 bg-indigo-500/15 text-indigo-400' : 'border-border'"
          >
            {{ annualDiscount ? '✓ ' : '' }}{{ copy.pricingPage.annual }}
          </button>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div
            v-for="tier in copy.pricingPage.tiers"
            :key="tier.name"
            class="rounded-3xl border p-5 backdrop-blur-xl flex flex-col justify-between gap-4"
            :class="tier.highlight ? 'border-indigo-500 bg-indigo-500/10 shadow-xl' : dark ? 'border-white/10 bg-white/[0.06]' : 'border-white/70 bg-white/65'"
          >
            <div class="space-y-2">
              <div class="text-sm font-bold">{{ tier.name }}</div>
              <div class="text-3xl font-black text-indigo-500">{{ tier.price }}</div>
              <p class="text-xs opacity-75">{{ tier.desc }}</p>
              <ul class="pt-2 space-y-1.5 text-xs">
                <li v-for="i in tier.items" :key="i">✓ {{ i }}</li>
              </ul>
            </div>
            <button type="button" class="w-full rounded-full py-2 text-xs font-semibold cursor-pointer" :class="tier.highlight ? 'bg-indigo-600 text-white' : dark ? 'bg-white/10' : 'bg-slate-200'">
              {{ copy.cta }}
            </button>
          </div>
        </div>
      </div>

      <!-- 页面 4：更新日志 -->
      <div v-else class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-xl @3xl:text-2xl font-bold">{{ copy.changelogPage.title }}</h2>
          <div class="flex gap-1.5">
            <button v-for="tag in (['all', 'feat', 'perf'] as const)" :key="tag" type="button" @click="changelogTag = tag" class="rounded-full px-3 py-1 text-xs font-semibold uppercase cursor-pointer" :class="changelogTag === tag ? 'bg-indigo-600 text-white' : dark ? 'bg-white/10' : 'bg-white/80'">
              {{ tag }}
            </button>
          </div>
        </div>
        <div class="space-y-3">
          <div v-for="rel in filteredChangelog" :key="rel.ver" class="rounded-2xl border p-4 backdrop-blur-xl flex flex-col @2xl:flex-row @2xl:items-center justify-between gap-2" :class="dark ? 'border-white/10 bg-white/[0.06]' : 'border-white/75 bg-white/70'">
            <div>
              <div class="flex items-center gap-2">
                <span class="font-mono text-xs font-bold text-indigo-500">{{ rel.ver }}</span>
                <span class="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-sky-500">{{ rel.type }}</span>
                <span class="text-xs opacity-60">{{ rel.date }}</span>
              </div>
              <div class="mt-1 text-sm font-bold">{{ rel.title }}</div>
              <div class="text-xs opacity-75">{{ rel.note }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
