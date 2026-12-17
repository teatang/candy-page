<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 48：网页版合成器音乐工作站 (MODULAR WAVE)
 * 风格流派：硬件模块化旋钮合成器风、16步进音序器点击交互
 * 包含 4 个可浏览网页：音序器 (sequencer)、预设音色 (patches)、效果器链 (fx)、导出工程 (export)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'sequencer')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const steps = ref([true, false, true, false, true, true, false, true])
const bpm = ref(124)
const exported = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'MODULAR WAVE // DAW',
        nav: [
          { id: 'sequencer', label: '步进音序器' },
          { id: 'patches', label: '模拟音色' },
          { id: 'fx', label: '效果器链' },
          { id: 'export', label: '导出音频' },
        ],
        patches: ['JUNO-106 暖弦乐 Pad', 'TB-303 酸性贝斯线', 'PROPHET-5 铜管主奏'],
        fx: ['Tape Delay 磁带延迟 (32%)', 'Shimmer Reverb 空间混响 (48%)'],
        exportBtn: exported.value ? '已生成 24-bit WAV 母带 ✓' : '渲染并导出 WAV 工程',
      }
    : {
        brand: 'MODULAR WAVE // DAW',
        nav: [
          { id: 'sequencer', label: 'Sequencer' },
          { id: 'patches', label: 'Patches' },
          { id: 'fx', label: 'FX Rack' },
          { id: 'export', label: 'Export' },
        ],
        patches: ['JUNO-106 Warm String Pad', 'TB-303 Acid Bassline', 'PROPHET-5 Brass Lead'],
        fx: ['Tape Delay (32% Mix)', 'Shimmer Space Reverb (48% Mix)'],
        exportBtn: exported.value ? '24-Bit WAV Master Rendered ✓' : 'Render & Export WAV',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 font-mono transition-colors duration-300', dark ? 'bg-[#141416] text-zinc-100' : 'bg-[#E5E5E7] text-zinc-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3" :class="dark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-400 bg-zinc-200'">
        <button type="button" @click="goPage('sequencer')" class="text-sm font-black text-orange-500 cursor-pointer">🎛️ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded px-2.5 py-1 font-bold cursor-pointer" :class="page === item.id ? 'bg-orange-500 text-black' : 'opacity-75'">
            {{ item.label }}
          </button>
        </nav>
        <span class="rounded bg-black px-2.5 py-1 text-xs text-lime-400">{{ bpm }} BPM</span>
      </header>

      <div v-if="page === 'sequencer'" class="rounded-2xl border p-6 space-y-5" :class="dark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-400 bg-white'">
        <div class="flex justify-between items-center text-xs">
          <span>8-STEP ANALOG PATTERN</span>
          <input v-model.number="bpm" type="range" min="80" max="160" class="w-32 accent-orange-500 cursor-pointer" />
        </div>
        <div class="grid grid-cols-4 @2xl:grid-cols-8 gap-2.5">
          <button v-for="(on, i) in steps" :key="i" type="button" @click="steps[i] = !steps[i]" class="h-16 rounded-lg border-2 flex flex-col items-center justify-center text-xs font-bold cursor-pointer" :class="on ? 'border-orange-500 bg-orange-500 text-black' : dark ? 'border-zinc-700 bg-zinc-800' : 'border-zinc-300 bg-zinc-100'">
            <span>0{{ i + 1 }}</span>
            <span class="text-[10px]">{{ on ? '●' : '○' }}</span>
          </button>
        </div>
      </div>

      <div v-else-if="page === 'patches'" class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
        <div v-for="p in copy.patches" :key="p" class="rounded-xl border p-5 text-xs font-bold" :class="dark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-400 bg-white'">
          🎹 {{ p }}
        </div>
      </div>

      <div v-else-if="page === 'fx'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="f in copy.fx" :key="f" class="rounded-xl border p-5 text-xs font-bold text-cyan-500" :class="dark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-400 bg-white'">
          🎚️ {{ f }}
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center" :class="dark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-400 bg-white'">
        <button type="button" @click="exported = true" class="rounded-lg px-6 py-3 text-xs font-bold cursor-pointer" :class="exported ? 'bg-emerald-500 text-black' : 'bg-orange-500 text-black'">
          {{ copy.exportBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
