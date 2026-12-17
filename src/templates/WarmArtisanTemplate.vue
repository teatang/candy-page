<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 09：温暖手作烘焙坊电商 (Warm Craft Bakery)
 * 包含 4 个完整可浏览网页：每日现烤 (home)、完整菜单 (menu)、发酵工艺 (story)、门店预订 (visit)
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
  activePage?: string
}>()

const emit = defineEmits<{
  (e: 'update:activePage', page: string): void
}>()

const page = ref(props.activePage || 'home')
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

const activeMenu = ref<'bread' | 'coffee'>('bread')
const orderCount = ref(2)
const pickupReserved = ref(false)
const selectedBranch = ref('Anfu Rd.')

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        shop: '麦香与黄油 · LE PAIN',
        nav: [
          { id: 'home', label: '每日现烤' },
          { id: 'menu', label: '完整菜单' },
          { id: 'story', label: '发酵工艺' },
          { id: 'visit', label: '门店预订' },
        ],
        title: '用 36 小时低温发酵，换一口外脆内柔的麦香',
        subtitle: '严选法国 T65 石磨面粉与天然鲁邦酵种，每一只可颂与酸面包都带着手作温度。',
        tabs: { bread: '手工面包', coffee: '手冲咖啡' },
        cart: '点单篮',
        add: '+ 加入',
        schedule: [
          { time: '07:00', name: '海盐黄油可颂出炉' },
          { time: '10:30', name: '全麦鲁邦酸面包切片' },
          { time: '14:00', name: '季节限定法式果挞' },
        ],
        items: {
          bread: [
            { name: '海盐焦糖可颂', desc: '发酵黄油 × 27 层酥皮', price: '¥24' },
            { name: '核桃无花果酸面包', desc: '天然鲁邦酵种慢发酵', price: '¥36' },
            { name: '开心果树莓丹麦卷', desc: '西西里开心果酱夹心', price: '¥28' },
          ],
          coffee: [
            { name: '埃塞俄比亚耶加雪菲', desc: '茉莉花香与柑橘尾韵', price: '¥32' },
            { name: '燕麦桂花拿铁', desc: '现磨双份浓缩 × 金桂蜜', price: '¥34' },
            { name: '海盐黑糖Dirty', desc: '冰博克奶底碰撞热浓缩', price: '¥30' },
          ],
        },
        craftSteps: [
          { step: '01. 天然鲁邦种培养', desc: '连续 7 天喂养黑麦酵母，带来自然柔和果酸风味。' },
          { step: '02. 36 小时低温冷发酵', desc: '在 4°C 发酵箱缓慢分解麸质，外皮酥脆更易消化。' },
          { step: '03. 石板窑炉直火烘焙', desc: '240°C 蒸汽石板烤出蜂窝状气孔与焦糖麦香外壳。' },
        ],
        visitTitle: '提前预订整盒现烤自提',
        visitBtn: pickupReserved.value ? '已锁定自提礼盒 ✓' : '确认门店自提预订',
      }
    : {
        shop: 'FLOUR & BUTTER',
        nav: [
          { id: 'home', label: 'Daily Bake' },
          { id: 'menu', label: 'Full Menu' },
          { id: 'story', label: 'Craft Story' },
          { id: 'visit', label: 'Pre-Order' },
        ],
        title: '36-Hour Cold Fermented Sourdough & Flaky Viennoiserie',
        subtitle: 'Stone-milled T65 flour, wild levain starter, and cultured Normandy butter crafted every morning.',
        tabs: { bread: 'Artisan Breads', coffee: 'Pour-Over Coffee' },
        cart: 'Order Bag',
        add: '+ Add',
        schedule: [
          { time: '07:00', name: 'Salted Butter Croissants' },
          { time: '10:30', name: 'Country Levain Loaves' },
          { time: '14:00', name: 'Seasonal Fruit Tartlets' },
        ],
        items: {
          bread: [
            { name: 'Sea Salt Caramel Croissant', desc: '27-layer laminated butter', price: '$5.50' },
            { name: 'Fig & Walnut Sourdough', desc: 'Natural wild levain loaf', price: '$8.00' },
            { name: 'Pistachio Berry Danish', desc: 'Sicilian pistachio cream', price: '$6.20' },
          ],
          coffee: [
            { name: 'Yirgacheffe Pour-Over', desc: 'Jasmine & citrus notes', price: '$6.00' },
            { name: 'Oat Osmanthus Latte', desc: 'Double espresso & honey', price: '$6.50' },
            { name: 'Brown Sugar Dirty', desc: 'Chilled velvet milk base', price: '$5.80' },
          ],
        },
        craftSteps: [
          { step: '01. Wild Levain Starter', desc: 'Fed daily for 7 years using stone-milled organic rye.' },
          { step: '02. 36h Cold Retardation', desc: 'Fermented at 4°C for complex aroma and digestible crumb.' },
          { step: '03. Hearth Stone Deck Oven', desc: 'Steam-injected 240°C bake for blistered golden crust.' },
        ],
        visitTitle: 'Reserve a Morning Pastry Box',
        visitBtn: pickupReserved.value ? 'Pickup Box Reserved ✓' : 'Confirm Bakery Pickup',
      },
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#1D1612] text-[#F7ECE1]' : 'bg-[#FDF6EC] text-[#3B2618]',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-6">
      <!-- 顶部导航 -->
      <header class="flex flex-wrap items-center justify-between gap-2.5 border-b pb-3.5" :class="dark ? 'border-[#3E2F26]' : 'border-[#EBD9C1]'">
        <button type="button" @click="goPage('home')" class="font-serif text-base @3xl:text-lg font-bold tracking-wide cursor-pointer">
          🥐 {{ copy.shop }}
        </button>
        <nav class="flex flex-wrap gap-1">
          <button
            v-for="item in copy.nav"
            :key="item.id"
            type="button"
            @click="goPage(item.id)"
            class="rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer"
            :class="page === item.id ? 'bg-[#B45309] text-white' : 'opacity-75 hover:opacity-100'"
          >
            {{ item.label }}
          </button>
        </nav>
        <span class="rounded-full px-3 py-1 text-xs font-bold" :class="dark ? 'bg-[#D97706] text-white' : 'bg-[#78350F] text-[#FDF6EC]'">
          {{ copy.cart }} ({{ orderCount }})
        </span>
      </header>

      <!-- 页面 1：每日现烤 -->
      <div v-if="page === 'home'" class="space-y-6">
        <div class="space-y-2.5 max-w-2xl">
          <h1 class="font-serif text-2xl @xl:text-3xl @3xl:text-4xl font-bold leading-snug">{{ copy.title }}</h1>
          <p class="text-xs @xl:text-sm @3xl:text-base opacity-80">{{ copy.subtitle }}</p>
        </div>

        <div class="space-y-4">
          <div class="flex flex-wrap gap-2">
            <button v-for="tab in (['bread', 'coffee'] as const)" :key="tab" type="button" @click="activeMenu = tab" class="rounded-full px-4 py-2 text-xs font-bold cursor-pointer" :class="activeMenu === tab ? 'bg-[#B45309] text-white' : dark ? 'bg-[#2C211B] text-[#E6CEB5]' : 'bg-[#F3E5D0] text-[#5C3A21]'">
              {{ copy.tabs[tab] }}
            </button>
          </div>
          <div class="grid grid-cols-1 gap-4 @2xl:grid-cols-2 @4xl:grid-cols-3">
            <div v-for="item in copy.items[activeMenu]" :key="item.name" class="rounded-2xl border p-4 flex flex-col justify-between gap-4" :class="dark ? 'border-[#3E2F26] bg-[#261D18]' : 'border-[#EBD9C1] bg-white/90 shadow-sm'">
              <div>
                <div class="font-serif text-base font-bold">{{ item.name }}</div>
                <div class="mt-1 text-xs opacity-70">{{ item.desc }}</div>
              </div>
              <div class="flex items-center justify-between pt-2">
                <span class="text-base font-bold text-[#B45309]">{{ item.price }}</span>
                <button type="button" @click="orderCount++" class="rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer" :class="dark ? 'bg-[#D97706]/20 text-[#FBBF24] hover:bg-[#D97706] hover:text-white' : 'bg-[#FEF3C7] text-[#92400E] hover:bg-[#B45309] hover:text-white'">
                  {{ copy.add }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 每日出炉时间表 -->
        <div class="rounded-2xl border border-dashed p-4 grid grid-cols-1 @2xl:grid-cols-3 gap-3" :class="dark ? 'border-[#D99B66]/40 bg-[#261D18]/70' : 'border-[#B45309]/30 bg-white/60'">
          <div v-for="sc in copy.schedule" :key="sc.time" class="flex items-center gap-2.5 text-xs">
            <span class="rounded-full bg-[#B45309] px-2.5 py-0.5 font-mono font-bold text-white">{{ sc.time }}</span>
            <span class="font-medium">{{ sc.name }}</span>
          </div>
        </div>
      </div>

      <!-- 页面 2：完整菜单 -->
      <div v-else-if="page === 'menu'" class="space-y-4">
        <h2 class="font-serif text-2xl font-bold">{{ copy.nav[1].label }}</h2>
        <div class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
          <div v-for="item in [...copy.items.bread, ...copy.items.coffee]" :key="item.name" class="rounded-2xl border p-4 flex items-center justify-between gap-3" :class="dark ? 'border-[#3E2F26] bg-[#261D18]' : 'border-[#EBD9C1] bg-white/90'">
            <div>
              <div class="font-serif text-base font-bold">{{ item.name }}</div>
              <div class="text-xs opacity-70">{{ item.desc }}</div>
            </div>
            <div class="flex items-center gap-3">
              <span class="font-bold text-[#B45309]">{{ item.price }}</span>
              <button type="button" @click="orderCount++" class="rounded-full bg-[#B45309] px-3 py-1 text-xs font-bold text-white cursor-pointer">{{ copy.add }}</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 页面 3：发酵工艺 -->
      <div v-else-if="page === 'story'" class="space-y-5">
        <h2 class="font-serif text-2xl font-bold">{{ copy.nav[2].label }}</h2>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
          <div v-for="st in copy.craftSteps" :key="st.step" class="rounded-2xl border p-5 space-y-2" :class="dark ? 'border-[#3E2F26] bg-[#261D18]' : 'border-[#EBD9C1] bg-white/90'">
            <div class="font-serif text-base font-bold text-[#B45309]">{{ st.step }}</div>
            <p class="text-xs leading-relaxed opacity-80">{{ st.desc }}</p>
          </div>
        </div>
      </div>

      <!-- 页面 4：门店预订 -->
      <div v-else class="max-w-xl mx-auto rounded-2xl border p-6 space-y-4" :class="dark ? 'border-[#3E2F26] bg-[#261D18]' : 'border-[#EBD9C1] bg-white/90'">
        <h2 class="font-serif text-xl font-bold">{{ copy.visitTitle }}</h2>
        <div class="flex flex-wrap gap-2">
          <button v-for="br in ['Anfu Rd.', 'JingAn', 'Xintiandi']" :key="br" type="button" @click="selectedBranch = br; pickupReserved = false" class="rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer" :class="selectedBranch === br ? 'bg-[#B45309] text-white' : dark ? 'bg-[#1D1612]' : 'bg-[#F3E5D0]'">
            {{ br }}
          </button>
        </div>
        <button type="button" @click="pickupReserved = true" class="w-full rounded-full py-3 text-xs font-bold cursor-pointer" :class="pickupReserved ? 'bg-emerald-600 text-white' : 'bg-[#78350F] text-white'">
          {{ copy.visitBtn }} ({{ selectedBranch }})
        </button>
      </div>
    </div>
  </div>
</template>
