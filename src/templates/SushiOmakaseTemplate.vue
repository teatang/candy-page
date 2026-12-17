<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 45：江户前板前怀石预约 (SUSHI KISARAGI)
 * 风格流派：黑金漆器日式高定风、旬味菜单与板前席位预约
 * 包含 4 个可浏览网页：旬味菜单 (omakase)、产区渔获 (fish)、清酒配餐 (sake)、板前预约 (reserve)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'omakase')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const seating = ref<'18:00' | '20:30'>('18:00')
const reserved = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: '鮨 · 如月 KISARAGI',
        nav: [
          { id: 'omakase', label: '旬味菜单' },
          { id: 'fish', label: '丰洲渔获' },
          { id: 'sake', label: '清酒配餐' },
          { id: 'reserve', label: '板前预约' },
        ],
        title: '八席桧木板前，二十贯江户前赤醋握寿司',
        courses: ['青森大间本鲔鱼大腹 (Otoro)', '北海道利尻马粪海胆 (Uni)', '三重县炭烤野生星鳗'],
        fishNote: '每周三、六东京丰洲市场空运直达，辅以 14 天低温干式熟成。',
        sakes: ['十四代 本丸 秘传玉返', '而今 纯米大吟酿 山田锦'],
        btn: reserved.value ? `已预留 ${seating.value} 桧木板前席位 ✓` : '确认板前席位预约',
      }
    : {
        brand: 'SUSHI KISARAGI',
        nav: [
          { id: 'omakase', label: 'Omakase' },
          { id: 'fish', label: 'Toyosu Catch' },
          { id: 'sake', label: 'Sake Pairing' },
          { id: 'reserve', label: 'Reserve' },
        ],
        title: '8-Seat Hinoki Counter · 20-Course Edomae Omakase',
        courses: ['Oma Bluefin Otoro (14-Day Aged)', 'Rishiri Island Bafun Uni', 'Charcoal-Seared Wild Anago'],
        fishNote: 'Flown twice weekly from Toyosu Market and dry-aged in cedar chambers.',
        sakes: ['Juyondai Honmaru', 'Jikon Junmai Daiginjo Yamadanishiki'],
        btn: reserved.value ? `Reserved ${seating.value} Counter Seat ✓` : 'Confirm Counter Reservation',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#0C0B0A] text-[#EFE7DA]' : 'bg-[#F7F3EB] text-[#1E1A16]']">
    <div class="mx-auto max-w-5xl space-y-7">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 text-xs tracking-[0.18em]" :class="dark ? 'border-amber-700/40' : 'border-stone-300'">
        <button type="button" @click="goPage('omakase')" class="font-serif text-base font-bold text-amber-600 cursor-pointer">{{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-2">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-2.5 py-1 cursor-pointer" :class="page === item.id ? 'border-b-2 border-amber-600 font-bold' : 'opacity-65 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'omakase'" class="space-y-6">
        <h1 class="font-serif text-2xl @xl:text-4xl font-normal">{{ copy.title }}</h1>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
          <div v-for="(c, i) in copy.courses" :key="c" class="border p-5 space-y-2" :class="dark ? 'border-amber-900/40 bg-[#141210]' : 'border-stone-300 bg-white'">
            <div class="font-mono text-xs text-amber-600">COURSE 0{{ i + 1 }}</div>
            <div class="font-serif text-base">{{ c }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'fish'" class="border p-8 text-center font-serif text-lg" :class="dark ? 'border-amber-900/40 bg-[#141210]' : 'border-stone-300 bg-white'">
        🐟 {{ copy.fishNote }}
      </div>

      <div v-else-if="page === 'sake'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="s in copy.sakes" :key="s" class="border p-6 font-serif text-lg" :class="dark ? 'border-amber-900/40 bg-[#141210]' : 'border-stone-300 bg-white'">
          🍶 {{ s }}
        </div>
      </div>

      <div v-else class="border p-8 text-center space-y-4" :class="dark ? 'border-amber-900/40 bg-[#141210]' : 'border-stone-300 bg-white'">
        <div class="flex justify-center gap-3">
          <button v-for="t in (['18:00', '20:30'] as const)" :key="t" type="button" @click="seating = t; reserved = false" class="border px-4 py-1.5 text-xs font-mono cursor-pointer" :class="seating === t ? 'bg-amber-600 text-white border-amber-600' : 'border-current/30'">
            {{ t }}
          </button>
        </div>
        <button type="button" @click="reserved = true" class="px-6 py-2.5 text-xs font-bold uppercase tracking-widest cursor-pointer" :class="reserved ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'">
          {{ copy.btn }}
        </button>
      </div>
    </div>
  </div>
</template>
