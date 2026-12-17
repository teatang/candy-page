<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 07：有机自然治愈系身心灵官网 (Organic Botanical Wellness)
 * 包含 4 个完整可浏览网页：空间首页 (sanctuary)、疗愈课程 (rituals)、芳疗选品 (apothecary)、呼吸引导 (journal)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'sanctuary')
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

const selectedSlot = ref('10:30')
const booked = ref(false)
const ritualBag = ref(0)
const breathPhase = ref<'inhale' | 'hold' | 'exhale'>('inhale')

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: '森栖 · BOTANICA',
        nav: [
          { id: 'sanctuary', label: '空间首页' },
          { id: 'rituals', label: '疗愈课程' },
          { id: 'apothecary', label: '芳疗选品' },
          { id: 'journal', label: '呼吸引导' },
        ],
        tag: '城市植物疗愈空间',
        title: '在自然呼吸的节奏里，找回内心的松弛感',
        desc: '结合芳香植物精油、声钵冥想与正念呼吸课程，为高压都市人群打造温和可持续的身心修复体验。',
        slotsTitle: '今日可预约疗愈时段',
        bookBtn: booked.value ? '已为您保留席位 ✓' : '立即预约体验',
        rituals: ['晨间森林冥想', '有机草本芳疗', '睡眠节律调理'],
        ritualCards: [
          { name: '喜马拉雅颂钵声浴', time: '60 分钟', level: '深度放松', price: '¥260' },
          { name: '雪松佛手柑芳香呼吸', time: '45 分钟', level: '舒缓焦虑', price: '¥220' },
          { name: '有机白茶正念茶席', time: '75 分钟', level: '温和静心', price: '¥290' },
          { name: '夜间助眠修复瑜伽', time: '60 分钟', level: '睡眠改善', price: '¥240' },
        ],
        products: [
          { name: '高山雪松滚珠精油', note: '雪松 · 乳香 · 苦橙叶', price: '¥188' },
          { name: '有机洋甘菊晚安茶', note: '洋甘菊 · 薰衣草 · 柠檬马鞭草', price: '¥128' },
          { name: '手作陶土香薰扩香石', note: '天然赤陶 · 含 5ml 精油', price: '¥218' },
        ],
        breathTitle: '4-7-8 正念呼吸节律练习',
        breathLabels: { inhale: '吸气 · 4 秒（鼻腔轻柔吸入）', hold: '屏息 · 7 秒（感受胸腔舒展）', exhale: '呼气 · 8 秒（缓缓吐出压力）' },
      }
    : {
        brand: 'BOTANICA',
        nav: [
          { id: 'sanctuary', label: 'Sanctuary' },
          { id: 'rituals', label: 'Rituals' },
          { id: 'apothecary', label: 'Apothecary' },
          { id: 'journal', label: 'Breathwork' },
        ],
        tag: 'WELLNESS SANCTUARY',
        title: 'Restore Calm Through Gentle Botanical Rituals',
        desc: 'Combining organic aromatherapy, sound-bath meditation, and mindful breathwork for deep everyday restoration.',
        slotsTitle: 'Available Sessions Today',
        bookBtn: booked.value ? 'Session Reserved ✓' : 'Book Your Ritual',
        rituals: ['Forest Breathwork', 'Herbal Aromatherapy', 'Deep Sleep Soundbath'],
        ritualCards: [
          { name: 'Himalayan Sound-Bath', time: '60 min', level: 'Deep Calm', price: '$42' },
          { name: 'Cedar & Bergamot Breath', time: '45 min', level: 'Stress Relief', price: '$36' },
          { name: 'Mindful White Tea Ceremony', time: '75 min', level: 'Grounding', price: '$48' },
          { name: 'Restorative Sleep Yin', time: '60 min', level: 'Sleep Aid', price: '$38' },
        ],
        products: [
          { name: 'Alpine Cedar Roll-On Oil', note: 'Cedar · Frankincense · Petitgrain', price: '$28' },
          { name: 'Organic Chamomile Night Tea', note: 'Chamomile · Lavender · Verbena', price: '$19' },
          { name: 'Terracotta Aroma Diffuser', note: 'Raw Clay · Includes 5ml Oil', price: '$34' },
        ],
        breathTitle: '4-7-8 Mindful Breathing Guide',
        breathLabels: { inhale: 'Inhale · 4s (Softly through nose)', hold: 'Hold · 7s (Feel gentle expansion)', exhale: 'Exhale · 8s (Release tension slowly)' },
      },
)
</script>

<template>
  <div
    :class="[
      '@container relative min-h-[580px] w-full overflow-hidden p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#17201B] text-[#E9EFEA]' : 'bg-[#F3F5EE] text-[#233128]',
    ]"
  >
    <div class="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full blur-3xl opacity-40" :class="dark ? 'bg-[#4E755B]' : 'bg-[#A3C4A8]'" />

    <div class="relative z-10 mx-auto max-w-5xl space-y-6">
      <!-- 顶部胶囊导航栏 -->
      <header class="flex flex-wrap items-center justify-between gap-2.5">
        <button type="button" @click="goPage('sanctuary')" class="text-xs @3xl:text-sm font-semibold tracking-widest cursor-pointer">
          🌿 {{ copy.brand }}
        </button>
        <nav class="flex flex-wrap gap-1">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer"
            :class="page === item.id ? 'bg-[#5A7D64] text-white' : 'opacity-75 hover:opacity-100'"
          >
            {{ item.label }}
          </button>
        </nav>
        <span class="hidden @2xl:inline-block rounded-full px-3 py-1 text-[11px] font-medium" :class="dark ? 'bg-[#28382E] text-[#A8CBB0]' : 'bg-[#DCE7D7] text-[#35523D]'">
          {{ copy.tag }} ({{ ritualBag }})
        </span>
      </header>

      <!-- 页面 1：空间首页 -->
      <div v-if="page === 'sanctuary'" class="grid grid-cols-1 gap-6 @3xl:gap-8 @3xl:grid-cols-12 @3xl:items-center">
        <div class="@3xl:col-span-7 space-y-4">
          <h1 class="text-2xl @xl:text-3xl @3xl:text-4xl @5xl:text-5xl font-serif font-medium leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @xl:text-sm @3xl:text-base leading-relaxed opacity-80">{{ copy.desc }}</p>
          <div class="flex flex-wrap gap-2">
            <button v-for="ritual in copy.rituals" :key="ritual" type="button" @click="goPage('rituals')" class="rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer" :class="dark ? 'border-[#3C5244] bg-[#1F2C24]' : 'border-[#C5D4BF] bg-white/70'">
              {{ ritual }} →
            </button>
          </div>
        </div>

        <div class="@3xl:col-span-5 rounded-[2rem] p-5 @3xl:p-6 space-y-4 border" :class="dark ? 'border-[#33463A] bg-[#1F2B23]/90' : 'border-[#DCE5D5] bg-white/85 shadow-xl'">
          <div class="text-sm font-semibold">{{ copy.slotsTitle }}</div>
          <div class="grid grid-cols-3 gap-2">
            <button v-for="slot in ['09:00', '10:30', '14:00', '16:30', '19:00', '20:30']" :key="slot" type="button" @click="selectedSlot = slot; booked = false" class="rounded-full py-2 text-xs font-medium transition-all cursor-pointer" :class="selectedSlot === slot ? 'bg-[#5A7D64] text-white shadow-sm' : dark ? 'bg-[#29382E] text-[#C5D6C9]' : 'bg-[#EEF2E6] text-[#354B3B]'">
              {{ slot }}
            </button>
          </div>
          <button type="button" @click="booked = true" class="w-full rounded-full py-3 text-xs @3xl:text-sm font-semibold transition-all cursor-pointer" :class="booked ? 'bg-[#C87D55] text-white' : 'bg-[#4E6E58] text-white hover:bg-[#415D4A]'">
            {{ copy.bookBtn }} ({{ selectedSlot }})
          </button>
        </div>
      </div>

      <!-- 页面 2：疗愈课程 -->
      <div v-else-if="page === 'rituals'" class="space-y-4">
        <h2 class="font-serif text-2xl">{{ copy.nav[1].label }}</h2>
        <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
          <div v-for="r in copy.ritualCards" :key="r.name" class="rounded-[1.5rem] border p-5 flex items-center justify-between gap-4" :class="dark ? 'border-[#33463A] bg-[#1F2B23]/80' : 'border-[#DCE5D5] bg-white/80'">
            <div class="space-y-1">
              <div class="font-serif text-lg">{{ r.name }}</div>
              <div class="text-xs opacity-70">{{ r.time }} · {{ r.level }}</div>
            </div>
            <div class="text-right space-y-2">
              <div class="text-sm font-bold text-[#5A7D64]">{{ r.price }}</div>
              <button type="button" @click="goPage('sanctuary')" class="rounded-full bg-[#4E6E58] px-3 py-1 text-[11px] text-white cursor-pointer">
                Book
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 3：芳疗选品 -->
      <div v-else-if="page === 'apothecary'" class="space-y-4">
        <div class="flex justify-between items-center">
          <h2 class="font-serif text-2xl">{{ copy.nav[2].label }}</h2>
          <span class="rounded-full bg-[#5A7D64] px-3 py-1 text-xs text-white">Bag: {{ ritualBag }}</span>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="prod in copy.products" :key="prod.name" class="rounded-[1.5rem] border p-5 flex flex-col justify-between gap-4" :class="dark ? 'border-[#33463A] bg-[#1F2B23]/80' : 'border-[#DCE5D5] bg-white/80'">
            <div>
              <div class="font-serif text-lg">{{ prod.name }}</div>
              <div class="mt-1 text-xs opacity-70">{{ prod.note }}</div>
            </div>
            <div class="flex items-center justify-between">
              <span class="font-bold">{{ prod.price }}</span>
              <button type="button" @click="ritualBag++" class="rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer hover:bg-[#5A7D64] hover:text-white" :class="dark ? 'border-[#4E755B]' : 'border-[#C5D4BF]'">
                + Add
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 4：正念呼吸引导 -->
      <div v-else class="rounded-[2rem] border p-6 @3xl:p-10 text-center space-y-6" :class="dark ? 'border-[#33463A] bg-[#1F2B23]/85' : 'border-[#DCE5D5] bg-white/85'">
        <h2 class="font-serif text-2xl">{{ copy.breathTitle }}</h2>
        <div class="mx-auto flex h-36 w-36 items-center justify-center rounded-full border-4 border-[#5A7D64]/40 transition-transform duration-500" :class="breathPhase === 'inhale' ? 'scale-110 bg-[#5A7D64]/20' : breathPhase === 'hold' ? 'scale-105 bg-[#C87D55]/20' : 'scale-90 bg-[#5A7D64]/10'">
          <span class="font-serif text-base font-semibold uppercase">{{ breathPhase }}</span>
        </div>
        <p class="text-sm font-medium">{{ copy.breathLabels[breathPhase] }}</p>
        <div class="flex justify-center gap-2">
          <button v-for="ph in (['inhale', 'hold', 'exhale'] as const)" :key="ph" type="button" @click="breathPhase = ph" class="rounded-full px-4 py-1.5 text-xs font-semibold uppercase cursor-pointer" :class="breathPhase === ph ? 'bg-[#5A7D64] text-white' : dark ? 'bg-[#29382E]' : 'bg-[#EEF2E6]'">
            {{ ph }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
