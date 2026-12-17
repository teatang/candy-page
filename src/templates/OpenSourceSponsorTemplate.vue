<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 53：开源组织与赞助者中心 (OPENFORGE OSS)
 * 风格流派：极客社区贡献图谱风、Star 计数与赞助层级
 * 包含 4 个可浏览网页：开源项目 (repos)、贡献榜 (contributors)、赞助计划 (sponsors)、路线图 (roadmap)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'repos')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const stars = ref(14200)
const sponsored = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'OPENFORGE OSS',
        nav: [
          { id: 'repos', label: '开源仓库' },
          { id: 'contributors', label: '贡献者' },
          { id: 'sponsors', label: '赞助支持' },
          { id: 'roadmap', label: '路线图' },
        ],
        repos: [
          { name: 'openforge/candy-ui', lang: 'TypeScript', desc: '零运行时开销的现代化 Vue 组件原语库' },
          { name: 'openforge/turbo-mock', lang: 'Rust', desc: '毫秒级本地 API Mock 与契约测试工具' },
        ],
        contribs: ['@teatang · 482 commits', '@linmo · 319 commits', '@elena · 204 commits'],
        sponsorBtn: sponsored.value ? '感谢成为 OpenForge 月度赞助者 ♥' : '每月 $15 赞助开源维护',
        roadmap: ['Q1 2027 · 零配置 WebAssembly 插件系统', 'Q2 2027 · 可视化主题 Token Studio'],
      }
    : {
        brand: 'OPENFORGE OSS',
        nav: [
          { id: 'repos', label: 'Repos' },
          { id: 'contributors', label: 'Contributors' },
          { id: 'sponsors', label: 'Sponsors' },
          { id: 'roadmap', label: 'Roadmap' },
        ],
        repos: [
          { name: 'openforge/candy-ui', lang: 'TypeScript', desc: 'Zero-runtime accessible Vue component primitives' },
          { name: 'openforge/turbo-mock', lang: 'Rust', desc: 'Sub-millisecond local API mocking & contract testing' },
        ],
        contribs: ['@teatang · 482 commits', '@linmo · 319 commits', '@elena · 204 commits'],
        sponsorBtn: sponsored.value ? 'Thank You for Sponsoring OpenForge ♥' : 'Sponsor $15/mo on GitHub',
        roadmap: ['Q1 2027 · Zero-config WebAssembly Plugin Runtime', 'Q2 2027 · Visual Theme Token Studio'],
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0D1117] text-slate-100' : 'bg-[#F6F8FA] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-slate-800' : 'border-slate-200'">
        <button type="button" @click="goPage('repos')" class="font-mono text-sm font-black cursor-pointer">🐙 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-lg px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-pink-500 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <button type="button" @click="stars++" class="rounded-lg border px-2.5 py-1 font-mono text-xs cursor-pointer" :class="dark ? 'border-slate-700' : 'border-slate-300 bg-white'">
          ★ {{ stars }}
        </button>
      </header>

      <div v-if="page === 'repos'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="r in copy.repos" :key="r.name" class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-slate-800 bg-[#161B22]' : 'border-slate-200 bg-white'">
          <div class="flex justify-between font-mono text-xs">
            <span class="font-bold text-sky-500">{{ r.name }}</span>
            <span class="opacity-65">{{ r.lang }}</span>
          </div>
          <p class="text-xs opacity-80">{{ r.desc }}</p>
        </div>
      </div>

      <div v-else-if="page === 'contributors'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="c in copy.contribs" :key="c" class="rounded-2xl border p-5 font-mono text-xs font-bold" :class="dark ? 'border-slate-800 bg-[#161B22]' : 'border-slate-200 bg-white'">
          {{ c }}
        </div>
      </div>

      <div v-else-if="page === 'sponsors'" class="rounded-2xl border p-8 text-center" :class="dark ? 'border-slate-800 bg-[#161B22]' : 'border-slate-200 bg-white'">
        <button type="button" @click="sponsored = true" class="rounded-full px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="sponsored ? 'bg-emerald-500' : 'bg-pink-500'">
          {{ copy.sponsorBtn }}
        </button>
      </div>

      <div v-else class="space-y-3">
        <div v-for="rm in copy.roadmap" :key="rm" class="rounded-2xl border p-4 text-xs font-bold font-mono" :class="dark ? 'border-slate-800 bg-[#161B22]' : 'border-slate-200 bg-white'">
          🗺️ {{ rm }}
        </div>
      </div>
    </div>
  </div>
</template>
