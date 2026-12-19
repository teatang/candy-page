<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #78：原子化开源设计系统发布页 (PrismUI Token & Component System)
 * 特点：极客代码终端风格，单页线性浏览安装命令复制、交互圆角令牌调节与包体积对比数据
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
const radiusPx = ref(12)
const copiedCmd = ref(false)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#0D1117] text-[#E6EDF3]' : 'bg-[#FAFAFB] text-[#111827]'"
  >
    <header class="px-5 py-3.5 border-b flex items-center justify-between text-xs font-mono" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <span class="font-bold text-[#8B5CF6]">◈ PrismUI v2.4</span>
      <span class="text-emerald-500 font-bold">4.1 kB GZIPPED · WCAG AAA</span>
    </header>

    <!-- 1. Hero + 安装命令行 -->
    <section class="px-5 py-10 @3xl:px-10 space-y-4">
      <h1 class="text-3xl @3xl:text-5xl font-extrabold tracking-tight">
        {{ isZh ? '零运行时开销的原语级 Vue / React 设计令牌库。' : 'Zero-Runtime Design Primitives Crafted for Speed.' }}
      </h1>
      <p class="text-sm opacity-75 max-w-2xl">
        {{ isZh ? '本页采用单路由到底开发者发布流：直接拷贝安装指令，在线滑动调节全局令牌圆角并验收树摇后包体积。' : 'One continuous release page: copy install CLI, tweak live token radius, and verify tree-shaken bundle footprints.' }}
      </p>
      <button
        type="button"
        @click="copiedCmd = true"
        class="rounded-xl border px-4 py-2.5 font-mono text-xs flex items-center gap-4 cursor-pointer"
        :class="dark ? 'border-violet-500/40 bg-violet-950/30 text-violet-300' : 'border-violet-300 bg-violet-50 text-violet-900'"
      >
        <span>$ pnpm add @prism-ui/tokens @prism-ui/vue</span>
        <span class="font-bold">{{ copiedCmd ? '✓ COPIED' : 'COPY' }}</span>
      </button>
    </section>

    <!-- 2. 实时 Design Token 圆角调校试验场 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-4" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      <div class="flex items-center justify-between text-xs font-mono">
        <span class="font-bold">{{ isZh ? '交互调整全局令牌 --radius:' : 'Live Token --radius:' }} {{ radiusPx }}px</span>
        <span class="opacity-65">{{ isZh ? '实时预览下方组件外观变化' : 'Live preview updates below' }}</span>
      </div>
      <input v-model.number="radiusPx" type="range" min="0" max="24" step="2" class="w-full accent-[#8B5CF6] cursor-pointer" />
      <div class="grid gap-3 @md:grid-cols-2">
        <div
          class="border p-4 space-y-2 transition-all"
          :style="{ borderRadius: `${radiusPx}px` }"
          :class="dark ? 'border-slate-700 bg-slate-900' : 'border-slate-300 bg-white'"
        >
          <div class="text-sm font-bold">{{ isZh ? '对话框 / 卡片容器令牌' : 'Surface Card Token' }}</div>
          <p class="text-xs opacity-70">border-radius: {{ radiusPx }}px</p>
        </div>
        <div
          class="border p-4 flex items-center justify-between"
          :style="{ borderRadius: `${Math.max(4, radiusPx - 4)}px` }"
          :class="dark ? 'border-violet-500/40 bg-violet-950/20' : 'border-violet-300 bg-violet-50'"
        >
          <span class="text-xs font-bold">{{ isZh ? '嵌套次级按钮令牌' : 'Nested Action Pill' }}</span>
          <span class="px-3 py-1 bg-[#8B5CF6] text-white text-xs font-bold" :style="{ borderRadius: `${radiusPx}px` }">Submit</span>
        </div>
      </div>
    </section>

    <!-- 3. 开源许可尾段 -->
    <footer class="px-5 py-5 border-t text-center text-xs font-mono opacity-65" :class="dark ? 'border-slate-800' : 'border-slate-200'">
      MIT Licensed · TypeScript Strict · Zero External CSS Dependencies
    </footer>
  </div>
</template>
