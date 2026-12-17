<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 43：端到端加密云盘协作 (VAULT DRIVE)
 * 风格流派：明快卡片式文件管理风、空间条与零知识密钥锁
 * 包含 4 个可浏览网页：文件空间 (files)、团队共享 (shared)、容量分析 (storage)、加密安全 (security)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'files')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const viewMode = ref<'grid' | 'list'>('grid')
const e2eeLocked = ref(true)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'VAULT DRIVE',
        nav: [
          { id: 'files', label: '我的文件' },
          { id: 'shared', label: '团队共享' },
          { id: 'storage', label: '容量分析' },
          { id: 'security', label: '加密安全' },
        ],
        files: [
          { name: '2026_品牌视觉规范.fig', size: '142 MB', type: 'FIGMA' },
          { name: 'Q4_财务审计报告.pdf', size: '8.4 MB', type: 'PDF' },
          { name: '产品发布会宣传片.mp4', size: '1.2 GB', type: 'VIDEO' },
        ],
        shared: ['设计系统资源库 (14 位成员)', '核心算法白皮书 (仅限内部)'],
        secNote: e2eeLocked.value ? '端到端零知识加密已激活 · 本地私钥签名' : '标准云端传输加密',
      }
    : {
        brand: 'VAULT DRIVE',
        nav: [
          { id: 'files', label: 'My Files' },
          { id: 'shared', label: 'Shared' },
          { id: 'storage', label: 'Storage' },
          { id: 'security', label: 'Zero-Knowledge' },
        ],
        files: [
          { name: '2026_Brand_System.fig', size: '142 MB', type: 'FIGMA' },
          { name: 'Q4_Audit_Report.pdf', size: '8.4 MB', type: 'PDF' },
          { name: 'Launch_Keynote.mp4', size: '1.2 GB', type: 'VIDEO' },
        ],
        shared: ['Design System Assets (14 members)', 'Core Architecture RFCs (Internal)'],
        secNote: e2eeLocked.value ? 'Client-Side E2EE Active · Hardware Key Bound' : 'Standard TLS Transport',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0E131F] text-slate-100' : 'bg-[#F4F7FB] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3" :class="dark ? 'border-slate-800 bg-[#151C2C]' : 'border-slate-200 bg-white'">
        <button type="button" @click="goPage('files')" class="text-sm font-black text-blue-500 cursor-pointer">☁️ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-blue-600 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'files'" class="space-y-4">
        <div class="flex justify-between items-center">
          <h2 class="text-base font-bold">{{ copy.nav[0].label }}</h2>
          <div class="flex gap-1 text-xs">
            <button type="button" @click="viewMode = 'grid'" class="rounded px-2.5 py-1 cursor-pointer" :class="viewMode === 'grid' ? 'bg-blue-600 text-white' : dark ? 'bg-slate-800' : 'bg-white'">Grid</button>
            <button type="button" @click="viewMode = 'list'" class="rounded px-2.5 py-1 cursor-pointer" :class="viewMode === 'list' ? 'bg-blue-600 text-white' : dark ? 'bg-slate-800' : 'bg-white'">List</button>
          </div>
        </div>
        <div :class="viewMode === 'grid' ? 'grid grid-cols-1 @2xl:grid-cols-3 gap-4' : 'space-y-2'">
          <div v-for="f in copy.files" :key="f.name" class="rounded-2xl border p-4 flex items-center justify-between gap-2" :class="dark ? 'border-slate-800 bg-[#151C2C]' : 'border-slate-200 bg-white'">
            <div class="min-w-0">
              <div class="text-[10px] font-mono text-blue-500 font-bold">{{ f.type }}</div>
              <div class="text-sm font-bold truncate">{{ f.name }}</div>
            </div>
            <span class="text-xs font-mono opacity-65 shrink-0">{{ f.size }}</span>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'shared'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="s in copy.shared" :key="s" class="rounded-2xl border p-5 text-sm font-bold" :class="dark ? 'border-slate-800 bg-[#151C2C]' : 'border-slate-200 bg-white'">
          👥 {{ s }}
        </div>
      </div>

      <div v-else-if="page === 'storage'" class="rounded-2xl border p-6 space-y-3" :class="dark ? 'border-slate-800 bg-[#151C2C]' : 'border-slate-200 bg-white'">
        <div class="flex justify-between text-xs font-bold">
          <span>642 GB / 2,000 GB</span>
          <span class="text-blue-500">32.1%</span>
        </div>
        <div class="h-3 rounded-full bg-blue-500/20 overflow-hidden"><div class="h-full w-1/3 bg-blue-600 rounded-full" /></div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-slate-800 bg-[#151C2C]' : 'border-slate-200 bg-white'">
        <div class="text-sm font-bold">{{ copy.secNote }}</div>
        <button type="button" @click="e2eeLocked = !e2eeLocked" class="rounded-full bg-blue-600 px-5 py-2 text-xs font-bold text-white cursor-pointer">
          Toggle Vault Lock
        </button>
      </div>
    </div>
  </div>
</template>
