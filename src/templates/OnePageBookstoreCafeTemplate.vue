<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #66：午夜独立书店与黑胶阅读室 (Midnight Folio Indie Bookstore)
 * 特点：森绿黄铜书卷风，单一页面纵向呈现当月选书、深夜读书沙龙日程、黑胶试听吧与到店坐标
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: false, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const reservedReading = ref(false)
const shelfFilter = ref<'all' | 'arch' | 'fiction'>('all')

const books = computed(() => [
  { title: isZh.value ? '《阴翳礼赞》初版复刻' : 'In Praise of Shadows (Reprint)', author: isZh.value ? '谷崎润一郎' : 'Junichiro Tanizaki', cat: 'arch', price: '¥68' },
  { title: isZh.value ? '《看不见的城市》烫金版' : 'Invisible Cities Foil Ed.', author: isZh.value ? '伊塔洛·卡尔维诺' : 'Italo Calvino', cat: 'fiction', price: '¥82' },
  { title: isZh.value ? '《包豪斯网格手记》' : 'Bauhaus Typographic Grid Notes', author: isZh.value ? '约瑟夫·米勒' : 'Josef Müller-Brockmann', cat: 'arch', price: '¥148' },
])

const visibleBooks = computed(() =>
  shelfFilter.value === 'all' ? books.value : books.value.filter((b) => b.cat === shelfFilter.value),
)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-serif"
    :class="dark ? 'bg-[#101C16] text-[#F4EFE6]' : 'bg-[#FBF8F1] text-[#1B4332]'"
  >
    <header class="px-5 py-4 border-b flex items-center justify-between text-xs font-sans" :class="dark ? 'border-[#213B2E]' : 'border-[#E6DEC8]'">
      <span class="font-bold tracking-widest uppercase">MIDNIGHT FOLIO</span>
      <span class="text-[#B08938] font-medium">OPEN UNTIL 02:00 AM</span>
    </header>

    <!-- 1. Hero 卷首 -->
    <section class="px-5 py-12 @3xl:px-10 space-y-4">
      <div class="text-xs font-sans uppercase tracking-[0.2em] text-[#B08938]">
        {{ isZh ? '独立出版 · 深夜阅读沙龙 · 模拟黑胶' : 'INDIE PRESS · LATE SALONS · ANALOGUE VINYL' }}
      </div>
      <h1 class="text-3xl @3xl:text-5xl font-bold leading-tight">
        {{ isZh ? '城市熄灯之后，这里仍亮着二十四盏黄铜台灯。' : 'After the City Sleeps, Twenty-Four Brass Lamps Stay Lit.' }}
      </h1>
      <p class="text-sm font-sans opacity-80 max-w-2xl leading-relaxed">
        {{ isZh ? '无需页面跳转，沿着书脊往下浏览本月店员手写推荐书单、周六深夜沙龙席位与黑胶配饮菜单。' : 'No cluttered tabs. Scroll straight through our curated monthly folio picks, Saturday midnight salons, and espresso pairings.' }}
      </p>
    </section>

    <!-- 2. 店员手选书架（带类目过滤） -->
    <section class="px-5 py-8 @3xl:px-10 border-t font-sans" :class="dark ? 'border-[#213B2E]' : 'border-[#E6DEC8]'">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
        <h2 class="text-lg font-bold font-serif">{{ isZh ? '本月店员选书单' : 'Bookseller Picks This Month' }}</h2>
        <div class="flex gap-1.5 text-xs">
          <button
            v-for="f in (['all', 'arch', 'fiction'] as const)"
            :key="f"
            type="button"
            @click="shelfFilter = f"
            class="px-3 py-1 rounded-full cursor-pointer"
            :class="shelfFilter === f ? 'bg-[#1B4332] text-white' : (dark ? 'bg-white/10' : 'bg-[#EFE8D5]')"
          >
            {{ f === 'all' ? (isZh ? '全部' : 'All') : f === 'arch' ? (isZh ? '建筑美学' : 'Design') : (isZh ? '文学小说' : 'Fiction') }}
          </button>
        </div>
      </div>

      <div class="grid gap-3 @md:grid-cols-3">
        <div
          v-for="book in visibleBooks"
          :key="book.title"
          class="rounded-xl border p-4 space-y-2"
          :class="dark ? 'border-[#213B2E] bg-[#16281F]' : 'border-[#E6DEC8] bg-white'"
        >
          <div class="text-sm font-bold font-serif">{{ book.title }}</div>
          <div class="text-xs opacity-70">{{ book.author }}</div>
          <div class="text-xs font-mono font-bold text-[#B08938]">{{ book.price }}</div>
        </div>
      </div>
    </section>

    <!-- 3. 深夜沙龙日程与吧台黑胶菜单 -->
    <section class="px-5 py-8 @3xl:px-10 border-t grid gap-5 @md:grid-cols-2 font-sans" :class="dark ? 'border-[#213B2E]' : 'border-[#E6DEC8]'">
      <div class="rounded-2xl border p-5 space-y-3" :class="dark ? 'border-[#213B2E] bg-[#16281F]' : 'border-[#E6DEC8] bg-white'">
        <div class="text-xs font-bold uppercase text-[#B08938]">{{ isZh ? '每周六 22:00 盲盒共读夜' : 'Sat 22:00 Silent Reading Salon' }}</div>
        <p class="text-xs opacity-80 leading-relaxed">
          {{ isZh ? '寄存手机 90 分钟，配一杯冷萃危地马拉黑咖或无酒精威士忌热茶。' : '90 minutes phone-free reading accompanied by Bill Evans vinyl & Guatemalan cold brew.' }}
        </p>
        <button
          type="button"
          @click="reservedReading = !reservedReading"
          class="rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer transition-colors"
          :class="reservedReading ? 'bg-emerald-600 text-white' : 'bg-[#B08938] text-white'"
        >
          {{ reservedReading ? (isZh ? '✓ 已登记本周六阅读席位' : '✓ Seat Held for Saturday') : (isZh ? '登记共读席位' : 'Hold Reading Seat') }}
        </button>
      </div>
      <div class="rounded-2xl border p-5 space-y-2 text-xs" :class="dark ? 'border-[#213B2E] bg-[#16281F]' : 'border-[#E6DEC8] bg-white'">
        <div class="font-bold text-sm font-serif">{{ isZh ? '午夜唱机 & 饮品吧' : 'Vinyl Spin & Cafe Pairing' }}</div>
        <div class="flex justify-between py-1 border-b border-dashed opacity-80"><span>Bill Evans Trio — Waltz for Debby</span><span>LP Side A</span></div>
        <div class="flex justify-between py-1 border-b border-dashed opacity-80"><span>{{ isZh ? '烟熏伯爵Dirty冷萃' : 'Smoked Bergamot Dirty Cold Brew' }}</span><span>¥38</span></div>
        <div class="flex justify-between py-1 opacity-80"><span>{{ isZh ? '法式无花果黄油司康' : 'Fig & Cultured Butter Scone' }}</span><span>¥26</span></div>
      </div>
    </section>
  </div>
</template>
