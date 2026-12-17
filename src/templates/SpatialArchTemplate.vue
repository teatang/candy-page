<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 10：空间建筑极简主义作品集 (Spatial Architectural Minimal)
 * 包含 4 个完整可浏览网页：精选作品 (works)、项目档案 (archive)、材料实验 (research)、委托咨询 (contact)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'works')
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

const activeProject = ref(0)
const typologyFilter = ref<'all' | 'cultural' | 'civic'>('all')
const inquirySent = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        studio: 'KŌBŌ ARCHITECTS',
        nav: [
          { id: 'works', label: '精选作品' },
          { id: 'archive', label: '项目档案' },
          { id: 'research', label: '材料实验' },
          { id: 'contact', label: '委托咨询' },
        ],
        coords: '35.6762° N, 139.6503° E',
        title: '以光影与混凝土尺度，回应自然地形的沉默诗意',
        projects: [
          { code: 'PRJ-01', type: 'cultural', name: '海崖光影美术馆', location: '青岛 · 2026', area: '4,200 m²', note: '利用 14 度倾斜天窗引入海平面漫射光，减少人工照明能耗 62%。' },
          { code: 'PRJ-02', type: 'cultural', name: '竹林茶室与悬浮木构', location: '杭州 · 2025', area: '680 m²', note: '全榫卯雪松木结构架空于竹海之上，实现零混凝土基础介入。' },
          { code: 'PRJ-03', type: 'civic', name: '旧纺织厂数字图书馆', location: '上海 · 2026', area: '8,900 m²', note: '保留 1950 年代红砖锯齿屋顶，置入模块化钢结构阅读中庭。' },
          { code: 'PRJ-04', type: 'civic', name: '临水声学音乐厅', location: '苏州 · 2025', area: '6,100 m²', note: '双层清水混凝土壳体隔绝城市噪音，水面倒影延伸大厅尺度。' },
        ],
        materials: [
          { name: '杉木模压清水混凝土', carbon: '-28% 碳足迹', desc: '保留天然木材纹理的现浇墙面，兼顾高蓄热性能与触觉温度。' },
          { name: '碳化日本雪松 (Shou Sugi Ban)', carbon: '80 年免维护', desc: '表面微碳化处理赋予外立面优异的防火与耐候防虫能力。' },
          { name: '再生冷轧耐候钢', carbon: '92% 再生比例', desc: '随海风形成致密氧化保护层，与岩石海岸地貌自然融合。' },
        ],
        inquireTitle: '提交项目委托简报',
        inquireBtn: inquirySent.value ? '委托意向已登记 ✓' : '发送项目简报',
      }
    : {
        studio: 'KŌBŌ ARCHITECTS',
        nav: [
          { id: 'works', label: 'Selected' },
          { id: 'archive', label: 'Index' },
          { id: 'research', label: 'Materials' },
          { id: 'contact', label: 'Inquire' },
        ],
        coords: '35.6762° N, 139.6503° E',
        title: 'Silent Spatial Poetry Shaped by Daylight & Raw Concrete',
        projects: [
          { code: 'PRJ-01', type: 'cultural', name: 'Cliffside Daylight Museum', location: 'Qingdao · 2026', area: '4,200 m²', note: '14-degree angled skylights harvest ocean glare as soft diffused gallery light.' },
          { code: 'PRJ-02', type: 'cultural', name: 'Bamboo Canopy Tea Pavilion', location: 'Hangzhou · 2025', area: '680 m²', note: 'Joinery-only cedar frame suspended lightly above undisturbed forest floor.' },
          { code: 'PRJ-03', type: 'civic', name: 'Foundry Digital Athenaeum', location: 'Shanghai · 2026', area: '8,900 m²', note: '1950s sawtooth brick shell housing a modular steel reading atrium.' },
          { code: 'PRJ-04', type: 'civic', name: 'Waterfront Acoustic Hall', location: 'Suzhou · 2025', area: '6,100 m²', note: 'Double-shell raw concrete enclosure tuned for natural chamber resonance.' },
        ],
        materials: [
          { name: 'Board-Formed Raw Concrete', carbon: '-28% Embodied Carbon', desc: 'Cast-in-place walls imprinting natural cedar grain and high thermal mass.' },
          { name: 'Charred Cedar (Shou Sugi Ban)', carbon: '80-Yr Durability', desc: 'Traditional surface charring delivers fire resistance without synthetic coatings.' },
          { name: 'Recycled Weathering Steel', carbon: '92% Recycled Content', desc: 'Develops a stable patina that harmonizes with coastal rock formations.' },
        ],
        inquireTitle: 'Submit Project Commission Brief',
        inquireBtn: inquirySent.value ? 'Brief Logged ✓' : 'Transmit Commission Brief',
      },
)

const current = computed(() => copy.value.projects[activeProject.value])
const filteredArchive = computed(() =>
  typologyFilter.value === 'all'
    ? copy.value.projects
    : copy.value.projects.filter((p) => p.type === typologyFilter.value),
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#111315] text-zinc-100' : 'bg-[#ECEEEB] text-zinc-900',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-6">
      <!-- 建筑蓝图多页导航 -->
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-[11px] @3xl:text-xs font-mono tracking-widest uppercase" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
        <button type="button" @click="goPage('works')" class="font-semibold cursor-pointer">{{ copy.studio }}</button>
        <nav class="flex flex-wrap gap-1.5">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 transition-colors cursor-pointer" :class="page === item.id ? 'bg-amber-500 text-black font-bold' : 'opacity-65 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <span class="hidden @3xl:inline text-amber-500 font-semibold">{{ copy.coords }}</span>
      </header>

      <!-- 页面 1：精选作品 -->
      <div v-if="page === 'works'" class="space-y-6">
        <h1 class="text-xl @xl:text-2xl @3xl:text-4xl font-light tracking-tight leading-snug max-w-3xl">{{ copy.title }}</h1>
        <div class="grid grid-cols-1 gap-5 @3xl:gap-6 @3xl:grid-cols-12">
          <div class="@3xl:col-span-5 space-y-2">
            <button
              v-for="(proj, idx) in copy.projects.slice(0, 3)"
              :key="proj.code"
              type="button"
              @click="activeProject = idx"
              class="w-full text-left border-l-2 px-3.5 py-3 transition-all cursor-pointer"
              :class="activeProject === idx ? (dark ? 'border-amber-400 bg-zinc-900/90' : 'border-amber-600 bg-white shadow-xs') : (dark ? 'border-zinc-800 opacity-60 hover:opacity-100' : 'border-zinc-300 opacity-65 hover:opacity-100')"
            >
              <div class="flex items-center justify-between text-[10px] font-mono opacity-60">
                <span>{{ proj.code }}</span>
                <span>{{ proj.area }}</span>
              </div>
              <div class="mt-1 text-sm font-medium">{{ proj.name }}</div>
            </button>
          </div>
          <div class="@3xl:col-span-7 border p-5 @3xl:p-7 flex flex-col justify-between gap-5" :class="dark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-300 bg-white/80'">
            <div class="relative h-32 @3xl:h-36 border border-dashed flex items-center justify-center" :class="dark ? 'border-zinc-700' : 'border-zinc-300'">
              <div class="h-16 w-32 @3xl:h-20 @3xl:w-40 border border-amber-500/70 relative flex items-center justify-center">
                <div class="h-8 w-20 @3xl:h-10 @3xl:w-24 border" :class="dark ? 'border-zinc-600' : 'border-zinc-400'" />
                <span class="absolute -top-2.5 right-2 bg-amber-500 px-1.5 py-0.5 text-[10px] font-mono text-black">{{ current.code }}</span>
              </div>
            </div>
            <div class="space-y-2">
              <div class="flex flex-wrap justify-between text-[11px] font-mono opacity-70">
                <span>{{ current.location }}</span>
                <span>AREA · {{ current.area }}</span>
              </div>
              <h2 class="text-lg font-medium">{{ current.name }}</h2>
              <p class="text-xs @3xl:text-sm leading-relaxed opacity-75">{{ current.note }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 2：项目档案表 -->
      <div v-else-if="page === 'archive'" class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-light uppercase tracking-widest font-mono">{{ copy.nav[1].label }}</h2>
          <div class="flex gap-1.5 font-mono text-xs uppercase">
            <button v-for="tp in (['all', 'cultural', 'civic'] as const)" :key="tp" type="button" @click="typologyFilter = tp" class="border px-2.5 py-1 cursor-pointer" :class="[dark ? 'border-zinc-700' : 'border-zinc-300', typologyFilter === tp ? 'bg-amber-500 text-black font-bold border-amber-500' : '']">
              {{ tp }}
            </button>
          </div>
        </div>
        <div class="divide-y border" :class="dark ? 'divide-zinc-800 border-zinc-800' : 'divide-zinc-300 border-zinc-300 bg-white/70'">
          <div v-for="(p, idx) in filteredArchive" :key="p.code" @click="activeProject = idx; goPage('works')" class="p-4 flex flex-wrap items-center justify-between gap-2 hover:bg-amber-500/10 cursor-pointer">
            <div class="flex items-center gap-3">
              <span class="font-mono text-xs text-amber-500">{{ p.code }}</span>
              <span class="text-sm font-medium">{{ p.name }}</span>
            </div>
            <div class="flex gap-4 font-mono text-xs opacity-70">
              <span>{{ p.location }}</span>
              <span>{{ p.area }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 3：材料实验 -->
      <div v-else-if="page === 'research'" class="space-y-4">
        <h2 class="text-lg font-light uppercase tracking-widest font-mono">{{ copy.nav[2].label }}</h2>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
          <div v-for="mat in copy.materials" :key="mat.name" class="border p-5 space-y-3" :class="dark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-300 bg-white/80'">
            <span class="inline-block bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-500">{{ mat.carbon }}</span>
            <h3 class="text-base font-medium">{{ mat.name }}</h3>
            <p class="text-xs leading-relaxed opacity-75">{{ mat.desc }}</p>
          </div>
        </div>
      </div>

      <!-- 页面 4：委托咨询 -->
      <div v-else class="max-w-xl mx-auto border p-6 space-y-4" :class="dark ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-300 bg-white/80'">
        <div class="font-mono text-xs text-amber-500">NEW COMMISSION // 2026</div>
        <h2 class="text-xl font-light">{{ copy.inquireTitle }}</h2>
        <div class="grid grid-cols-2 gap-3 font-mono text-xs">
          <div class="border p-3" :class="dark ? 'border-zinc-700' : 'border-zinc-300'">SITE: COASTAL / URBAN</div>
          <div class="border p-3" :class="dark ? 'border-zinc-700' : 'border-zinc-300'">SCALE: 500–10,000 m²</div>
        </div>
        <button type="button" @click="inquirySent = true" class="w-full py-3 font-mono text-xs font-bold uppercase cursor-pointer" :class="inquirySent ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-black'">
          {{ copy.inquireBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
