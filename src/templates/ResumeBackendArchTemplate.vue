<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 54：分布式架构师极简白皮书简历 (SYSTEMS_ARCH // CV)
 * 风格流派：技术架构蓝图网格风、高并发吞吐指标与 RFC 技术方案展台
 * 包含 4 个可浏览网页：架构档案 (profile)、核心系统 (systems)、RFC 方案 (rfcs)、架构面邀约 (interview)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'profile')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const activeSystem = ref(0)
const selectedTrack = ref<'Go' | 'Rust' | 'K8s'>('Go')
const inviteBooked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'SYSTEMS_ARCH // 张子昂',
        nav: [
          { id: 'profile', label: '架构档案' },
          { id: 'systems', label: '核心系统' },
          { id: 'rfcs', label: 'RFC 方案' },
          { id: 'interview', label: '技术面邀约' },
        ],
        status: '8 年高并发后端架构经验 · 求职资深/首席后端工程师',
        title: '打造百万 QPS 与 99.995% 可用性的云原生分布式系统',
        desc: '深耕 Go / Rust 微服务治理、高吞吐消息队列与多活数据库分片，擅长在亿级流量下实现零停机演进与成本优化。',
        metrics: [
          { k: '峰值吞吐支撑', v: '1.2M QPS' },
          { k: '核心链路 SLA', v: '99.995%' },
          { k: 'P99 尾延迟', v: '18 ms' },
        ],
        stackNotes: {
          Go: 'Go 1.24 · gRPC / Protobuf · 高并发协程调度与内存零拷贝优化',
          Rust: 'Rust · Tokio / Tonic · 底层存储引擎与网关代理延迟降低 62%',
          K8s: 'Kubernetes · Istio Service Mesh · 跨三可用区无感故障转移',
        },
        systems: [
          { code: 'SYS-01', name: '全球多活分布式账本引擎', qps: '480K TPS', detail: '基于 Raft 共识与分片路由实现金融级强一致性，跨机房容灾切换 < 3 秒。' },
          { code: 'SYS-02', name: '高吞吐边缘事件总线', qps: '1.2M msg/s', detail: '自研零拷贝批量刷盘机制，Kafka 集群存储成本下降 41%。' },
          { code: 'SYS-03', name: '自适应熔断与限流网关', qps: '99.995% SLA', detail: '结合令牌桶与滑动窗口动态降级，成功抵御 8 次大促十倍流量洪峰。' },
        ],
        rfcs: [
          'RFC-014 · 亿级用户主库零停机在线平滑分片迁移方案',
          'RFC-022 · 基于背压信号的跨服务雪崩防护规范',
          'RFC-031 · 统一可观测性 OpenTelemetry 链路采样策略',
        ],
        interviewBtn: inviteBooked.value ? '架构与系统设计面试时间已锁定 ✓' : '预约系统设计技术面试',
      }
    : {
        brand: 'SYSTEMS_ARCH // ZHANG ZIANG',
        nav: [
          { id: 'profile', label: 'Profile' },
          { id: 'systems', label: 'Systems' },
          { id: 'rfcs', label: 'RFCs' },
          { id: 'interview', label: 'Interview' },
        ],
        status: '8 YRS DISTRIBUTED SYSTEMS · STAFF BACKEND ENGINEER',
        title: 'Engineering 1.2M QPS Cloud-Native Distributed Architectures',
        desc: 'Specializing in Go/Rust microservices, high-throughput event streaming, and zero-downtime multi-region database sharding.',
        metrics: [
          { k: 'Peak Throughput', v: '1.2M QPS' },
          { k: 'Core Uptime SLA', v: '99.995%' },
          { k: 'P99 Tail Latency', v: '18 ms' },
        ],
        stackNotes: {
          Go: 'Go 1.24 · gRPC / Protobuf · High-concurrency scheduler & zero-copy buffers',
          Rust: 'Rust · Tokio / Tonic · Storage engines & proxy latency cut by 62%',
          K8s: 'Kubernetes · Istio Service Mesh · Multi-AZ automated failover',
        },
        systems: [
          { code: 'SYS-01', name: 'Multi-Region Distributed Ledger', qps: '480K TPS', detail: 'Raft consensus sharding with financial consistency and < 3s regional failover.' },
          { code: 'SYS-02', name: 'Zero-Copy Edge Event Bus', qps: '1.2M msg/s', detail: 'Custom batch disk-flush pipeline cutting Kafka cluster storage cost by 41%.' },
          { code: 'SYS-03', name: 'Adaptive Backpressure Gateway', qps: '99.995% SLA', detail: 'Token-bucket & sliding-window shedding surviving 10x traffic surges.' },
        ],
        rfcs: [
          'RFC-014 · Zero-Downtime Live Sharding for 100M+ User Tables',
          'RFC-022 · Cross-Service Cascading Failure Circuit Breaking',
          'RFC-031 · Distributed OpenTelemetry Tail-Based Sampling',
        ],
        interviewBtn: inviteBooked.value ? 'System Design Interview Confirmed ✓' : 'Schedule System Design Interview',
      },
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[580px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300',
      dark ? 'bg-[#090D16] text-slate-100' : 'bg-[#F4F6FA] text-slate-900',
    ]"
  >
    <!-- 蓝图网格背景 -->
    <div
      class="pointer-events-none absolute inset-0 opacity-25"
      :style="{
        backgroundImage: dark
          ? 'linear-gradient(to right, rgba(99,102,241,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.18) 1px, transparent 1px)'
          : 'linear-gradient(to right, rgba(79,70,229,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(79,70,229,0.1) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }"
    />

    <div class="relative z-10 mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-indigo-500/25' : 'border-indigo-200'">
        <button type="button" @click="goPage('profile')" class="text-xs @3xl:text-sm font-black tracking-wider text-indigo-500 cursor-pointer">
          ◈ {{ copy.brand }}
        </button>
        <nav class="flex flex-wrap gap-1 text-xs">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded-md px-2.5 py-1 font-bold cursor-pointer"
            :class="page === item.id ? 'bg-indigo-600 text-white' : 'opacity-70 hover:opacity-100'"
          >
            {{ item.label }}
          </button>
        </nav>
      </header>

      <!-- 页面 1：架构师档案 -->
      <div v-if="page === 'profile'" class="space-y-6">
        <div class="space-y-3 max-w-3xl">
          <span class="inline-block rounded border px-2.5 py-1 text-[10px] font-bold text-indigo-500" :class="dark ? 'border-indigo-500/40 bg-indigo-500/10' : 'border-indigo-300 bg-white'">
            {{ copy.status }}
          </span>
          <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl font-black font-sans leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-80 font-sans leading-relaxed">{{ copy.desc }}</p>
        </div>

        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="m in copy.metrics" :key="m.k" class="rounded-xl border p-4" :class="dark ? 'border-slate-800 bg-slate-950/75' : 'border-indigo-200 bg-white'">
            <div class="text-[11px] opacity-65">{{ m.k }}</div>
            <div class="mt-1 text-2xl font-black text-indigo-500">{{ m.v }}</div>
          </div>
        </div>

        <div class="rounded-xl border p-4 space-y-3" :class="dark ? 'border-slate-800 bg-slate-950/75' : 'border-indigo-200 bg-white'">
          <div class="flex flex-wrap gap-1.5 text-xs">
            <button
              v-for="t in (['Go', 'Rust', 'K8s'] as const)"
              :key="t"
              type="button"
              @click="selectedTrack = t"
              class="rounded px-3 py-1 font-bold cursor-pointer"
              :class="selectedTrack === t ? 'bg-indigo-600 text-white' : dark ? 'bg-slate-900 text-slate-300' : 'bg-slate-100'"
            >
              {{ t }}
            </button>
          </div>
          <div class="text-xs font-sans opacity-85">{{ copy.stackNotes[selectedTrack] }}</div>
        </div>
      </div>

      <!-- 页面 2：核心系统 -->
      <div v-else-if="page === 'systems'" class="grid grid-cols-1 @3xl:grid-cols-12 gap-5">
        <div class="@3xl:col-span-5 space-y-2">
          <button
            v-for="(sys, idx) in copy.systems"
            :key="sys.code"
            type="button"
            @click="activeSystem = idx"
            class="w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer"
            :class="activeSystem === idx ? 'border-indigo-500 bg-indigo-500/15' : dark ? 'border-slate-800 bg-slate-950/60' : 'border-indigo-200 bg-white'"
          >
            <div class="flex justify-between text-[10px] text-indigo-500 font-bold">
              <span>{{ sys.code }}</span>
              <span>{{ sys.qps }}</span>
            </div>
            <div class="mt-1 text-sm font-bold font-sans">{{ sys.name }}</div>
          </button>
        </div>
        <div class="@3xl:col-span-7 rounded-xl border p-6 space-y-3" :class="dark ? 'border-slate-800 bg-slate-950/75' : 'border-indigo-200 bg-white'">
          <div class="text-xs text-indigo-500 font-bold">{{ copy.systems[activeSystem].code }} · {{ copy.systems[activeSystem].qps }}</div>
          <h2 class="text-lg font-bold font-sans">{{ copy.systems[activeSystem].name }}</h2>
          <p class="text-xs @3xl:text-sm font-sans leading-relaxed opacity-85">{{ copy.systems[activeSystem].detail }}</p>
        </div>
      </div>

      <!-- 页面 3：RFC 方案 -->
      <div v-else-if="page === 'rfcs'" class="space-y-3">
        <div v-for="r in copy.rfcs" :key="r" class="rounded-xl border p-4 text-xs font-bold" :class="dark ? 'border-slate-800 bg-slate-950/75' : 'border-indigo-200 bg-white'">
          📄 {{ r }}
        </div>
      </div>

      <!-- 页面 4：技术面邀约 -->
      <div v-else class="rounded-xl border p-8 text-center space-y-4" :class="dark ? 'border-slate-800 bg-slate-950/75' : 'border-indigo-200 bg-white'">
        <div class="text-xs text-indigo-500 font-bold">SYSTEM DESIGN & CODING ROUNDS</div>
        <button type="button" @click="inviteBooked = true" class="rounded-lg px-6 py-3 text-xs font-bold cursor-pointer" :class="inviteBooked ? 'bg-emerald-500 text-slate-950' : 'bg-indigo-600 text-white'">
          {{ copy.interviewBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
