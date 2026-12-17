<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 04：新粗野主义波普游戏工作室 (Neo-Brutalism Studio)
 * 包含 4 个完整可浏览网页：工坊首页 (studio)、游戏图鉴 (games)、开发日志 (devlog)、周边商店 (shop)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'studio')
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

const likes = ref(2048)
const liked = ref(false)
const platformFilter = ref<'all' | 'PC' | 'Switch'>('all')
const merchCart = ref(0)

const toggleLike = () => {
  liked.value = !liked.value
  likes.value += liked.value ? 1 : -1
}

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        studio: 'PIXEL PUNCH',
        nav: [
          { id: 'studio', label: '工坊首页' },
          { id: 'games', label: '游戏图鉴' },
          { id: 'devlog', label: '开发日志' },
          { id: 'shop', label: '周边商店' },
        ],
        title: '我们制造拒绝无聊的硬核街机世界',
        desc: '告别千篇一律的模板化数值游戏！用高帧率像素美术、合成器音浪与高难度关卡点燃肾上腺素。',
        playBtn: '浏览游戏图鉴',
        projects: [
          { name: '霓虹滑板狗', genre: '动作跑酷', badge: 'HOT', platform: 'PC', score: '98% 好评' },
          { name: '星际拉面馆', genre: '模拟经营', badge: 'NEW', platform: 'Switch', score: '96% 好评' },
          { name: '8-Bit 地牢', genre: '肉鸽卡牌', badge: '2026', platform: 'PC', score: '95% 好评' },
          { name: '赛博青蛙骑士', genre: '横版清关', badge: 'DEMO', platform: 'Switch', score: '即将发售' },
        ],
        marquee: '★ 2026 独立游戏节最佳视觉提名 ★ 100% 手绘像素动画 ★ 原声黑胶热卖中 ★',
        devlogs: [
          { date: 'DEC 12', tag: 'BOSS AI', title: '我们如何用状态机让像素Boss学会预判闪避', progress: 92 },
          { date: 'NOV 28', tag: 'SOUND', title: '16-Bit 合成器打击感调音实录', progress: 76 },
          { date: 'NOV 05', tag: 'ART', title: '120FPS 逐帧手绘冲刺残影工具链开源', progress: 100 },
        ],
        merch: [
          { name: 'PIXEL PUNCH 霓虹重磅T恤', price: '¥169', color: 'bg-[#FACC15]' },
          { name: '《霓虹滑板狗》原声双黑胶', price: '¥249', color: 'bg-[#F472B6]' },
          { name: '全息像素防水贴纸套装', price: '¥49', color: 'bg-[#A7F3D0]' },
        ],
      }
    : {
        studio: 'PIXEL PUNCH',
        nav: [
          { id: 'studio', label: 'Studio' },
          { id: 'games', label: 'Games' },
          { id: 'devlog', label: 'Devlog' },
          { id: 'shop', label: 'Shop' },
        ],
        title: 'WE CRAFT UNAPOLOGETIC ARCADE WORLDS',
        desc: 'Zero cookie-cutter grind. High-octane pixel art, synthwave soundtracks, and chaotic co-op combat.',
        playBtn: 'EXPLORE GAMES',
        projects: [
          { name: 'NEON SKATE DOG', genre: 'Action Runner', badge: 'HOT', platform: 'PC', score: '98% Positive' },
          { name: 'ASTRO RAMEN', genre: 'Cozy Sim', badge: 'NEW', platform: 'Switch', score: '96% Positive' },
          { name: '8-BIT DUNGEON', genre: 'Roguelike', badge: '2026', platform: 'PC', score: '95% Positive' },
          { name: 'CYBER FROG KNIGHT', genre: 'Brawler', badge: 'DEMO', platform: 'Switch', score: 'Coming Soon' },
        ],
        marquee: '★ INDIE FEST VISUAL NOMINEE 2026 ★ 100% HAND-DRAWN PIXELS ★ VINYL OST OUT NOW ★',
        devlogs: [
          { date: 'DEC 12', tag: 'BOSS AI', title: 'Teaching Pixel Bosses to Feint & Parry with Finite State Machines', progress: 92 },
          { date: 'NOV 28', tag: 'SOUND', title: 'Tuning 16-Bit FM Synth Impact SFX', progress: 76 },
          { date: 'NOV 05', tag: 'ART', title: 'Open-Sourcing Our 120FPS Frame-by-Frame Afterimage Pipeline', progress: 100 },
        ],
        merch: [
          { name: 'PIXEL PUNCH Heavyweight Tee', price: '$29', color: 'bg-[#FACC15]' },
          { name: 'Neon Skate Dog Double Vinyl OST', price: '$42', color: 'bg-[#F472B6]' },
          { name: 'Holo Pixel Sticker Pack', price: '$9', color: 'bg-[#A7F3D0]' },
        ],
      },
)

const filteredGames = computed(() =>
  platformFilter.value === 'all'
    ? copy.value.projects
    : copy.value.projects.filter((g) => g.platform === platformFilter.value),
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#18181B] text-white' : 'bg-[#FFFDF5] text-black',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-5">
      <!-- 顶部硬边框导航 -->
      <div
        class="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border-[3px] px-4 py-2.5"
        :class="dark ? 'border-white bg-[#27272A] shadow-[4px_4px_0px_0px_#D9F99D]' : 'border-black bg-[#D9F99D] shadow-[4px_4px_0px_0px_#000]'"
      >
        <button type="button" @click="goPage('studio')" class="text-sm @3xl:text-base font-black tracking-tight cursor-pointer" :class="dark ? 'text-white' : 'text-black'">
          {{ copy.studio }}
        </button>

        <nav class="flex flex-wrap gap-1">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded-md border-2 px-2.5 py-1 text-[11px] font-black uppercase cursor-pointer"
            :class="page === item.id ? 'border-black bg-[#F472B6] text-black' : dark ? 'border-white/40 text-white' : 'border-black/30 text-black'"
          >
            {{ item.label }}
          </button>
        </nav>

        <button
          type="button"
          @click="toggleLike"
          class="rounded-md border-2 border-black bg-[#FACC15] px-2.5 py-1 text-xs font-black text-black shadow-[2px_2px_0px_0px_#000] cursor-pointer"
        >
          {{ liked ? '★' : '☆' }} {{ likes }}
        </button>
      </div>

      <!-- 页面 1：工坊首页 -->
      <div v-if="page === 'studio'" class="space-y-5">
        <div class="grid grid-cols-1 gap-5 @3xl:grid-cols-12">
          <div
            class="@3xl:col-span-7 rounded-2xl border-[3px] p-5 @3xl:p-7 flex flex-col justify-between gap-5"
            :class="dark ? 'border-white bg-[#27272A] shadow-[6px_6px_0px_0px_#F472B6]' : 'border-black bg-white shadow-[6px_6px_0px_0px_#000]'"
          >
            <div class="space-y-3">
              <span class="inline-block -rotate-2 rounded-lg border-2 border-black bg-[#38BDF8] px-3 py-1 text-[11px] font-black text-black">
                ARCADE READY 120FPS
              </span>
              <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl font-black leading-tight uppercase">{{ copy.title }}</h1>
              <p class="text-xs @3xl:text-sm font-medium opacity-85">{{ copy.desc }}</p>
            </div>
            <div class="flex flex-wrap gap-2.5">
              <button type="button" @click="goPage('games')" class="rounded-xl border-[3px] border-black bg-[#F472B6] px-5 py-2.5 text-xs @3xl:text-sm font-black uppercase text-black shadow-[4px_4px_0px_0px_#000] cursor-pointer">
                ▶ {{ copy.playBtn }}
              </button>
              <button type="button" @click="goPage('shop')" class="rounded-xl border-[3px] border-black bg-[#FACC15] px-4 py-2.5 text-xs @3xl:text-sm font-black uppercase text-black shadow-[4px_4px_0px_0px_#000] cursor-pointer">
                SHOP ({{ merchCart }})
              </button>
            </div>
          </div>

          <div class="@3xl:col-span-5 grid grid-cols-1 gap-3">
            <div
              v-for="(proj, idx) in copy.projects.slice(0, 3)"
              :key="proj.name"
              @click="goPage('games')"
              class="rounded-xl border-[3px] p-4 flex items-center justify-between gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
              :class="[dark ? 'border-white shadow-[4px_4px_0px_0px_#fff]' : 'border-black shadow-[4px_4px_0px_0px_#000]', idx === 0 ? 'bg-[#FACC15] text-black' : idx === 1 ? 'bg-[#A7F3D0] text-black' : 'bg-[#C4B5FD] text-black']"
            >
              <div class="min-w-0">
                <div class="text-sm @3xl:text-base font-black truncate">{{ proj.name }}</div>
                <div class="text-xs font-bold opacity-80">{{ proj.genre }} · {{ proj.score }}</div>
              </div>
              <span class="shrink-0 rounded-md border-2 border-black bg-white px-2 py-0.5 text-[11px] font-black">{{ proj.badge }}</span>
            </div>
          </div>
        </div>

        <div class="rounded-xl border-[3px] border-black bg-[#38BDF8] px-4 py-2 text-center text-xs font-black text-black">
          {{ copy.marquee }}
        </div>
      </div>

      <!-- 页面 2：游戏图鉴 -->
      <div v-else-if="page === 'games'" class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-xl font-black uppercase">{{ copy.nav[1].label }}</h2>
          <div class="flex gap-1.5">
            <button v-for="pf in (['all', 'PC', 'Switch'] as const)" :key="pf" type="button" @click="platformFilter = pf" class="rounded-md border-2 border-black px-3 py-1 text-xs font-black uppercase cursor-pointer" :class="platformFilter === pf ? 'bg-[#F472B6] text-black' : 'bg-white text-black'">
              {{ pf }}
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
          <div v-for="g in filteredGames" :key="g.name" class="rounded-2xl border-[3px] p-5 space-y-3" :class="dark ? 'border-white bg-[#27272A] shadow-[5px_5px_0px_0px_#D9F99D]' : 'border-black bg-white shadow-[5px_5px_0px_0px_#000]'">
            <div class="flex justify-between items-center">
              <span class="rounded border-2 border-black bg-[#D9F99D] px-2 py-0.5 text-[10px] font-black text-black">{{ g.platform }}</span>
              <span class="text-xs font-black">{{ g.score }}</span>
            </div>
            <div class="text-lg font-black">{{ g.name }}</div>
            <div class="text-xs opacity-75 font-bold">{{ g.genre }}</div>
          </div>
        </div>
      </div>

      <!-- 页面 3：开发日志 -->
      <div v-else-if="page === 'devlog'" class="space-y-4">
        <h2 class="text-xl font-black uppercase">{{ copy.nav[2].label }}</h2>
        <div class="space-y-3">
          <div v-for="log in copy.devlogs" :key="log.title" class="rounded-2xl border-[3px] p-4 space-y-2.5" :class="dark ? 'border-white bg-[#27272A]' : 'border-black bg-white shadow-[4px_4px_0px_0px_#000]'">
            <div class="flex items-center gap-2 text-xs font-black">
              <span class="rounded border-2 border-black bg-[#FACC15] px-2 py-0.5 text-black">{{ log.date }}</span>
              <span class="rounded border-2 border-black bg-[#38BDF8] px-2 py-0.5 text-black">{{ log.tag }}</span>
            </div>
            <div class="text-base font-black">{{ log.title }}</div>
            <div class="h-3 w-full rounded-full border-2 border-black bg-white overflow-hidden">
              <div class="h-full bg-[#F472B6]" :style="{ width: `${log.progress}%` }" />
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 4：周边商店 -->
      <div v-else class="space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-black uppercase">{{ copy.nav[3].label }}</h2>
          <span class="rounded-lg border-2 border-black bg-[#FACC15] px-3 py-1 text-xs font-black text-black">CART: {{ merchCart }}</span>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="item in copy.merch" :key="item.name" class="rounded-2xl border-[3px] border-black p-4 text-black flex flex-col justify-between gap-4 shadow-[5px_5px_0px_0px_#000]" :class="item.color">
            <div>
              <div class="text-base font-black">{{ item.name }}</div>
              <div class="mt-2 text-xl font-black">{{ item.price }}</div>
            </div>
            <button type="button" @click="merchCart++" class="w-full rounded-xl border-2 border-black bg-white py-2 text-xs font-black uppercase cursor-pointer hover:bg-black hover:text-white transition-colors">
              + ADD TO BAG
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
