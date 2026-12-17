<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 21：极速现代开发者文档站 (HYPERDOCS)
 * 风格流派：极简高可读性技术文档风、语法高亮代码块、左侧树状目录与反馈按钮
 * 包含 4 个可浏览网页：快速入门 (quickstart)、API 参考 (reference)、插件生态 (plugins)、更新日志 (releases)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'quickstart')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const pkgMgr = ref<'pnpm' | 'npm' | 'bun'>('pnpm')
const helpful = ref<'yes' | 'no' | null>(null)

const installCmds = {
  pnpm: 'pnpm add @hyperdocs/core',
  npm: 'npm install @hyperdocs/core',
  bun: 'bun add @hyperdocs/core',
}

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'HYPERDOCS',
        nav: [
          { id: 'quickstart', label: '快速入门' },
          { id: 'reference', label: 'API 参考' },
          { id: 'plugins', label: '插件生态' },
          { id: 'releases', label: '版本日志' },
        ],
        title: '5 分钟构建毫秒级全文检索技术文档站',
        desc: '原生支持 MDX、OpenAPI 自动生成与零配置日夜主题切换，专为研发团队打造的阅读体验。',
        callout: '提示：HyperDocs v3 默认内置 Vite 静态预渲染，Lighthouse 性能评分高达 100。',
        apis: [
          { fn: 'defineDocsConfig(options)', ret: 'DocsConfig', desc: '声明站点标题、多语言路由与 Algolia 索引配置。' },
          { fn: 'useSearchIndex(query)', ret: 'Ref<SearchHit[]>', desc: '基于本地 WASM 分词器的毫秒级模糊搜索钩子。' },
        ],
        plugins: ['OpenAPI Playground', 'Mermaid 图表渲染', 'Git 贡献者追踪'],
        releases: ['v3.4.0 · 新增容器查询响应式示例块', 'v3.3.2 · 优化代码复制动画'],
      }
    : {
        brand: 'HYPERDOCS',
        nav: [
          { id: 'quickstart', label: 'Quickstart' },
          { id: 'reference', label: 'API Ref' },
          { id: 'plugins', label: 'Plugins' },
          { id: 'releases', label: 'Releases' },
        ],
        title: 'Ship Blazing-Fast Technical Docs in 5 Minutes',
        desc: 'Native MDX, OpenAPI playgrounds, and instant Day/Night themes crafted for developer clarity.',
        callout: 'Tip: HyperDocs v3 ships with static Vite prerendering for 100/100 Lighthouse scores.',
        apis: [
          { fn: 'defineDocsConfig(options)', ret: 'DocsConfig', desc: 'Configure site metadata, i18n routes, and search indexing.' },
          { fn: 'useSearchIndex(query)', ret: 'Ref<SearchHit[]>', desc: 'Sub-millisecond fuzzy search powered by local WASM.' },
        ],
        plugins: ['OpenAPI Playground', 'Mermaid Diagrams', 'Git Contributors'],
        releases: ['v3.4.0 · Responsive @container code previews', 'v3.3.2 · Smoother copy feedback'],
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0F1117] text-slate-200' : 'bg-white text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-slate-800' : 'border-slate-200'">
        <button type="button" @click="goPage('quickstart')" class="font-mono text-sm font-bold text-sky-500 cursor-pointer">📘 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-medium">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-lg px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-sky-500/15 text-sky-500 font-semibold' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div class="grid grid-cols-1 @3xl:grid-cols-12 gap-6">
        <aside class="@3xl:col-span-3 space-y-1 border-b @3xl:border-b-0 @3xl:border-r pb-4 @3xl:pr-4" :class="dark ? 'border-slate-800' : 'border-slate-200'">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="w-full text-left rounded-lg px-3 py-2 text-xs font-medium cursor-pointer" :class="page === item.id ? 'bg-sky-500 text-white font-semibold' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </aside>

        <main class="@3xl:col-span-9 space-y-5 min-w-0">
          <div v-if="page === 'quickstart'" class="space-y-4">
            <h1 class="text-2xl @3xl:text-3xl font-extrabold tracking-tight">{{ copy.title }}</h1>
            <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed">{{ copy.desc }}</p>
            <div class="rounded-xl border overflow-hidden" :class="dark ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-900 text-slate-100'">
              <div class="flex gap-2 border-b border-slate-800 px-3 py-2 text-[11px] font-mono">
                <button v-for="pm in (['pnpm', 'npm', 'bun'] as const)" :key="pm" type="button" @click="pkgMgr = pm" class="px-2 py-0.5 rounded cursor-pointer" :class="pkgMgr === pm ? 'bg-sky-500 text-white' : 'text-slate-400'">
                  {{ pm }}
                </button>
              </div>
              <pre class="p-4 text-xs font-mono text-sky-300 overflow-x-auto"><code>$ {{ installCmds[pkgMgr] }}</code></pre>
            </div>
            <div class="rounded-xl border-l-4 border-sky-500 p-4 text-xs" :class="dark ? 'bg-sky-950/30' : 'bg-sky-50'">
              {{ copy.callout }}
            </div>
            <div class="flex items-center gap-2 pt-2 text-xs opacity-80">
              <span>Was this helpful?</span>
              <button type="button" @click="helpful = 'yes'" class="rounded border px-2 py-0.5 cursor-pointer" :class="helpful === 'yes' ? 'border-emerald-500 text-emerald-500' : 'border-current/20'">👍 Yes</button>
              <button type="button" @click="helpful = 'no'" class="rounded border px-2 py-0.5 cursor-pointer" :class="helpful === 'no' ? 'border-rose-500 text-rose-500' : 'border-current/20'">👎 No</button>
            </div>
          </div>

          <div v-else-if="page === 'reference'" class="space-y-3">
            <h2 class="text-xl font-bold">{{ copy.nav[1].label }}</h2>
            <div v-for="api in copy.apis" :key="api.fn" class="rounded-xl border p-4 space-y-1.5" :class="dark ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'">
              <div class="flex flex-wrap justify-between gap-2 font-mono text-xs">
                <span class="font-bold text-sky-500">{{ api.fn }}</span>
                <span class="opacity-60">→ {{ api.ret }}</span>
              </div>
              <p class="text-xs opacity-80">{{ api.desc }}</p>
            </div>
          </div>

          <div v-else-if="page === 'plugins'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-3">
            <div v-for="pl in copy.plugins" :key="pl" class="rounded-xl border p-4 text-xs font-bold" :class="dark ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'">
              🔌 {{ pl }}
            </div>
          </div>

          <div v-else class="space-y-2.5">
            <div v-for="r in copy.releases" :key="r" class="rounded-xl border p-4 font-mono text-xs" :class="dark ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-slate-50'">
              {{ r }}
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>
