<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 09：温暖手作烘焙坊电商 (Warm Craft Bakery)
 * 风格流派：焦糖奶油暖色调、邮票边框与手写感标签、可交互加购菜单
 * 响应式适配：手机端 1 列菜单卡片，平板端 2 列网格，PC 端 3 列陈列
 */
const props = defineProps<{
  dark: boolean
  locale: SupportedLocale
}>()

const activeMenu = ref<'bread' | 'coffee'>('bread')
const orderCount = ref(2)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        shop: '麦香与黄油 · LE PAIN',
        badge: '每日 07:00 现烤出炉',
        title: '用 36 小时低温发酵，换一口外脆内柔的麦香',
        subtitle: '严选法国 T65 石磨面粉与天然鲁邦酵种，每一只可颂与酸面包都带着手作温度。',
        tabs: { bread: '手工面包', coffee: '手冲咖啡' },
        cart: '点单篮',
        add: '+ 加入',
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
      }
    : {
        shop: 'FLOUR & BUTTER · BAKERY',
        badge: 'BAKED FRESH AT 07:00 AM',
        title: '36-Hour Cold Fermented Sourdough & Flaky Viennoiserie',
        subtitle: 'Stone-milled T65 flour, wild levain starter, and cultured Normandy butter crafted every morning.',
        tabs: { bread: 'Artisan Breads', coffee: 'Pour-Over Coffee' },
        cart: 'Order Bag',
        add: '+ Add',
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
      },
)
</script>

<template>
  <div
    :class="[
      '@container min-h-[540px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300',
      dark ? 'bg-[#1D1612] text-[#F7ECE1]' : 'bg-[#FDF6EC] text-[#3B2618]',
    ]"
  >
    <div class="mx-auto max-w-5xl space-y-6 @3xl:space-y-8">
      <div class="flex flex-wrap items-center justify-between gap-2.5">
        <span class="font-serif text-base @3xl:text-lg font-bold tracking-wide">{{ copy.shop }}</span>
        <div class="flex flex-wrap items-center gap-2">
          <span
            class="hidden @xl:inline-block rounded-full border border-dashed px-3 py-1 text-xs font-semibold"
            :class="dark ? 'border-[#D99B66] text-[#F3C18E]' : 'border-[#B45309] text-[#92400E]'"
          >
            🥐 {{ copy.badge }}
          </span>
          <span
            class="rounded-full px-3 py-1 text-xs font-bold"
            :class="dark ? 'bg-[#D97706] text-white' : 'bg-[#78350F] text-[#FDF6EC]'"
          >
            {{ copy.cart }} ({{ orderCount }})
          </span>
        </div>
      </div>

      <div class="space-y-2.5 max-w-2xl">
        <h1 class="font-serif text-2xl @xl:text-3xl @3xl:text-4xl font-bold leading-snug">
          {{ copy.title }}
        </h1>
        <p class="text-xs @xl:text-sm @3xl:text-base opacity-80">
          {{ copy.subtitle }}
        </p>
      </div>

      <!-- 切换标签与响应式菜单卡片 -->
      <div class="space-y-4 @3xl:space-y-5">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in (['bread', 'coffee'] as const)"
            :key="tab"
            type="button"
            @click="activeMenu = tab"
            class="rounded-full px-4 @3xl:px-5 py-2 text-xs font-bold transition-all cursor-pointer"
            :class="
              activeMenu === tab
                ? 'bg-[#B45309] text-white shadow-sm'
                : dark
                  ? 'bg-[#2C211B] text-[#E6CEB5]'
                  : 'bg-[#F3E5D0] text-[#5C3A21]'
            "
          >
            {{ copy.tabs[tab] }}
          </button>
        </div>

        <div class="grid grid-cols-1 gap-4 @2xl:grid-cols-2 @4xl:grid-cols-3">
          <div
            v-for="item in copy.items[activeMenu]"
            :key="item.name"
            class="rounded-2xl border p-4 @3xl:p-5 flex flex-col justify-between gap-4 transition-transform hover:-translate-y-1"
            :class="
              dark
                ? 'border-[#3E2F26] bg-[#261D18]'
                : 'border-[#EBD9C1] bg-white/90 shadow-sm'
            "
          >
            <div>
              <div class="font-serif text-base @3xl:text-lg font-bold">{{ item.name }}</div>
              <div class="mt-1 text-xs opacity-70">{{ item.desc }}</div>
            </div>
            <div class="flex items-center justify-between pt-2">
              <span class="text-base font-bold text-[#B45309]">{{ item.price }}</span>
              <button
                type="button"
                @click="orderCount++"
                class="rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer"
                :class="
                  dark
                    ? 'bg-[#D97706]/20 text-[#FBBF24] hover:bg-[#D97706] hover:text-white'
                    : 'bg-[#FEF3C7] text-[#92400E] hover:bg-[#B45309] hover:text-white'
                "
              >
                {{ copy.add }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
