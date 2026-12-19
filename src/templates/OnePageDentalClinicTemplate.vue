<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #73：北欧美学数字齿科诊所 (NordicSmile Digital Dentistry)
 * 特点：洁净冰川薄荷医疗风，单页向下依次展现无痛 3D 扫描流程、项目透明价目表与预约时段勾选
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
const carePlan = ref<'whitening' | 'aligners'>('aligners')
const appointmentConfirmed = ref(false)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#0B1416] text-slate-100' : 'bg-[#F8FAFC] text-slate-900'"
  >
    <header class="px-5 py-4 border-b flex items-center justify-between text-xs" :class="dark ? 'border-teal-950' : 'border-slate-200'">
      <span class="font-bold text-[#0D9488]">✦ NORDICSMILE CLINIC</span>
      <span class="font-mono opacity-70">ISO 13485 DIGITAL CARE</span>
    </header>

    <!-- 1. Hero -->
    <section class="px-5 py-10 @3xl:px-10 space-y-4">
      <h1 class="text-3xl @3xl:text-5xl font-bold tracking-tight">
        {{ isZh ? '零冰冷器械压迫感的 3D 数字化美学看牙体验。' : 'Calm, Radiation-Minimal 3D Digital Dentistry.' }}
      </h1>
      <p class="text-sm opacity-75 max-w-2xl">
        {{ isZh ? '一页看完初诊光学取模步骤、隐形矫正透明定价与周日无痛洗牙预约时段。' : 'Explore our optical intraoral workflow, transparent treatment fees, and Sunday appointments on one reassuring scroll.' }}
      </p>
    </section>

    <!-- 2. 诊疗流派步进 + 透明费用试算 -->
    <section class="px-5 py-8 @3xl:px-10 border-t grid gap-4 @md:grid-cols-2" :class="dark ? 'border-teal-950' : 'border-slate-200'">
      <div class="rounded-2xl border p-5 space-y-3" :class="dark ? 'border-teal-900/50 bg-[#101E22]' : 'border-slate-200 bg-white'">
        <div class="text-xs font-bold text-[#0D9488] uppercase">{{ isZh ? '选择美学护理项目' : 'Select Care Plan' }}</div>
        <div class="flex gap-2 text-xs">
          <button type="button" @click="carePlan = 'aligners'" class="px-3 py-1.5 rounded-lg cursor-pointer font-medium" :class="carePlan === 'aligners' ? 'bg-[#0D9488] text-white' : 'border'">
            {{ isZh ? '数字化隐形矫正' : 'Clear Aligners' }}
          </button>
          <button type="button" @click="carePlan = 'whitening'" class="px-3 py-1.5 rounded-lg cursor-pointer font-medium" :class="carePlan === 'whitening' ? 'bg-[#0D9488] text-white' : 'border'">
            {{ isZh ? '北欧冷光美白' : 'Glacier Whitening' }}
          </button>
        </div>
        <p class="text-xs opacity-75 leading-relaxed">
          {{ carePlan === 'aligners' ? (isZh ? '含 3D 口扫动画模拟与每两周医生云端复查，支持 12 期免息。' : 'Includes 3D outcome simulation & bi-weekly remote orthodontist check-ins.') : (isZh ? '45 分钟温和脱敏冷光提升 6 个 VITA 色阶，无酸痛刺激。' : '45-minute sensitivity-free LED treatment lifting up to 6 shades.') }}
        </p>
      </div>

      <div class="rounded-2xl border p-5 flex flex-col justify-between space-y-3" :class="dark ? 'border-teal-900/50 bg-[#101E22]' : 'border-slate-200 bg-white'">
        <div>
          <div class="text-xs opacity-65">{{ isZh ? '公开透明打包价' : 'All-Inclusive Estimate' }}</div>
          <div class="text-2xl font-extrabold font-mono text-[#0D9488] mt-1">
            {{ carePlan === 'aligners' ? (isZh ? '¥19,800 全程闭口价' : '$2,950 Flat Fee') : (isZh ? '¥1,680 单次护理' : '$280 Single Visit') }}
          </div>
        </div>
        <button
          type="button"
          @click="appointmentConfirmed = !appointmentConfirmed"
          class="w-full rounded-xl py-2.5 text-xs font-bold cursor-pointer transition-colors"
          :class="appointmentConfirmed ? 'bg-emerald-500 text-white' : 'bg-[#0D9488] text-white'"
        >
          {{ appointmentConfirmed ? (isZh ? '✓ 已预约免费 3D 口扫初诊' : '✓ Free 3D Scan Reserved') : (isZh ? '预约免费 3D 口腔扫描' : 'Book Complimentary 3D Scan') }}
        </button>
      </div>
    </section>
  </div>
</template>
