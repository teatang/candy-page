<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 06：千禧年 Y2K 复古视窗 (Retro Y2K VaporOS)
 * 包含 4 个完整可浏览网页：系统桌面 (desktop)、混音专辑 (mixtapes)、像素画廊 (gallery)、留言板 (guestbook)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'desktop')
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

const playing = ref(true)
const trackIndex = ref(0)
const eqPreset = ref<'POP' | 'BASS' | 'DREAM'>('DREAM')
const guestInput = ref('')
const guestNotes = ref([
  { user: 'CYBER_BUNNY_99', msg: 'Love the chrome bezels & synth beats!! ✨' },
  { user: 'NEON_RIDER', msg: '千禧年的快乐回来了 💿💿' },
])

const addGuestNote = () => {
  const val = guestInput.value.trim()
  if (!val) return
  guestNotes.value.unshift({ user: 'GUEST_2026', msg: val })
  guestInput.value = ''
}

const tracks = [
  '01_MIDNIGHT_STARLIGHT.MP3',
  '02_CHROME_DOLPHIN_99.WAV',
  '03_DREAMCAST_SKYLINE.OGG',
]

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        winTitle: 'CANDY_OS_2000.EXE',
        nav: [
          { id: 'desktop', label: '系统桌面' },
          { id: 'mixtapes', label: '混音专辑' },
          { id: 'gallery', label: '像素画廊' },
          { id: 'guestbook', label: '留言板' },
        ],
        heroTitle: '欢迎进入千禧数字梦境',
        heroDesc: '重温 2000 年代的闪耀镀铬美学：透明果冻外壳、像素视窗与合成器节拍。',
        playerTitle: '复古音频播放器',
        nextTrack: '下一首',
        status: playing.value ? '播放中 ▶' : '已暂停 ❚❚',
        launch: '打开混音专辑',
        shortcuts: ['🎵 我的音乐盒', '🖼️ 像素收藏', '💌 访客留言', '💾 系统盘 (42MB)'],
        albums: [
          { name: 'CHROME DOLPHIN', bpm: '128 BPM', genre: 'Future Funk', grad: 'from-pink-500 to-cyan-400' },
          { name: 'PLASTIC SKY 99', bpm: '112 BPM', genre: 'Vaporwave', grad: 'from-purple-500 to-amber-300' },
          { name: 'CYBER STARLIGHT', bpm: '136 BPM', genre: 'Eurobeat', grad: 'from-cyan-400 to-indigo-600' },
        ],
        badges: ['MADE WITH ♥', '800x600 READY', 'WINAMP SKIN', 'Y2K CERTIFIED', 'NO COOKIES', '256 COLORS'],
        guestPlaceholder: '留下你的千禧留言...',
        guestBtn: '发送留言',
      }
    : {
        winTitle: 'CANDY_OS_2000.EXE',
        nav: [
          { id: 'desktop', label: 'Desktop' },
          { id: 'mixtapes', label: 'Mixtapes' },
          { id: 'gallery', label: 'Pixel Art' },
          { id: 'guestbook', label: 'Guestbook' },
        ],
        heroTitle: 'WELCOME TO THE Y2K CYBERDREAM',
        heroDesc: 'Relive glossy 2000s chrome aesthetics: translucent jelly bezels, retro OS windows, and synth loops.',
        playerTitle: 'WIN_AMP_MINI.EXE',
        nextTrack: 'Next Track',
        status: playing.value ? 'PLAYING ▶' : 'PAUSED ❚❚',
        launch: 'OPEN MIXTAPES',
        shortcuts: ['🎵 Jukebox', '🖼️ Pixel Art', '💌 Guestbook', '💾 Drive C: (42MB)'],
        albums: [
          { name: 'CHROME DOLPHIN', bpm: '128 BPM', genre: 'Future Funk', grad: 'from-pink-500 to-cyan-400' },
          { name: 'PLASTIC SKY 99', bpm: '112 BPM', genre: 'Vaporwave', grad: 'from-purple-500 to-amber-300' },
          { name: 'CYBER STARLIGHT', bpm: '136 BPM', genre: 'Eurobeat', grad: 'from-cyan-400 to-indigo-600' },
        ],
        badges: ['MADE WITH ♥', '800x600 READY', 'WINAMP SKIN', 'Y2K CERTIFIED', 'NO COOKIES', '256 COLORS'],
        guestPlaceholder: 'Sign the Y2K guestbook...',
        guestBtn: 'POST MESSAGE',
      },
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[580px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 font-mono transition-colors duration-300',
      dark
        ? 'bg-gradient-to-br from-[#190933] via-[#2c0e4c] to-[#0a2342] text-pink-100'
        : 'bg-gradient-to-br from-pink-200 via-purple-200 to-cyan-200 text-slate-900',
    ]"
  >
    <div class="mx-auto max-w-5xl">
      <div class="border-2 shadow-[6px_6px_0px_rgba(0,0,0,0.35)]" :class="dark ? 'border-pink-400/70 bg-[#1a1033]/90' : 'border-white bg-[#E2E8F0]/95'">
        <!-- 窗口渐变标题栏 -->
        <div class="flex items-center justify-between gap-2 px-3 py-1.5 text-[11px] font-bold text-white" style="background: linear-gradient(90deg, #ff3cac 0%, #784ba0 50%, #2b86c5 100%)">
          <span class="truncate">💿 {{ copy.winTitle }}</span>
          <div class="flex gap-1 shrink-0">
            <span class="inline-flex h-4 w-4 items-center justify-center bg-slate-200 text-black text-[10px]">_</span>
            <span class="inline-flex h-4 w-4 items-center justify-center bg-slate-200 text-black text-[10px]">□</span>
            <span class="inline-flex h-4 w-4 items-center justify-center bg-rose-400 text-black text-[10px]">×</span>
          </div>
        </div>

        <!-- 经典系统菜单栏（切换 4 个程序页面） -->
        <div class="flex flex-wrap items-center gap-1 border-b px-3 py-1.5 text-xs" :class="dark ? 'border-pink-500/30 bg-[#120b24]' : 'border-slate-300 bg-slate-100'">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="px-3 py-1 font-bold transition-colors cursor-pointer"
            :class="page === item.id ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white' : 'hover:bg-pink-500/20'"
          >
            {{ item.label }}
          </button>
        </div>

        <!-- 页面 1：系统桌面 -->
        <div v-if="page === 'desktop'" class="p-4 @xl:p-6 space-y-6">
          <div class="grid grid-cols-1 gap-6 @3xl:grid-cols-12 @3xl:items-center">
            <div class="@3xl:col-span-7 space-y-4 min-w-0">
              <div class="inline-block rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-3 py-1 text-[10px] font-bold text-white">
                ★ ULTRA CHROME EDITION 2000 ★
              </div>
              <h1 class="text-xl @xl:text-2xl @3xl:text-4xl font-black tracking-tight font-sans leading-tight">{{ copy.heroTitle }}</h1>
              <p class="text-xs @3xl:text-sm opacity-85 font-sans leading-relaxed">{{ copy.heroDesc }}</p>
              <button type="button" @click="goPage('mixtapes')" class="rounded-full border-2 border-white bg-gradient-to-b from-pink-400 to-purple-600 px-6 py-2.5 text-xs font-bold text-white shadow-lg hover:brightness-110 cursor-pointer">
                ✨ {{ copy.launch }}
              </button>
            </div>

            <div class="@3xl:col-span-5 border-2 p-3.5 space-y-3 min-w-0" :class="dark ? 'border-cyan-400/60 bg-black/50' : 'border-slate-500 bg-slate-900 text-lime-300'">
              <div class="flex items-center justify-between text-[10px] text-cyan-300">
                <span>{{ copy.playerTitle }}</span>
                <span>{{ copy.status }}</span>
              </div>
              <div class="rounded bg-black/80 p-2.5 text-xs text-lime-400 truncate border border-lime-500/30">
                ♫ {{ tracks[trackIndex] }}
              </div>
              <div class="flex items-end gap-1 h-10 px-1">
                <div v-for="bar in 14" :key="bar" class="flex-1 rounded-t bg-gradient-to-t from-pink-500 to-cyan-300 transition-all duration-300" :style="{ height: playing ? `${25 + ((bar * 19 + trackIndex * 23) % 75)}%` : '18%' }" />
              </div>
              <div class="flex gap-2">
                <button type="button" @click="playing = !playing" class="flex-1 border border-white/40 bg-white/10 py-1.5 text-xs text-white hover:bg-white/20 cursor-pointer">
                  {{ playing ? 'PAUSE' : 'PLAY' }}
                </button>
                <button type="button" @click="trackIndex = (trackIndex + 1) % tracks.length" class="flex-1 border border-white/40 bg-white/10 py-1.5 text-xs text-white hover:bg-white/20 cursor-pointer">
                  {{ copy.nextTrack }} ⏭
                </button>
              </div>
            </div>
          </div>

          <!-- 桌面快捷图标栏 -->
          <div class="grid grid-cols-2 @3xl:grid-cols-4 gap-2.5 pt-2 border-t" :class="dark ? 'border-pink-500/25' : 'border-slate-300'">
            <button
              v-for="(sc, idx) in copy.shortcuts"
              :key="sc"
              type="button"
              @click="goPage(idx === 0 ? 'mixtapes' : idx === 1 ? 'gallery' : idx === 2 ? 'guestbook' : 'desktop')"
              class="border p-2.5 text-left text-xs font-bold transition-colors cursor-pointer"
              :class="dark ? 'border-white/20 bg-white/5 hover:bg-pink-500/20' : 'border-slate-400 bg-white/80 hover:bg-pink-100'"
            >
              {{ sc }}
            </button>
          </div>
        </div>

        <!-- 页面 2：混音专辑 -->
        <div v-else-if="page === 'mixtapes'" class="p-4 @xl:p-6 space-y-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-lg font-black">{{ copy.nav[1].label }}</h2>
            <div class="flex gap-1 text-[11px]">
              <button v-for="eq in (['POP', 'BASS', 'DREAM'] as const)" :key="eq" type="button" @click="eqPreset = eq" class="border px-2.5 py-0.5 font-bold cursor-pointer" :class="eqPreset === eq ? 'bg-cyan-400 text-black border-cyan-400' : 'border-current opacity-60'">
                EQ: {{ eq }}
              </button>
            </div>
          </div>
          <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
            <div v-for="(alb, idx) in copy.albums" :key="alb.name" class="border-2 p-4 space-y-3" :class="dark ? 'border-pink-400/50 bg-black/40' : 'border-slate-400 bg-white'">
              <div class="h-24 w-full bg-gradient-to-br flex items-center justify-center text-white font-black text-xl" :class="alb.grad">💿</div>
              <div class="text-sm font-black">{{ alb.name }}</div>
              <div class="flex justify-between text-[11px] opacity-75">
                <span>{{ alb.genre }}</span>
                <span>{{ alb.bpm }}</span>
              </div>
              <button type="button" @click="trackIndex = idx; playing = true; goPage('desktop')" class="w-full border py-1.5 text-xs font-bold cursor-pointer hover:bg-pink-500 hover:text-white">
                ▶ PLAY IN WINAMP
              </button>
            </div>
          </div>
        </div>

        <!-- 页面 3：像素画廊 -->
        <div v-else-if="page === 'gallery'" class="p-4 @xl:p-6 space-y-5">
          <h2 class="text-lg font-black">{{ copy.nav[2].label }} · 88x31 WEB BADGES</h2>
          <div class="flex flex-wrap gap-3">
            <span v-for="b in copy.badges" :key="b" class="border-2 border-white bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 px-3 py-1.5 text-xs font-black text-white shadow">
              {{ b }}
            </span>
          </div>
          <div class="grid grid-cols-2 @3xl:grid-cols-4 gap-3">
            <div v-for="n in 4" :key="n" class="aspect-square border-2 flex items-center justify-center text-3xl" :class="dark ? 'border-cyan-400/50 bg-black/40' : 'border-slate-400 bg-white'">
              {{ ['🐬', '🛸', '🕹️', '🌈'][n - 1] }}
            </div>
          </div>
        </div>

        <!-- 页面 4：留言板 -->
        <div v-else class="p-4 @xl:p-6 space-y-4">
          <h2 class="text-lg font-black">{{ copy.nav[3].label }}</h2>
          <div class="flex flex-col @xl:flex-row gap-2">
            <input v-model="guestInput" type="text" :placeholder="copy.guestPlaceholder" class="flex-1 border-2 px-3 py-2 text-xs bg-transparent outline-none" :class="dark ? 'border-cyan-400/60' : 'border-slate-500 bg-white'" />
            <button type="button" @click="addGuestNote" class="border-2 border-white bg-gradient-to-r from-pink-500 to-purple-600 px-4 py-2 text-xs font-bold text-white cursor-pointer">
              {{ copy.guestBtn }}
            </button>
          </div>
          <div class="space-y-2">
            <div v-for="(note, i) in guestNotes" :key="i" class="border p-3 text-xs space-y-1" :class="dark ? 'border-pink-400/30 bg-black/40' : 'border-slate-400 bg-white'">
              <div class="font-bold text-pink-500">@{{ note.user }}</div>
              <div>{{ note.msg }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
