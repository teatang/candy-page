<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 10：空间建筑极简主义作品集 (Spatial Architectural Minimal)
 * 风格流派：建筑蓝图细线网格、冷灰岩板与琥珀坐标点缀、编号式项目索引交互
 * 响应式适配：手机端上下堆叠索引与蓝图详情，平板与PC端 5:7 分栏展示
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const activeProject = ref(0)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        studio: 'KŌBŌ ARCHITECTS // 建筑事务所',
        coords: '35.6762° N, 139.6503° E',
        title: '以光影与混凝土尺度，回应自然地形的沉默诗意',
        projects: [
          {
            code: 'PRJ-01',
            name: '海崖光影美术馆',
            location: '青岛 · 2026',
            area: '4,200 m²',
            note: '利用 14 度倾斜天窗引入海平面漫射光，减少人工照明能耗 62%。',
          },
          {
            code: 'PRJ-02',
            name: '竹林茶室与悬浮木构',
            location: '杭州 · 2025',
            area: '680 m²',
            note: '全榫卯雪松木结构架空于竹海之上，实现零混凝土基础介入。',
          },
          {
            code: 'PRJ-03',
            name: '旧纺织厂数字图书馆',
            location: '上海 · 2026',
            area: '8,900 m²',
            note: '保留 1950 年代红砖锯齿屋顶，置入模块化钢结构阅读中庭。',
          },
        ],
      }
    : {
        studio: 'KŌBŌ ARCHITECTS',
        coords: '35.6762° N, 139.6503° E',
        title: 'Silent Spatial Poetry Shaped by Daylight & Raw Concrete',
        projects: [
          {
            code: 'PRJ-01',
            name: 'Cliffside Daylight Museum',
            location: 'Qingdao · 2026',
            area: '4,200 m²',
            note: '14-degree angled skylights harvest ocean glare as soft diffused gallery light.',
          },
          {
            code: 'PRJ-02',
            name: 'Bamboo Canopy Tea Pavilion',
            location: 'Hangzhou · 2025',
            area: '680 m²',
            note: 'Joinery-only cedar frame suspended lightly above undisturbed forest floor.',
          },
          {
            code: 'PRJ-03',
            name: 'Foundry Digital Athenaeum',
            location: 'Shanghai · 2026',
            area: '8,900 m²',
            note: '1950s sawtooth brick shell housing a modular steel reading atrium.',
          },
        ],
      },
)

const current = computed(() => copy.value.projects[activeProject.value])
</script>

<template>
  <div
    :class="[
      '@container min-h-[540px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#111315] text-zinc-100' : 'bg-[#ECEEEB] text-zinc-900',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-6 @3xl:space-y-8">
      <!-- 建筑蓝图页眉 -->
      <div
        class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-[11px] @3xl:text-xs font-mono tracking-widest uppercase"
        :class="dark ? 'border-zinc-800' : 'border-zinc-300'"
      >
        <span>{{ copy.studio }}</span>
        <span class="text-amber-500 font-semibold">{{ copy.coords }}</span>
      </div>

      <h1 class="text-xl @xl:text-2xl @3xl:text-4xl font-light tracking-tight leading-snug max-w-3xl">
        {{ copy.title }}
      </h1>

      <!-- 建筑索引与平面详情分栏：手机单列 -> 平板与PC 5:7分栏 -->
      <div class="grid grid-cols-1 gap-5 @3xl:gap-6 @3xl:grid-cols-12">
        <div class="@3xl:col-span-5 space-y-2">
          <button
            v-for="(proj, idx) in copy.projects"
            :key="proj.code"
            type="button"
            @click="activeProject = idx"
            class="w-full text-left border-l-2 px-3.5 @3xl:px-4 py-3 transition-all cursor-pointer"
            :class="
              activeProject === idx
                ? dark
                  ? 'border-amber-400 bg-zinc-900/90'
                  : 'border-amber-600 bg-white shadow-xs'
                : dark
                  ? 'border-zinc-800 opacity-60 hover:opacity-100'
                  : 'border-zinc-300 opacity-65 hover:opacity-100'
            "
          >
            <div class="flex items-center justify-between text-[10px] @3xl:text-[11px] font-mono opacity-60">
              <span>{{ proj.code }}</span>
              <span>{{ proj.area }}</span>
            </div>
            <div class="mt-1 text-sm @3xl:text-base font-medium">{{ proj.name }}</div>
          </button>
        </div>

        <div
          class="@3xl:col-span-7 border p-4 @3xl:p-8 flex flex-col justify-between gap-5"
          :class="dark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-300 bg-white/80'"
        >
          <!-- 极简建筑线框示意 -->
          <div
            class="relative h-32 @3xl:h-36 border border-dashed flex items-center justify-center"
            :class="dark ? 'border-zinc-700' : 'border-zinc-300'"
          >
            <div class="h-16 w-32 @3xl:h-20 @3xl:w-40 border border-amber-500/70 relative flex items-center justify-center">
              <div class="h-8 w-20 @3xl:h-10 @3xl:w-24 border" :class="dark ? 'border-zinc-600' : 'border-zinc-400'" />
              <span class="absolute -top-2.5 right-2 bg-amber-500 px-1.5 py-0.5 text-[10px] font-mono text-black">
                {{ current.code }}
              </span>
            </div>
          </div>

          <div class="space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] @3xl:text-xs font-mono opacity-70">
              <span>{{ current.location }}</span>
              <span>AREA · {{ current.area }}</span>
            </div>
            <h2 class="text-lg @3xl:text-xl font-medium">{{ current.name }}</h2>
            <p class="text-xs @3xl:text-sm leading-relaxed opacity-75">{{ current.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
