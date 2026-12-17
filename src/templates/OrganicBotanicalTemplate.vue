<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 07：有机自然治愈系身心灵官网 (Organic Botanical Wellness)
 * 风格流派：鼠尾草绿与陶土暖色、柔和胶囊圆角、自然呼吸感留白
 * 响应式适配：基于 @container 容器查询，手机端紧凑时间胶囊网格，平板与PC端左右疗愈介绍+预约卡片
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const selectedSlot = ref('10:30')
const booked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: '森栖 · BOTANICA',
        tag: '城市植物疗愈空间',
        title: '在自然呼吸的节奏里，找回内心的松弛感',
        desc: '结合芳香植物精油、声钵冥想与正念呼吸课程，为高压都市人群打造温和可持续的身心修复体验。',
        slotsTitle: '今日可预约疗愈时段',
        bookBtn: booked.value ? '已为您保留席位 ✓' : '立即预约体验',
        rituals: ['晨间森林冥想', '有机草本芳疗', '睡眠节律调理'],
      }
    : {
        brand: 'BOTANICA STUDIO',
        tag: 'WELLNESS SANCTUARY',
        title: 'Restore Calm Through Gentle Botanical Rituals',
        desc: 'Combining organic aromatherapy, sound-bath meditation, and mindful breathwork for deep everyday restoration.',
        slotsTitle: 'Available Sessions Today',
        bookBtn: booked.value ? 'Session Reserved ✓' : 'Book Your Ritual',
        rituals: ['Forest Breathwork', 'Herbal Aromatherapy', 'Deep Sleep Soundbath'],
      },
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[540px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#17201B] text-[#E9EFEA]' : 'bg-[#F3F5EE] text-[#233128]',
    ]"
  >
    <!-- 有机弧形背景装饰 -->
    <div
      class="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full blur-3xl opacity-40"
      :class="dark ? 'bg-[#4E755B]' : 'bg-[#A3C4A8]'"
    />

    <div class="relative z-10 mx-auto max-w-5xl space-y-6 @3xl:space-y-8">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs @3xl:text-sm font-semibold tracking-widest">{{ copy.brand }}</span>
        <span
          class="rounded-full px-3 @3xl:px-4 py-1 text-[11px] @3xl:text-xs font-medium"
          :class="dark ? 'bg-[#28382E] text-[#A8CBB0]' : 'bg-[#DCE7D7] text-[#35523D]'"
        >
          🌿 {{ copy.tag }}
        </span>
      </div>

      <div class="grid grid-cols-1 gap-6 @3xl:gap-8 @3xl:grid-cols-12 @3xl:items-center">
        <div class="@3xl:col-span-7 space-y-4 @3xl:space-y-5">
          <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl @5xl:text-5xl font-serif font-medium leading-tight">
            {{ copy.title }}
          </h1>
          <p class="text-xs @xl:text-sm @3xl:text-base leading-relaxed opacity-80">
            {{ copy.desc }}
          </p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="ritual in copy.rituals"
              :key="ritual"
              class="rounded-full border px-3.5 py-1.5 text-[11px] @3xl:text-xs font-medium"
              :class="dark ? 'border-[#3C5244] bg-[#1F2C24]' : 'border-[#C5D4BF] bg-white/70'"
            >
              {{ ritual }}
            </span>
          </div>
        </div>

        <!-- 有机圆角预约卡 -->
        <div
          class="@3xl:col-span-5 rounded-[1.75rem] @3xl:rounded-[2rem] p-5 @3xl:p-6 space-y-4 @3xl:space-y-5 border"
          :class="
            dark
              ? 'border-[#33463A] bg-[#1F2B23]/90'
              : 'border-[#DCE5D5] bg-white/85 shadow-xl shadow-emerald-950/5'
          "
        >
          <div class="text-xs @3xl:text-sm font-semibold">{{ copy.slotsTitle }}</div>
          <div class="grid grid-cols-3 gap-2">
            <button
              v-for="slot in ['09:00', '10:30', '14:00', '16:30', '19:00', '20:30']"
              :key="slot"
              type="button"
              @click="selectedSlot = slot; booked = false"
              class="rounded-full py-2 text-xs font-medium transition-all cursor-pointer"
              :class="
                selectedSlot === slot
                  ? 'bg-[#5A7D64] text-white shadow-sm'
                  : dark
                    ? 'bg-[#29382E] text-[#C5D6C9]'
                    : 'bg-[#EEF2E6] text-[#354B3B]'
              "
            >
              {{ slot }}
            </button>
          </div>
          <button
            type="button"
            @click="booked = true"
            class="w-full rounded-full py-3 text-xs @3xl:text-sm font-semibold transition-all cursor-pointer"
            :class="
              booked
                ? 'bg-[#C87D55] text-white'
                : 'bg-[#4E6E58] text-white hover:bg-[#415D4A]'
            "
          >
            {{ copy.bookBtn }} ({{ selectedSlot }})
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
