<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 06：千禧年 Y2K 复古视窗 (Retro Y2K VaporOS)
 * 风格流派：全息金属光泽渐变、经典系统斜角边框、复古播放器桌面小组件
 * 响应式适配：基于 @container 容器查询，手机端紧凑视窗与堆叠播放器，平板与PC端并排布局
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const playing = ref(true)
const trackIndex = ref(0)

const tracks = [
  '01_MIDNIGHT_STARLIGHT.MP3',
  '02_CHROME_DOLPHIN_99.WAV',
  '03_DREAMCAST_SKYLINE.OGG',
]

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        winTitle: 'CANDY_OS_2000.EXE',
        heroTitle: '欢迎进入千禧数字梦境',
        heroDesc: '重温 2000 年代的闪耀镀铬美学：透明果冻外壳、像素视窗与合成器节拍。',
        playerTitle: '复古音频播放器',
        nextTrack: '下一首',
        status: playing.value ? '播放中 ▶' : '已暂停 ❚❚',
        launch: '进入元宇宙频道',
      }
    : {
        winTitle: 'CANDY_OS_2000.EXE',
        heroTitle: 'WELCOME TO THE Y2K CYBERDREAM',
        heroDesc: 'Relive glossy 2000s chrome aesthetics: translucent jelly bezels, retro OS windows, and synth loops.',
        playerTitle: 'WIN_AMP_MINI.EXE',
        nextTrack: 'Next Track',
        status: playing.value ? 'PLAYING ▶' : 'PAUSED ❚❚',
        launch: 'ENTER CHANNEL 99',
      },
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[540px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 font-mono transition-colors duration-300',
      dark
        ? 'bg-gradient-to-br from-[#190933] via-[#2c0e4c] to-[#0a2342] text-pink-100'
        : 'bg-gradient-to-br from-pink-200 via-purple-200 to-cyan-200 text-slate-900',
    ]"
  >
    <div class="mx-auto max-w-5xl">
      <!-- 经典复古操作系统窗口 -->
      <div
        class="border-2 shadow-[6px_6px_0px_rgba(0,0,0,0.35)]"
        :class="
          dark
            ? 'border-pink-400/70 bg-[#1a1033]/90'
            : 'border-white bg-[#E2E8F0]/90'
        "
      >
        <!-- 窗口渐变标题栏 -->
        <div
          class="flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] @3xl:text-xs font-bold text-white"
          style="background: linear-gradient(90deg, #ff3cac 0%, #784ba0 50%, #2b86c5 100%)"
        >
          <span class="truncate">💿 {{ copy.winTitle }}</span>
          <div class="flex gap-1 shrink-0">
            <span class="inline-flex h-4 w-4 items-center justify-center bg-slate-200 text-black text-[10px]">_</span>
            <span class="inline-flex h-4 w-4 items-center justify-center bg-slate-200 text-black text-[10px]">□</span>
            <span class="inline-flex h-4 w-4 items-center justify-center bg-rose-400 text-black text-[10px]">×</span>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-6 p-4 @xl:p-6 @3xl:grid-cols-12 @3xl:items-center">
          <div class="@3xl:col-span-7 space-y-4 min-w-0">
            <div class="inline-block rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-3 py-1 text-[10px] @3xl:text-[11px] font-bold text-white">
              ★ ULTRA CHROME EDITION 2000 ★
            </div>
            <h1 class="text-xl @xl:text-2xl @3xl:text-4xl font-black tracking-tight font-sans leading-tight">
              {{ copy.heroTitle }}
            </h1>
            <p class="text-xs @3xl:text-sm opacity-85 font-sans leading-relaxed">
              {{ copy.heroDesc }}
            </p>
            <button
              type="button"
              class="w-full @xl:w-auto rounded-full border-2 border-white bg-gradient-to-b from-pink-400 to-purple-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg hover:brightness-110 cursor-pointer"
            >
              ✨ {{ copy.launch }}
            </button>
          </div>

          <!-- 复古播放器小组件 -->
          <div
            class="@3xl:col-span-5 border-2 p-3.5 @3xl:p-4 space-y-3 min-w-0"
            :class="dark ? 'border-cyan-400/60 bg-black/50' : 'border-slate-500 bg-slate-900 text-lime-300'"
          >
            <div class="flex items-center justify-between text-[10px] @3xl:text-[11px] text-cyan-300">
              <span>{{ copy.playerTitle }}</span>
              <span>{{ copy.status }}</span>
            </div>
            <div class="rounded bg-black/80 p-2.5 @3xl:p-3 text-xs text-lime-400 truncate border border-lime-500/30">
              ♫ {{ tracks[trackIndex] }}
            </div>
            <div class="flex items-end gap-1 h-10 px-1">
              <div
                v-for="bar in 14"
                :key="bar"
                class="flex-1 rounded-t bg-gradient-to-t from-pink-500 to-cyan-300 transition-all duration-300"
                :style="{ height: playing ? `${25 + ((bar * 19 + trackIndex * 23) % 75)}%` : '18%' }"
              />
            </div>
            <div class="flex gap-2">
              <button
                type="button"
                @click="playing = !playing"
                class="flex-1 border border-white/40 bg-white/10 py-1.5 text-xs text-white hover:bg-white/20 cursor-pointer"
              >
                {{ playing ? 'PAUSE' : 'PLAY' }}
              </button>
              <button
                type="button"
                @click="trackIndex = (trackIndex + 1) % tracks.length"
                class="flex-1 border border-white/40 bg-white/10 py-1.5 text-xs text-white hover:bg-white/20 cursor-pointer"
              >
                {{ copy.nextTrack }} ⏭
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
