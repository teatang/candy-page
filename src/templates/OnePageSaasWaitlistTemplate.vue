<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #68：零延迟边缘数据库发布页 (VoltEdge Serverless Postgres)
 * 特点：极光绿黑技术落地页，一页流展示边缘地区延迟模拟、数据库分支工作流与按需价格方案
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: true, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const selectedRegion = ref<'tok' | 'fra' | 'iad'>('tok')
const regionStats = {
  tok: { city: 'Tokyo (NRT)', p50: '8ms', p99: '19ms' },
  fra: { city: 'Frankfurt (FRA)', p50: '11ms', p99: '24ms' },
  iad: { city: 'Virginia (IAD)', p50: '6ms', p99: '15ms' },
}
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#060D12] text-slate-100' : 'bg-[#F8FAFC] text-slate-900'"
  >
    <header class="px-5 py-4 border-b flex items-center justify-between text-xs font-mono" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <span class="font-bold text-emerald-500">⚡ VoltEdge DB</span>
      <span class="opacity-70">POSTGRES 17 SERVERLESS</span>
    </header>

    <!-- 1. Hero -->
    <section class="px-5 py-10 @3xl:px-10 space-y-4">
      <h1 class="text-3xl @3xl:text-5xl font-extrabold tracking-tight">
        {{ isZh ? '像 Git 分支一样派生你的 Postgres 数据库。' : 'Serverless Postgres That Branches Like Git.' }}
      </h1>
      <p class="text-sm opacity-75 max-w-2xl">
        {{ isZh ? '从 0 毫秒冷启动到毫秒级全球只读副本，在单一竖向产品长页内完整了解架构基准、区域实测延迟与价格方案。' : 'Zero-to-one in milliseconds. Explore edge latency telemetry, copy-on-write branching, and transparent tiers on a single scroll.' }}
      </p>
      <div class="rounded-xl border p-3 font-mono text-xs flex items-center justify-between max-w-md" :class="dark ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300' : 'border-emerald-300 bg-emerald-50 text-emerald-800'">
        <span>$ npx voltedge init --branch prod</span>
        <span class="text-[10px] opacity-75">COPY READY</span>
      </div>
    </section>

    <!-- 2. 全球节点延迟交互测试 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-4" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-bold">{{ isZh ? '全球多区域实时读写延迟模拟' : 'Live Edge Region Latency Simulator' }}</h2>
        <div class="flex gap-1.5 text-xs font-mono">
          <button
            v-for="rg in (['tok', 'fra', 'iad'] as const)"
            :key="rg"
            type="button"
            @click="selectedRegion = rg"
            class="px-2.5 py-1 rounded-lg uppercase cursor-pointer"
            :class="selectedRegion === rg ? 'bg-emerald-500 text-black font-bold' : (dark ? 'bg-slate-800' : 'bg-slate-200')"
          >
            {{ rg }}
          </button>
        </div>
      </div>
      <div class="grid gap-3 @md:grid-cols-3 font-mono">
        <div class="rounded-xl border p-4" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'">
          <div class="text-[10px] opacity-60">ACTIVE POP</div>
          <div class="text-base font-bold mt-1">{{ regionStats[selectedRegion].city }}</div>
        </div>
        <div class="rounded-xl border p-4" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'">
          <div class="text-[10px] opacity-60">P50 EDGE READ</div>
          <div class="text-base font-bold text-emerald-500 mt-1">{{ regionStats[selectedRegion].p50 }}</div>
        </div>
        <div class="rounded-xl border p-4" :class="dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'">
          <div class="text-[10px] opacity-60">P99 WRITE</div>
          <div class="text-base font-bold text-sky-400 mt-1">{{ regionStats[selectedRegion].p99 }}</div>
        </div>
      </div>
    </section>

    <!-- 3. 纵向 3 步特性 + 定价表 -->
    <section class="px-5 py-8 @3xl:px-10 border-t grid gap-4 @md:grid-cols-2" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-slate-800 bg-slate-900/60' : 'border-slate-200 bg-white'">
        <div class="text-xs font-mono text-emerald-500 font-bold">FREE HOBBY TIER</div>
        <div class="text-2xl font-black">$0 / mo</div>
        <p class="text-xs opacity-75">{{ isZh ? '含 5GB 存储、10 个预览数据库分支与自动休眠保护。' : '5 GB NVMe storage, 10 preview branches & scale-to-zero.' }}</p>
      </div>
      <div class="rounded-2xl border p-5 space-y-2 border-emerald-500/50 bg-emerald-500/10">
        <div class="text-xs font-mono text-emerald-400 font-bold">PRO SCALE</div>
        <div class="text-2xl font-black">$29 / mo</div>
        <p class="text-xs opacity-80">{{ isZh ? '不限只读节点、30 天任意时间点回滚与 SOC2 审计日志。' : 'Unlimited read replicas, 30-day PITR & SOC2 audit trails.' }}</p>
      </div>
    </section>
  </div>
</template>
