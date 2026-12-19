<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #74：日内瓦独立制表周年典藏 (Vallee 1924 Tourbillon Centennial)
 * 特点：勃艮第暗红配玫瑰金高级制表风，单一纵览长卷展现机芯零件参数、表盘搭配试戴与藏家配额登记
 */
const props = withDefaults(
  defineProps<{
    dark?: boolean
    locale?: 'zh-CN' | 'en-US'
    activePage?: string
  }>(),
  { dark: true, locale: 'zh-CN', activePage: 'main' },
)

const isZh = computed(() => props.locale === 'zh-CN')
const dialColor = ref<'burgundy' | 'ivory'>('burgundy')
const requestedAllocation = ref(false)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-serif"
    :class="dark ? 'bg-[#160B0E] text-[#F5EFE6]' : 'bg-[#FAF6F2] text-[#2B1419]'"
  >
    <header class="px-5 py-4 border-b flex items-center justify-between text-xs font-sans tracking-[0.2em]" :class="dark ? 'border-[#331B22]' : 'border-[#E7DDD5]'">
      <span class="font-bold text-[#D4AF37]">VALLÉE 1924 · GENÈVE</span>
      <span>100TH ANNIVERSARY</span>
    </header>

    <!-- 1. Hero -->
    <section class="px-5 py-12 @3xl:px-10 space-y-4">
      <div class="text-xs font-sans uppercase tracking-[0.25em] text-[#D4AF37]">CALIBER V-240 · 288 HAND-FINISHED PARTS</div>
      <h1 class="text-3xl @3xl:text-5xl font-normal leading-tight">
        {{ isZh ? '百年飞行陀飞轮机芯，仅限量镌刻三十六枚。' : 'A Century of Geneva Flying Tourbillon Mastery.' }}
      </h1>
      <p class="text-sm font-sans opacity-75 max-w-2xl">
        {{ isZh ? '无需反复点按菜单，由表盘工艺、玫瑰金表壳到百年历史沿革一镜向下赏鉴。' : 'Scroll uninterrupted from caliber architecture and enamel dial tones to our 1924–2024 heritage milestone.' }}
      </p>
    </section>

    <!-- 2. 盘面配色互动切换 -->
    <section class="px-5 py-8 @3xl:px-10 border-t grid gap-5 @md:grid-cols-2 items-center font-sans" :class="dark ? 'border-[#331B22]' : 'border-[#E7DDD5]'">
      <div class="rounded-2xl border p-6 flex items-center gap-5" :class="dark ? 'border-[#331B22] bg-[#211116]' : 'border-[#E7DDD5] bg-white'">
        <div
          class="h-20 w-20 rounded-full border-4 border-[#D4AF37] shrink-0 flex items-center justify-center text-[10px] font-mono shadow-inner"
          :class="dialColor === 'burgundy' ? 'bg-[#4C121D] text-[#D4AF37]' : 'bg-[#F5EFE6] text-[#2B1419]'"
        >
          1924
        </div>
        <div class="space-y-2">
          <div class="text-sm font-serif font-bold">{{ isZh ? '大明火珐琅表盘甄选' : 'Grand Feu Enamel Dial' }}</div>
          <div class="flex gap-2 text-xs">
            <button type="button" @click="dialColor = 'burgundy'" class="px-3 py-1 rounded border cursor-pointer" :class="dialColor === 'burgundy' ? 'border-[#D4AF37] text-[#D4AF37]' : 'opacity-65'">
              {{ isZh ? '酒红珐琅' : 'Oxblood' }}
            </button>
            <button type="button" @click="dialColor = 'ivory'" class="px-3 py-1 rounded border cursor-pointer" :class="dialColor === 'ivory' ? 'border-[#D4AF37] text-[#D4AF37]' : 'opacity-65'">
              {{ isZh ? '象牙乳白' : 'Cream Ivory' }}
            </button>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border p-6 space-y-3" :class="dark ? 'border-[#331B22] bg-[#211116]' : 'border-[#E7DDD5] bg-white'">
        <div class="flex justify-between text-xs font-mono">
          <span class="opacity-65">POWER RESERVE</span>
          <strong class="text-[#D4AF37]">96 HOURS</strong>
        </div>
        <div class="flex justify-between text-xs font-mono">
          <span class="opacity-65">EDITION NUMBER</span>
          <strong>01 / 36 PCS</strong>
        </div>
        <button
          type="button"
          @click="requestedAllocation = true"
          class="w-full rounded-xl py-2.5 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
          :class="requestedAllocation ? 'bg-emerald-700 text-white' : 'bg-[#D4AF37] text-black'"
        >
          {{ requestedAllocation ? (isZh ? '✓ 藏家配额意向已送达日内瓦沙龙' : '✓ Collector Dossier Sent to Salon') : (isZh ? '申请百年典藏配额鉴赏' : 'Inquire Collector Allocation') }}
        </button>
      </div>
    </section>
  </div>
</template>
