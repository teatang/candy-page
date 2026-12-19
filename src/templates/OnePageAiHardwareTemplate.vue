<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #65：随身 AI 声学录音硬件 (EchoPin Wearable AI Recorder)
 * 特点：工业钛金属质感，单一竖屏长卷结构展现机身参数、双阵列拾音架构、端侧转写演示与预售批次预约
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
const whisperLive = ref(false)
const finish = ref<'titanium' | 'obsidian'>('obsidian')
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#0B0C0E] text-zinc-100' : 'bg-[#F4F4F5] text-zinc-900'"
  >
    <!-- 顶部工业规格条 -->
    <header class="px-5 py-3.5 border-b flex items-center justify-between text-xs font-mono" :class="dark ? 'border-zinc-800' : 'border-zinc-200'">
      <span class="font-bold tracking-wider">ECHOPIN // MK-II</span>
      <span class="text-[#FF4D00] font-bold">28g TITANIUM</span>
    </header>

    <!-- 1. Hero 主视觉 -->
    <section class="px-5 py-12 @3xl:px-10 space-y-5">
      <div class="inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-[11px] font-mono text-[#FF4D00] border-[#FF4D00]/40 bg-[#FF4D00]/10">
        ● ON-DEVICE WHISPER V4 NPU
      </div>
      <h1 class="text-3xl @3xl:text-5xl font-black tracking-tight">
        {{ isZh ? '别在衣领的 28 克端侧会议记忆胶囊。' : 'Your 28g Offline AI Voice Memory Capsule.' }}
      </h1>
      <p class="text-sm opacity-75 max-w-2xl leading-relaxed">
        {{ isZh ? 'CNC 五级钛合金机身、72 小时连续拾音续航、物理静音拨片。顺着单页向下浏览声学拆解图与端侧转写演示。' : 'Grade-5 CNC titanium chassis, 72-hour continuous recording, and physical mute latch. Scroll down for acoustic cutaway and live on-device demo.' }}
      </p>
    </section>

    <!-- 2. 核心硬件指标横排 -->
    <section class="px-5 py-6 @3xl:px-10 border-t grid gap-3 @md:grid-cols-4 font-mono" :class="dark ? 'border-zinc-800' : 'border-zinc-200'">
      <div v-for="stat in [
        { k: isZh ? '净重' : 'WEIGHT', v: '28g' },
        { k: isZh ? '连续续航' : 'BATTERY', v: '72 HRS' },
        { k: isZh ? '降噪深度' : 'ANC FLOOR', v: '-48 dB' },
        { k: isZh ? '加密存储' : 'FLASH VAULT', v: '128 GB' },
      ]" :key="stat.k" class="rounded-xl border p-3.5" :class="dark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-200 bg-white'">
        <div class="text-[10px] opacity-60">{{ stat.k }}</div>
        <div class="text-xl font-black text-[#FF4D00] mt-1">{{ stat.v }}</div>
      </div>
    </section>

    <!-- 3. 端侧实时转写互动预览 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-4" :class="dark ? 'border-zinc-800' : 'border-zinc-200'">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-bold">{{ isZh ? '纯本地零联网转写摘要' : 'Air-Gapped Local Transcription Preview' }}</h2>
        <button
          type="button"
          @click="whisperLive = !whisperLive"
          class="rounded-lg px-3 py-1.5 text-xs font-mono font-bold cursor-pointer transition-colors"
          :class="whisperLive ? 'bg-[#FF4D00] text-white' : (dark ? 'bg-zinc-800 text-zinc-200' : 'bg-zinc-200 text-zinc-900')"
        >
          {{ whisperLive ? (isZh ? '■ 停止模拟拾音' : '■ Stop Simulation') : (isZh ? '▶ 试听端侧会议纪要' : '▶ Simulate Summary') }}
        </button>
      </div>

      <div class="rounded-2xl border p-4 font-mono text-xs space-y-2" :class="dark ? 'border-zinc-800 bg-black/50' : 'border-zinc-300 bg-white'">
        <div class="text-[#FF4D00]">[00:14] Speaker A (Design):</div>
        <p class="opacity-85">
          {{ isZh ? '“下周二之前必须敲定新的暗黑模式钛金属边框反射参数。”' : '"Let’s finalize the titanium chamfer reflection tokens before Tuesday."' }}
        </p>
        <div v-if="whisperLive" class="mt-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-2.5 text-emerald-400">
          ✓ Action Item Extracted: Lock chamfer shader tokens -> Assign to Graphics Team (Due: Tue)
        </div>
      </div>
    </section>

    <!-- 4. 机身表面工艺选择与预购尾段 -->
    <section class="px-5 py-8 @3xl:px-10 border-t flex flex-col @md:flex-row items-start @md:items-center justify-between gap-4" :class="dark ? 'border-zinc-800' : 'border-zinc-200'">
      <div class="space-y-2">
        <div class="text-xs font-mono opacity-70">{{ isZh ? '选择首批限量表面处理' : 'Select Batch-01 Finish' }}</div>
        <div class="flex gap-2 text-xs">
          <button type="button" @click="finish = 'obsidian'" class="rounded-lg border px-3 py-1.5 cursor-pointer font-medium" :class="finish === 'obsidian' ? 'border-[#FF4D00] text-[#FF4D00]' : 'opacity-65'">
            {{ isZh ? '曜石磨砂黑' : 'Matte Obsidian' }}
          </button>
          <button type="button" @click="finish = 'titanium'" class="rounded-lg border px-3 py-1.5 cursor-pointer font-medium" :class="finish === 'titanium' ? 'border-[#FF4D00] text-[#FF4D00]' : 'opacity-65'">
            {{ isZh ? '原色喷砂钛' : 'Raw Sandblasted Ti' }}
          </button>
        </div>
      </div>
      <div class="text-right">
        <div class="text-2xl font-black font-mono">$179 USD</div>
        <div class="text-[11px] opacity-60">{{ isZh ? '含磁吸领夹 + 全球两年联保' : 'Includes MagClip + 2-Year Warranty' }}</div>
      </div>
    </section>
  </div>
</template>
