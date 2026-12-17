<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 52：森林星空野奢露营地 (STARLIGHT CAMP)
 * 风格流派：篝火暖棕与星空深蓝风、帐篷选型与观星日程
 * 包含 4 个可浏览网页：营地帐篷 (tents)、篝火美食 (dining)、观星活动 (stargaze)、在线预订 (book)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'tents')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const tentCount = ref(1)
const booked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'STARLIGHT CAMP',
        nav: [
          { id: 'tents', label: '星空帐篷' },
          { id: 'dining', label: '篝火餐饮' },
          { id: 'stargaze', label: '观星夜游' },
          { id: 'book', label: '营地预订' },
        ],
        tents: [
          { name: '全景星空玻璃穹顶屋', cap: '2人 · 独立地暖浴缸', price: '¥1,680 / 晚' },
          { name: '松林双峰野奢帆布帐', cap: '4人 · 私人篝火露台', price: '¥1,280 / 晚' },
        ],
        dining: ['炭火战斧牛排与烤棉花糖', '清晨森林手冲咖啡篮'],
        stargaze: '21:00 深空天文望远镜导览 · 银河清晰可见',
        btn: booked.value ? `已预订 ${tentCount.value} 顶星空帐篷 ✓` : `预订 (${tentCount.value} 顶)`,
      }
    : {
        brand: 'STARLIGHT CAMP',
        nav: [
          { id: 'tents', label: 'Tents' },
          { id: 'dining', label: 'Campfire' },
          { id: 'stargaze', label: 'Stargazing' },
          { id: 'book', label: 'Reserve' },
        ],
        tents: [
          { name: 'Panoramic Stargazing Dome', cap: '2 Guests · Cedar Soaking Tub', price: '$240 / night' },
          { name: 'Pine Ridge Canvas Suite', cap: '4 Guests · Private Fire Deck', price: '$185 / night' },
        ],
        dining: ['Wood-Fired Cast Iron Dinner & S’mores', 'Sunrise Forest Pour-Over Basket'],
        stargaze: '21:00 Guided Dobsonian Telescope Sky Tour',
        btn: booked.value ? `Reserved ${tentCount.value} Tent(s) ✓` : `Book (${tentCount.value} Tent)`,
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#0C1222] text-amber-50' : 'bg-[#FBF6EE] text-[#282018]']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-amber-500/20' : 'border-stone-300'">
        <button type="button" @click="goPage('tents')" class="font-serif text-base font-bold text-amber-500 cursor-pointer">⛺ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-amber-500 text-slate-950 font-bold' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'tents'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="t in copy.tents" :key="t.name" class="rounded-2xl border p-6 space-y-2" :class="dark ? 'border-amber-500/25 bg-[#151D33]' : 'border-stone-300 bg-white'">
          <div class="font-serif text-xl font-bold">{{ t.name }}</div>
          <div class="text-xs opacity-70">{{ t.cap }}</div>
          <div class="text-base font-bold text-amber-500 pt-1">{{ t.price }}</div>
        </div>
      </div>

      <div v-else-if="page === 'dining'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="d in copy.dining" :key="d" class="rounded-2xl border p-6 font-serif text-base" :class="dark ? 'border-amber-500/25 bg-[#151D33]' : 'border-stone-300 bg-white'">
          🔥 {{ d }}
        </div>
      </div>

      <div v-else-if="page === 'stargaze'" class="rounded-2xl border p-8 text-center font-serif text-lg" :class="dark ? 'border-amber-500/25 bg-[#151D33]' : 'border-stone-300 bg-white'">
        ✨ {{ copy.stargaze }}
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-amber-500/25 bg-[#151D33]' : 'border-stone-300 bg-white'">
        <div class="flex justify-center items-center gap-3 text-sm font-bold">
          <button type="button" @click="tentCount = Math.max(1, tentCount - 1)" class="border rounded-full px-3 py-1 cursor-pointer">-</button>
          <span>{{ tentCount }}</span>
          <button type="button" @click="tentCount++" class="border rounded-full px-3 py-1 cursor-pointer">+</button>
        </div>
        <button type="button" @click="booked = true" class="rounded-full px-6 py-2.5 text-xs font-bold cursor-pointer" :class="booked ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950'">
          {{ copy.btn }}
        </button>
      </div>
    </div>
  </div>
</template>
