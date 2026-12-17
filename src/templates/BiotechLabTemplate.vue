<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 16：未来生物科技与基因实验室 (HELIX BIO)
 * 风格流派：临床级洁净医疗玻璃科研风、薄荷青与冰白高信任感界面
 * 包含 4 个可浏览网页：科研突破 (research)、研发管线 (pipeline)、临床数据 (trials)、合作联系 (partner)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'research')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const phaseFilter = ref<'ALL' | 'PHASE II' | 'PHASE III'>('ALL')
const inquirySent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'HELIX // BIO',
        nav: [
          { id: 'research', label: '科研突破' },
          { id: 'pipeline', label: '研发管线' },
          { id: 'trials', label: '临床数据' },
          { id: 'partner', label: '医药合作' },
        ],
        badge: 'CRISPR-AI 精准递送平台',
        title: '用生成式蛋白折叠加速下一代细胞疗法',
        desc: '结合百万级冷冻电镜结构库与脂质纳米颗粒靶向递送技术，将候选药物临床前周期缩短 60%。',
        metrics: [
          { label: '靶点亲和力提升', val: '14.2×' },
          { label: '活跃临床管线', val: '9 项' },
          { label: '脱靶率低于', val: '0.003%' },
        ],
        pipelines: [
          { code: 'HLX-104', target: '肝靶向 mRNA 代谢修复', phase: 'PHASE III', pct: 88 },
          { code: 'HLX-209', target: '实体瘤 CAR-NK 免疫疗法', phase: 'PHASE II', pct: 64 },
          { code: 'HLX-318', target: '神经退行蛋白清除剂', phase: 'PHASE II', pct: 52 },
        ],
        trialNote: '多中心双盲随机对照试验 · 42 家三甲医院联合入组',
        partnerBtn: inquirySent.value ? '合作资料已发送至商务团队 ✓' : '申请管线授权合作',
      }
    : {
        brand: 'HELIX // BIO',
        nav: [
          { id: 'research', label: 'Research' },
          { id: 'pipeline', label: 'Pipeline' },
          { id: 'trials', label: 'Clinical Data' },
          { id: 'partner', label: 'Partnering' },
        ],
        badge: 'CRISPR-AI PRECISION DELIVERY',
        title: 'Accelerating Cell Therapy via Generative Protein Folding',
        desc: 'Combining cryo-EM structural atlases with targeted lipid nanoparticles to compress preclinical discovery by 60%.',
        metrics: [
          { label: 'Target Affinity Gain', val: '14.2×' },
          { label: 'Active Clinical Programs', val: '9' },
          { label: 'Off-Target Rate', val: '< 0.003%' },
        ],
        pipelines: [
          { code: 'HLX-104', target: 'Hepatic mRNA Metabolic Repair', phase: 'PHASE III', pct: 88 },
          { code: 'HLX-209', target: 'Solid Tumor CAR-NK Therapy', phase: 'PHASE II', pct: 64 },
          { code: 'HLX-318', target: 'Neuro-Protein Clearance', phase: 'PHASE II', pct: 52 },
        ],
        trialNote: 'Multi-center randomized double-blind trials across 42 leading research hospitals',
        partnerBtn: inquirySent.value ? 'BD Inquiry Logged ✓' : 'Request Licensing Dossier',
      },
)

const filteredPipes = computed(() =>
  phaseFilter.value === 'ALL' ? copy.value.pipelines : copy.value.pipelines.filter((p) => p.phase === phaseFilter.value),
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#071518] text-teal-50' : 'bg-[#F0F9FA] text-slate-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-teal-800/40' : 'border-teal-200'">
        <button type="button" @click="goPage('research')" class="font-mono text-sm font-bold tracking-wider text-teal-500 cursor-pointer">🧬 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-medium">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-lg px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-teal-500 text-slate-950 font-bold' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'research'" class="space-y-6">
        <div class="space-y-3 max-w-2xl">
          <span class="inline-block rounded-full bg-teal-500/15 px-3 py-1 text-[11px] font-mono font-bold text-teal-500">{{ copy.badge }}</span>
          <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl font-bold leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed">{{ copy.desc }}</p>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="m in copy.metrics" :key="m.label" class="rounded-2xl border p-5" :class="dark ? 'border-teal-800/50 bg-teal-950/30' : 'border-teal-200 bg-white shadow-xs'">
            <div class="text-xs opacity-70">{{ m.label }}</div>
            <div class="mt-2 text-3xl font-black font-mono text-teal-500">{{ m.val }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'pipeline'" class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-xl font-bold">{{ copy.nav[1].label }}</h2>
          <div class="flex gap-1.5 text-xs font-mono">
            <button v-for="ph in (['ALL', 'PHASE II', 'PHASE III'] as const)" :key="ph" type="button" @click="phaseFilter = ph" class="rounded px-2.5 py-1 cursor-pointer" :class="phaseFilter === ph ? 'bg-teal-500 text-slate-950 font-bold' : dark ? 'bg-teal-950/50' : 'bg-white'">
              {{ ph }}
            </button>
          </div>
        </div>
        <div class="space-y-3">
          <div v-for="p in filteredPipes" :key="p.code" class="rounded-2xl border p-4 space-y-2" :class="dark ? 'border-teal-800/50 bg-teal-950/30' : 'border-teal-200 bg-white'">
            <div class="flex justify-between text-xs font-mono">
              <span class="font-bold text-teal-500">{{ p.code }}</span>
              <span class="rounded bg-teal-500/15 px-2 py-0.5 text-teal-500 font-bold">{{ p.phase }}</span>
            </div>
            <div class="text-sm font-bold">{{ p.target }}</div>
            <div class="h-2 w-full rounded-full bg-teal-500/15 overflow-hidden"><div class="h-full bg-teal-500" :style="{ width: `${p.pct}%` }" /></div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'trials'" class="rounded-2xl border p-8 text-center space-y-3" :class="dark ? 'border-teal-800/50 bg-teal-950/30' : 'border-teal-200 bg-white'">
        <div class="font-mono text-3xl font-black text-teal-500">99.4% SAFETY</div>
        <p class="text-sm opacity-80">{{ copy.trialNote }}</p>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-teal-800/50 bg-teal-950/30' : 'border-teal-200 bg-white'">
        <h2 class="text-xl font-bold">{{ copy.nav[3].label }}</h2>
        <button type="button" @click="inquirySent = true" class="rounded-full px-6 py-2.5 text-xs font-bold cursor-pointer" :class="inquirySent ? 'bg-emerald-500 text-slate-950' : 'bg-teal-500 text-slate-950'">
          {{ copy.partnerBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
