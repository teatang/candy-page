<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 04：新粗野主义波普游戏工作室 (Neo-Brutalism Studio)
 * 风格流派：粗黑实线描边、硬朗偏移实体阴影、酸性柠檬绿与荧光粉碰撞
 * 响应式适配：手机端紧凑硬阴影与单列项目卡，平板与PC端左右7:5分栏
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const likes = ref(2048)
const liked = ref(false)

const toggleLike = () => {
  liked.value = !liked.value
  likes.value += liked.value ? 1 : -1
}

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        studio: 'PIXEL PUNCH // 像素重拳',
        tag: '独立游戏工作室',
        title: '我们制造拒绝无聊的硬核街机世界',
        desc: '告别千篇一律的模板化数值游戏！用高帧率像素美术、合成器音浪与高难度关卡点燃肾上腺素。',
        playBtn: '试玩 Demo',
        projects: [
          { name: '霓虹滑板狗', genre: '动作跑酷', badge: 'HOT' },
          { name: '星际拉面馆', genre: '模拟经营', badge: 'NEW' },
          { name: '8-Bit 地牢', genre: '肉鸽卡牌', badge: '2026' },
        ],
      }
    : {
        studio: 'PIXEL PUNCH STUDIO',
        tag: 'INDIE GAME LAB',
        title: 'WE CRAFT UNAPOLOGETIC ARCADE WORLDS',
        desc: 'Zero cookie-cutter grind. High-octane pixel art, synthwave soundtracks, and chaotic co-op combat.',
        playBtn: 'PLAY DEMO',
        projects: [
          { name: 'NEON SKATE DOG', genre: 'Action Runner', badge: 'HOT' },
          { name: 'ASTRO RAMEN', genre: 'Cozy Sim', badge: 'NEW' },
          { name: '8-BIT DUNGEON', genre: 'Roguelike', badge: '2026' },
        ],
      },
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[540px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#18181B] text-white' : 'bg-[#FFFDF5] text-black',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-5 @3xl:space-y-6">
      <!-- 顶部硬边框导航 -->
      <div
        class="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border-[3px] px-4 @3xl:px-5 py-2.5 @3xl:py-3"
        :class="
          dark
            ? 'border-white bg-[#27272A] shadow-[4px_4px_0px_0px_#D9F99D]'
            : 'border-black bg-[#D9F99D] shadow-[4px_4px_0px_0px_#000]'
        "
      >
        <span class="text-sm @3xl:text-base font-black tracking-tight" :class="dark ? 'text-white' : 'text-black'">
          {{ copy.studio }}
        </span>
        <div class="flex items-center gap-2">
          <span class="hidden @xl:inline-block rounded-md border-2 border-black bg-[#F472B6] px-2.5 py-0.5 text-xs font-black text-black">
            {{ copy.tag }}
          </span>
          <button
            type="button"
            @click="toggleLike"
            class="rounded-md border-2 border-black bg-[#FACC15] px-3 py-1 text-xs font-black text-black shadow-[2px_2px_0px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
          >
            {{ liked ? '★' : '☆' }} {{ likes }}
          </button>
        </div>
      </div>

      <!-- 主视觉方块：手机单列 -> 平板与PC双栏 -->
      <div class="grid grid-cols-1 gap-5 @3xl:gap-6 @3xl:grid-cols-12">
        <div
          class="@3xl:col-span-7 rounded-2xl border-[3px] p-5 @3xl:p-8 flex flex-col justify-between gap-5"
          :class="
            dark
              ? 'border-white bg-[#27272A] shadow-[6px_6px_0px_0px_#F472B6]'
              : 'border-black bg-white shadow-[6px_6px_0px_0px_#000]'
          "
        >
          <div class="space-y-3 @3xl:space-y-4">
            <span class="inline-block -rotate-2 rounded-lg border-2 border-black bg-[#38BDF8] px-3 py-1 text-[11px] @3xl:text-xs font-black text-black">
              ARCADE READY 120FPS
            </span>
            <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl font-black leading-tight uppercase">
              {{ copy.title }}
            </h1>
            <p class="text-xs @xl:text-sm @3xl:text-base font-medium opacity-85">
              {{ copy.desc }}
            </p>
          </div>
          <div>
            <button
              type="button"
              class="w-full @xl:w-auto rounded-xl border-[3px] border-black bg-[#F472B6] px-6 py-2.5 @3xl:py-3 text-xs @3xl:text-sm font-black uppercase text-black shadow-[4px_4px_0px_0px_#000] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer"
            >
              ▶ {{ copy.playBtn }}
            </button>
          </div>
        </div>

        <!-- 作品卡片堆叠 -->
        <div class="@3xl:col-span-5 grid grid-cols-1 @xl:grid-cols-3 @3xl:grid-cols-1 gap-3.5 @3xl:gap-4">
          <div
            v-for="(proj, idx) in copy.projects"
            :key="proj.name"
            class="rounded-xl border-[3px] p-4 flex items-center justify-between gap-2 transition-transform hover:-translate-y-1"
            :class="[
              dark ? 'border-white shadow-[4px_4px_0px_0px_#fff]' : 'border-black shadow-[4px_4px_0px_0px_#000]',
              idx === 0 ? 'bg-[#FACC15] text-black' : idx === 1 ? 'bg-[#A7F3D0] text-black' : 'bg-[#C4B5FD] text-black',
            ]"
          >
            <div class="min-w-0">
              <div class="text-sm @3xl:text-base font-black truncate">{{ proj.name }}</div>
              <div class="text-xs font-bold opacity-80">{{ proj.genre }}</div>
            </div>
            <span class="shrink-0 rounded-md border-2 border-black bg-white px-2 py-0.5 text-[11px] font-black">
              {{ proj.badge }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
