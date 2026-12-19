<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #61：手冲精品咖啡烘焙工坊 (Roast & Pour Single-Origin Coffee)
 * 特点：单一路由页面从上而下依次展示全部 6 大垂直板块，支持手冲水粉比交互计算与烘焙度切换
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
const roastLevel = ref<'light' | 'medium' | 'dark'>('light')
const beanGrams = ref(18)
const bagOrdered = ref(false)

/** 内页锚点平滑滚动 */
const jumpTo = (id: string) => {
  const el = document.getElementById(id)
  if (el && typeof el.scrollIntoView === 'function') {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const roastProfiles = computed(() => ({
  light: {
    name: isZh.value ? '浅度日晒 · 花果调性' : 'Light Nordic Roast · Floral',
    origin: isZh.value ? '埃塞俄比亚 耶加雪菲 G1' : 'Yirgacheffe Worka G1, Ethiopia',
    notes: isZh.value ? '白桃 / 茉莉花 / 柑橘蜜甜' : 'White Peach / Jasmine / Citrus Honey',
    temp: '93°C',
    ratio: 15,
  },
  medium: {
    name: isZh.value ? '中度蜜处理 · 平衡坚果' : 'Medium Honey · Balanced',
    origin: isZh.value ? '哥伦比亚 蕙兰 粉红波旁' : 'Huila Pink Bourbon, Colombia',
    notes: isZh.value ? '焦糖杏仁 / 红糖 / 黑醋栗' : 'Toasted Almond / Muscovado / Cassis',
    temp: '91°C',
    ratio: 15.5,
  },
  dark: {
    name: isZh.value ? '深度慢烘 · 醇厚可可' : 'Deep Slow Roast · Cocoa',
    origin: isZh.value ? '苏门答腊 曼特宁 黄金豆' : 'Mandheling Gold Top, Sumatra',
    notes: isZh.value ? '85% 黑巧克力 / 雪松木 / 焦糖尾韵' : '85% Dark Cocoa / Cedarwood / Treacle',
    temp: '89°C',
    ratio: 14,
  },
}))

const activeProfile = computed(() => roastProfiles.value[roastLevel.value])
const totalWater = computed(() => Math.round(beanGrams.value * activeProfile.value.ratio))
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-serif"
    :class="dark ? 'bg-[#17110D] text-[#F5EDE4]' : 'bg-[#FAF6F0] text-[#2C1A12]'"
  >
    <!-- 顶部单页锚点导航栏（无多路由切换） -->
    <header
      class="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 backdrop-blur-md"
      :class="dark ? 'border-[#3B291E] bg-[#17110D]/90' : 'border-[#E6D9C7] bg-[#FAF6F0]/90'"
    >
      <div class="flex items-center gap-2">
        <span class="h-3 w-3 rounded-full bg-[#C87D4B]" />
        <span class="text-sm font-bold tracking-wider uppercase font-sans">
          {{ isZh ? '豆烘社 · ROAST & POUR' : 'ROAST & POUR ATELIER' }}
        </span>
      </div>
      <nav class="flex flex-wrap items-center gap-3 text-xs font-sans">
        <button type="button" @click="jumpTo('coffee-origin')" class="hover:text-[#C87D4B] cursor-pointer">
          {{ isZh ? '产区故事' : 'Origins' }}
        </button>
        <button type="button" @click="jumpTo('coffee-roast')" class="hover:text-[#C87D4B] cursor-pointer">
          {{ isZh ? '烘焙曲线' : 'Roast Profiles' }}
        </button>
        <button type="button" @click="jumpTo('coffee-calc')" class="hover:text-[#C87D4B] cursor-pointer">
          {{ isZh ? '手冲计算器' : 'Brew Guide' }}
        </button>
        <button type="button" @click="jumpTo('coffee-sub')" class="rounded-full bg-[#C87D4B] px-3 py-1 text-white font-semibold cursor-pointer">
          {{ isZh ? '订阅豆单' : 'Subscribe' }}
        </button>
      </nav>
    </header>

    <!-- 第 1 节：首屏 Hero -->
    <section class="px-5 py-12 @3xl:px-10 @3xl:py-16 border-b" :class="dark ? 'border-[#2E2017]' : 'border-[#E9DDCE]'">
      <div class="max-w-4xl space-y-5">
        <span class="inline-block rounded-full border border-[#C87D4B]/50 px-3 py-1 text-[11px] font-sans uppercase tracking-widest text-[#C87D4B]">
          {{ isZh ? '每周二清晨新鲜小锅直火烘焙 · 单页全览' : 'SMALL-BATCH MICRO ROASTERY · SINGLE SCROLL' }}
        </span>
        <h1 class="text-3xl @3xl:text-5xl font-bold leading-tight">
          {{ isZh ? '从高海拔生豆采摘，到杯中最后一丝回甘' : 'From High-Altitude Harvest to Your Morning Pour-Over' }}
        </h1>
        <p class="text-sm @3xl:text-base opacity-80 leading-relaxed max-w-2xl font-sans">
          {{ isZh ? '我们只与采用水洗及日晒精细处理的微批次庄园直采，沿着这条长卷，探索当季风土、实时调节你的手冲水粉比，并预订新鲜出炉的每周豆包。' : 'We partner directly with micro-lot farms across Africa and South America. Scroll through this vertical story to explore our seasonal harvests, dial in your pour-over ratio, and reserve weekly bags.' }}
        </p>
      </div>
    </section>

    <!-- 第 2 节：产地风土时间轴 -->
    <section id="coffee-origin" class="px-5 py-10 @3xl:px-10 border-b" :class="dark ? 'border-[#2E2017]' : 'border-[#E9DDCE]'">
      <h2 class="text-xl font-bold mb-6">{{ isZh ? '01 / 当季微批次产区直采' : '01 / Seasonal Micro-Lot Origins' }}</h2>
      <div class="grid gap-4 @md:grid-cols-3 font-sans">
        <div
          v-for="farm in [
            { alt: '2,150m', title: isZh ? '埃塞 · 沃卡合作社' : 'Worka Coop, Ethiopia', desc: isZh ? '非洲红樱桃计划精选日晒生豆，带明显花果香气。' : 'Natural process heirloom cherries sun-dried on raised beds.' },
            { alt: '1,820m', title: isZh ? '哥伦比亚 · 圣奥古斯丁' : 'San Agustín, Colombia', desc: isZh ? '24 小时厌氧发酵水洗处理，甜感圆润细腻。' : 'Washed Pink Bourbon with crystal clean citrus acidity.' },
            { alt: '1,550m', title: isZh ? '云南 · 保山佐园' : 'Baoshan Highland, Yunnan', desc: isZh ? '火山灰红壤孕育的卡蒂姆，伴随乌龙茶与焦糖尾韵。' : 'Highland volcanic terroir delivering oolong tea sweetness.' },
          ]"
          :key="farm.title"
          class="rounded-2xl border p-4 space-y-2"
          :class="dark ? 'border-[#3B291E] bg-[#211812]' : 'border-[#E5D7C6] bg-white'"
        >
          <span class="text-xs font-mono text-[#C87D4B] font-bold">{{ farm.alt }} ASL</span>
          <h3 class="text-base font-bold">{{ farm.title }}</h3>
          <p class="text-xs opacity-75 leading-relaxed">{{ farm.desc }}</p>
        </div>
      </div>
    </section>

    <!-- 第 3 节：交互烘焙曲线对比 -->
    <section id="coffee-roast" class="px-5 py-10 @3xl:px-10 border-b" :class="dark ? 'border-[#2E2017]' : 'border-[#E9DDCE]'">
      <div class="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 class="text-xl font-bold">{{ isZh ? '02 / 三阶烘焙曲线实时预览' : '02 / Interactive Roast Profile Curve' }}</h2>
        <div class="inline-flex rounded-xl border p-1 font-sans text-xs" :class="dark ? 'border-[#3B291E] bg-[#211812]' : 'border-[#E5D7C6] bg-white'">
          <button
            v-for="lv in (['light', 'medium', 'dark'] as const)"
            :key="lv"
            type="button"
            @click="roastLevel = lv"
            class="px-3 py-1 rounded-lg font-medium cursor-pointer transition-colors"
            :class="roastLevel === lv ? 'bg-[#C87D4B] text-white' : 'opacity-70 hover:opacity-100'"
          >
            {{ lv === 'light' ? (isZh ? '浅烘' : 'Light') : lv === 'medium' ? (isZh ? '中烘' : 'Medium') : (isZh ? '深烘' : 'Dark') }}
          </button>
        </div>
      </div>

      <div class="rounded-2xl border p-5 @3xl:p-6 grid gap-4 @3xl:grid-cols-3 items-center font-sans" :class="dark ? 'border-[#3B291E] bg-[#211812]' : 'border-[#E5D7C6] bg-white'">
        <div class="@3xl:col-span-2 space-y-2">
          <div class="text-xs uppercase tracking-widest text-[#C87D4B] font-bold">{{ activeProfile.origin }}</div>
          <h3 class="text-xl font-bold font-serif">{{ activeProfile.name }}</h3>
          <p class="text-sm opacity-80">{{ isZh ? '风味雷达：' : 'Tasting Notes: ' }}{{ activeProfile.notes }}</p>
        </div>
        <div class="flex @3xl:flex-col gap-4 @3xl:items-end text-sm font-mono">
          <div>
            <span class="opacity-60 block text-xs">{{ isZh ? '推荐水温' : 'Water Temp' }}</span>
            <strong class="text-lg text-[#C87D4B]">{{ activeProfile.temp }}</strong>
          </div>
          <div>
            <span class="opacity-60 block text-xs">{{ isZh ? '黄金水粉比' : 'Ideal Ratio' }}</span>
            <strong class="text-lg">1 : {{ activeProfile.ratio }}</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- 第 4 节：手冲黄金比例计算器 -->
    <section id="coffee-calc" class="px-5 py-10 @3xl:px-10 border-b" :class="dark ? 'border-[#2E2017]' : 'border-[#E9DDCE]'">
      <h2 class="text-xl font-bold mb-4">{{ isZh ? '03 / 在线 V60 手冲水粉比计算器' : '03 / Live V60 Brew Ratio Calculator' }}</h2>
      <div class="rounded-2xl border p-5 font-sans space-y-4" :class="dark ? 'border-[#3B291E] bg-[#211812]' : 'border-[#E5D7C6] bg-white'">
        <div class="flex items-center justify-between text-xs font-medium">
          <span>{{ isZh ? '称量咖啡粉重量' : 'Coffee Dose' }}: <strong class="text-[#C87D4B]">{{ beanGrams }}g</strong></span>
          <span>{{ isZh ? '共需注水量' : 'Total Water' }}: <strong class="text-[#C87D4B] text-base">{{ totalWater }}ml</strong></span>
        </div>
        <input v-model.number="beanGrams" type="range" min="12" max="36" step="1" class="w-full accent-[#C87D4B] cursor-pointer" />
        <div class="grid gap-2 @md:grid-cols-3 text-xs pt-2 opacity-80">
          <div class="rounded-lg p-2.5 border" :class="dark ? 'border-[#3B291E]' : 'border-[#EFE4D6]'">
            1. {{ isZh ? '闷蒸 30s' : 'Bloom 30s' }} · {{ Math.round(beanGrams * 2) }}ml
          </div>
          <div class="rounded-lg p-2.5 border" :class="dark ? 'border-[#3B291E]' : 'border-[#EFE4D6]'">
            2. {{ isZh ? '中心绕圈注水' : 'Spiral Pour' }} · {{ Math.round(totalWater * 0.6) }}ml
          </div>
          <div class="rounded-lg p-2.5 border" :class="dark ? 'border-[#3B291E]' : 'border-[#EFE4D6]'">
            3. {{ isZh ? '末段收尾' : 'Final Drawdown' }} · {{ totalWater }}ml
          </div>
        </div>
      </div>
    </section>

    <!-- 第 5 节：赏味订阅与线下工坊页脚 -->
    <section id="coffee-sub" class="px-5 py-10 @3xl:px-10 font-sans">
      <div class="rounded-2xl p-6 @3xl:p-8 flex flex-col @3xl:flex-row @3xl:items-center justify-between gap-4" :class="dark ? 'bg-[#2A1E17]' : 'bg-[#2C1A12] text-[#FAF6F0]'">
        <div class="space-y-1.5">
          <h3 class="text-lg font-bold font-serif">{{ isZh ? '订阅本周现烘品鉴礼盒 (2 × 150g)' : 'Subscribe Weekly Fresh Roast Box (2 × 150g)' }}</h3>
          <p class="text-xs opacity-75">{{ isZh ? '顺丰冷链 24 小时直发，随盒附赠手工风味卡。' : 'Roasted every Tuesday, shipped within 24h with brew recipe cards.' }}</p>
        </div>
        <button
          type="button"
          @click="bagOrdered = !bagOrdered"
          class="rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer shrink-0 transition-colors"
          :class="bagOrdered ? 'bg-emerald-500 text-white' : 'bg-[#C87D4B] text-white hover:bg-[#b56d3d]'"
        >
          {{ bagOrdered ? (isZh ? '✓ 已加入本周配送清单' : '✓ Added to Weekly Dispatch') : (isZh ? '立即预订 ¥128 / 盒' : 'Reserve Box · $22') }}
        </button>
      </div>
      <footer class="mt-6 text-center text-[11px] opacity-60">
        {{ isZh ? '上海市永康路 88 号实体烘焙吧台 · 每日 08:30 - 18:30' : '88 Roastery Lane · Daily Tasting Bar 08:30 - 18:30' }}
      </footer>
    </section>
  </div>
</template>
