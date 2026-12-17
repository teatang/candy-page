<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 38：零信任网络安全态势感知 (AEGIS SOC)
 * 风格流派：矩阵雷达威胁防御风、告警阻断开关与合规状态
 * 包含 4 个可浏览网页：威胁态势 (radar)、入侵日志 (logs)、合规矩阵 (compliance)、响应剧本 (playbooks)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'radar')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const shieldActive = ref(true)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'AEGIS SOC',
        nav: [
          { id: 'radar', label: '威胁态势' },
          { id: 'logs', label: '拦截日志' },
          { id: 'compliance', label: '合规矩阵' },
          { id: 'playbooks', label: '自动剧本' },
        ],
        status: shieldActive.value ? 'ZERO-TRUST 防御开启' : '观察模式',
        logs: ['[BLOCKED] SQLi 尝试 · IP 185.22.xx.14', '[MITIGATED] DDoS 峰值 42 Gbps 已清洗'],
        certs: ['SOC2 Type II · PASSED', 'ISO 27001 · VERIFIED', 'GDPR Ready · ACTIVE'],
        playbook: '检测到异常凭据爆破 -> 自动吊销令牌并触发 MFA 二次验证',
      }
    : {
        brand: 'AEGIS SOC',
        nav: [
          { id: 'radar', label: 'Threat Radar' },
          { id: 'logs', label: 'Firewall Logs' },
          { id: 'compliance', label: 'Compliance' },
          { id: 'playbooks', label: 'Playbooks' },
        ],
        status: shieldActive.value ? 'ZERO-TRUST ARMED' : 'AUDIT ONLY',
        logs: ['[BLOCKED] SQLi attempt · IP 185.22.xx.14', '[MITIGATED] 42 Gbps DDoS surge scrubbed'],
        certs: ['SOC2 Type II · PASSED', 'ISO 27001 · VERIFIED', 'GDPR Ready · ACTIVE'],
        playbook: 'On credential stuffing -> Revoke JWT & Enforce Hardware MFA',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#040B09] text-emerald-50' : 'bg-[#F0F7F4] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-emerald-500/25' : 'border-emerald-700/20'">
        <button type="button" @click="goPage('radar')" class="text-sm font-black text-emerald-500 cursor-pointer">🛡️ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded px-2.5 py-1 font-bold cursor-pointer" :class="page === item.id ? 'bg-emerald-500 text-slate-950' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <button type="button" @click="shieldActive = !shieldActive" class="rounded-full px-3 py-1 text-[10px] font-bold cursor-pointer" :class="shieldActive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-400'">
          ● {{ copy.status }}
        </button>
      </header>

      <div v-if="page === 'radar'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div class="rounded-xl border p-5" :class="dark ? 'border-emerald-500/25 bg-emerald-950/20' : 'border-emerald-200 bg-white'">
          <div class="text-[11px] opacity-65">BLOCKED TODAY</div>
          <div class="text-3xl font-black text-emerald-500 mt-1">14,920</div>
        </div>
        <div class="rounded-xl border p-5" :class="dark ? 'border-emerald-500/25 bg-emerald-950/20' : 'border-emerald-200 bg-white'">
          <div class="text-[11px] opacity-65">MEAN TIME TO DETECT</div>
          <div class="text-3xl font-black text-cyan-500 mt-1">180ms</div>
        </div>
        <div class="rounded-xl border p-5" :class="dark ? 'border-emerald-500/25 bg-emerald-950/20' : 'border-emerald-200 bg-white'">
          <div class="text-[11px] opacity-65">ACTIVE ENDPOINTS</div>
          <div class="text-3xl font-black text-emerald-500 mt-1">4,280</div>
        </div>
      </div>

      <div v-else-if="page === 'logs'" class="space-y-2.5">
        <div v-for="l in copy.logs" :key="l" class="rounded-xl border p-4 text-xs font-bold text-rose-400" :class="dark ? 'border-slate-800 bg-black/50' : 'border-slate-200 bg-white'">
          {{ l }}
        </div>
      </div>

      <div v-else-if="page === 'compliance'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="c in copy.certs" :key="c" class="rounded-xl border p-5 text-xs font-bold text-emerald-500" :class="dark ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-emerald-200 bg-white'">
          ✓ {{ c }}
        </div>
      </div>

      <div v-else class="rounded-xl border p-6 text-xs font-bold" :class="dark ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-emerald-200 bg-white'">
        ⚡ {{ copy.playbook }}
      </div>
    </div>
  </div>
</template>
