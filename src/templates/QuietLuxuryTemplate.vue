<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 05：静奢高定极简电商 (Quiet Luxury Editorial)
 * 风格流派：暖雪花石膏白与深邃浓缩咖啡棕、优雅衬线体、大面积留白
 * 响应式适配：手机端图片与购买信息自然上下排布，平板与PC端对称双栏画册
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const activeSwatch = ref(0)
const bagCount = ref(1)

const swatches = [
  { hex: '#D6CFC2', nameZh: '燕麦米', nameEn: 'Oatmeal' },
  { hex: '#5C4D42', nameZh: '深琥珀', nameEn: 'Espresso' },
  { hex: '#232629', nameZh: '曜石黑', nameEn: 'Obsidian' },
]

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'MAISON LUMIÈRE',
        nav: ['早秋系列', '羊绒成衣', '工坊故事'],
        bag: '购物袋',
        eyebrow: 'AUTUMN / WINTER CAPSULE',
        title: '以静谧针织，重塑当代轮廓',
        desc: '甄选内蒙古阿尔巴斯山羊绒，由工坊匠人历经 48 小时手工精梳与无缝编织，呈现如呼吸般轻盈的贴肤触感。',
        productName: '双面羊绒廓形大衣 No.07',
        price: '¥ 12,800',
        addToBag: '加入购物袋',
        colorLabel: '精选色泽',
      }
    : {
        brand: 'MAISON LUMIÈRE',
        nav: ['AW26 Collection', 'Cashmere', 'Atelier'],
        bag: 'Bag',
        eyebrow: 'AUTUMN / WINTER CAPSULE',
        title: 'Sculpted Silhouettes in Whisper-Soft Cashmere',
        desc: 'Ethically sourced Alashan cashmere, combed and hand-finished over 48 hours for weightless warmth and timeless drape.',
        productName: 'Double-Faced Wool Overcoat No.07',
        price: '$ 1,850',
        addToBag: 'Add to Bag',
        colorLabel: 'Curated Shade',
      },
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[540px] w-full p-5 @xl:p-7 @3xl:p-10 @5xl:p-12 transition-colors duration-300',
      dark ? 'bg-[#141210] text-[#F5EFE6]' : 'bg-[#FAF7F2] text-[#1D1916]',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-6 @3xl:space-y-10">
      <!-- 顶部优雅导航 -->
      <header
        class="flex items-center justify-between gap-3 border-b pb-4 @3xl:pb-5 text-[11px] @3xl:text-xs tracking-[0.2em] uppercase"
        :class="dark ? 'border-stone-800' : 'border-stone-200'"
      >
        <div class="hidden @3xl:flex gap-5 opacity-70">
          <span v-for="item in copy.nav" :key="item" class="hover:opacity-100 cursor-pointer">{{ item }}</span>
        </div>
        <span class="text-sm @3xl:text-base font-serif tracking-[0.24em]">{{ copy.brand }}</span>
        <span class="opacity-80 whitespace-nowrap">{{ copy.bag }} ({{ bagCount }})</span>
      </header>

      <!-- 对称高定画册区：手机端画册展示优先或上下自然排列 -->
      <div class="grid grid-cols-1 gap-7 @3xl:gap-10 @3xl:grid-cols-12 @3xl:items-center">
        <div class="@3xl:col-span-6 space-y-5 order-2 @3xl:order-1">
          <span class="block text-[10px] @3xl:text-[11px] tracking-[0.28em] uppercase opacity-60">{{ copy.eyebrow }}</span>
          <h1 class="font-serif text-2xl @xl:text-3xl @3xl:text-4xl @5xl:text-5xl font-normal leading-[1.15] tracking-tight">
            {{ copy.title }}
          </h1>
          <p class="text-xs @3xl:text-sm leading-relaxed opacity-75">
            {{ copy.desc }}
          </p>

          <div class="pt-2 space-y-4 border-t" :class="dark ? 'border-stone-800' : 'border-stone-200'">
            <div class="flex flex-wrap items-baseline justify-between gap-2 pt-3">
              <span class="font-serif text-base @3xl:text-lg">{{ copy.productName }}</span>
              <span class="text-sm tracking-widest">{{ copy.price }}</span>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <span class="text-xs opacity-60">{{ copy.colorLabel }}:</span>
                <button
                  v-for="(swatch, idx) in swatches"
                  :key="swatch.hex"
                  type="button"
                  @click="activeSwatch = idx"
                  class="h-6 w-6 rounded-full border transition-transform cursor-pointer"
                  :class="[
                    activeSwatch === idx ? 'scale-125 ring-2 ring-offset-2 ring-stone-400' : 'opacity-80',
                  ]"
                  :style="{ backgroundColor: swatch.hex }"
                  :title="locale === 'zh-CN' ? swatch.nameZh : swatch.nameEn"
                />
              </div>
              <button
                type="button"
                @click="bagCount++"
                class="w-full @xl:w-auto border px-6 py-2.5 text-xs tracking-[0.2em] uppercase transition-colors cursor-pointer"
                :class="
                  dark
                    ? 'border-[#F5EFE6] bg-[#F5EFE6] text-[#141210] hover:bg-transparent hover:text-[#F5EFE6]'
                    : 'border-[#1D1916] bg-[#1D1916] text-[#FAF7F2] hover:bg-transparent hover:text-[#1D1916]'
                "
              >
                {{ copy.addToBag }}
              </button>
            </div>
          </div>
        </div>

        <!-- 极简服装陈列色卡 -->
        <div class="@3xl:col-span-6 order-1 @3xl:order-2">
          <div
            class="aspect-[4/3] w-full rounded-sm border p-5 @3xl:p-8 flex flex-col justify-between transition-colors duration-500"
            :style="{ backgroundColor: swatches[activeSwatch].hex }"
            :class="dark ? 'border-stone-700' : 'border-stone-300'"
          >
            <div class="flex justify-between text-[10px] @3xl:text-[11px] tracking-[0.22em] uppercase text-white/90 mix-blend-difference">
              <span>LOOKBOOK · 07</span>
              <span>{{ locale === 'zh-CN' ? swatches[activeSwatch].nameZh : swatches[activeSwatch].nameEn }}</span>
            </div>
            <div class="mx-auto my-auto h-24 w-20 @3xl:h-32 @3xl:w-24 rounded-t-full border border-white/40 bg-white/15 backdrop-blur-sm" />
            <div class="text-right text-[10px] @3xl:text-[11px] tracking-[0.22em] uppercase text-white/90 mix-blend-difference">
              100% ALASHAN CASHMERE
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
