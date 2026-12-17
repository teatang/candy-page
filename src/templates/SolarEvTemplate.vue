<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 17：未来纯电超跑与能源矩阵 (VOLTA APEX)
 * 风格流派：碳纤维锐利动感工业风、钛灰与熔岩橙刹车卡钳撞色
 * 包含 4 个可浏览网页：车型鉴赏 (apex)、三电性能 (specs)、选配定制 (configurator)、试驾预约 (drive)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()

const page = ref(props.activePage || 'apex')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const paintIdx = ref(0)
const driveBooked = ref(false)
const paints = [
  { nameZh: '熔岩橙', nameEn: 'Lava Orange', hex: '#F97316' },
  { nameZh: '液态银', nameEn: 'Liquid Silver', hex: '#94A3B8' },
  { nameZh: '碳晶黑', nameEn: 'Carbon Black', hex: '#1E293B' },
]

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'VOLTA // APEX',
        nav: [
          { id: 'apex', label: '车型鉴赏' },
          { id: 'specs', label: '三电性能' },
          { id: 'configurator', label: '选配定制' },
          { id: 'drive', label: '试驾预约' },
        ],
        title: '1.89 秒破百，全固态电池纯电超跑',
        desc: '碳纤维单体壳车身配合 900V 碳化硅四电机矢量扭矩分配，在赛道与公路之间切换自如。',
        stats: [
          { k: '0-100 km/h', v: '1.89s' },
          { k: 'CLTC 续航', v: '920 km' },
          { k: '峰值功率', v: '1,420 HP' },
        ],
        driveBtn: driveBooked.value ? '赛道试驾席位已锁定 ✓' : '预约赛道试驾',
      }
    : {
        brand: 'VOLTA // APEX',
        nav: [
          { id: 'apex', label: 'Overview' },
          { id: 'specs', label: 'Powertrain' },
          { id: 'configurator', label: 'Configure' },
          { id: 'drive', label: 'Test Drive' },
        ],
        title: '0–100 km/h in 1.89s. Solid-State Electric Hypercar.',
        desc: 'Carbon-fiber monocoque paired with a 900V quad-motor torque vectoring drivetrain.',
        stats: [
          { k: '0–100 km/h', v: '1.89s' },
          { k: 'WLTP Range', v: '920 km' },
          { k: 'Peak Output', v: '1,420 HP' },
        ],
        driveBtn: driveBooked.value ? 'Track Session Confirmed ✓' : 'Reserve Track Drive',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 @5xl:p-10 transition-colors duration-300', dark ? 'bg-[#0C0D10] text-zinc-100' : 'bg-[#F1F2F4] text-zinc-900']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5" :class="dark ? 'border-zinc-800' : 'border-zinc-300'">
        <button type="button" @click="goPage('apex')" class="font-mono text-sm font-black tracking-widest cursor-pointer">⚡ {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1.5 text-xs font-bold uppercase">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="px-3 py-1 skew-x-[-10deg] cursor-pointer" :class="page === item.id ? 'bg-orange-500 text-black' : 'opacity-70 hover:opacity-100'">
            <span class="inline-block skew-x-[10deg]">{{ item.label }}</span>
          </button>
        </nav>
      </header>

      <div v-if="page === 'apex'" class="space-y-6">
        <div class="grid grid-cols-1 @3xl:grid-cols-12 gap-6 @3xl:items-center">
          <div class="@3xl:col-span-7 space-y-4">
            <h1 class="text-2xl @xl:text-4xl font-black italic tracking-tight uppercase">{{ copy.title }}</h1>
            <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed">{{ copy.desc }}</p>
            <button type="button" @click="goPage('configurator')" class="bg-orange-500 px-6 py-2.5 text-xs font-black uppercase text-black cursor-pointer">
              CONFIGURE APEX →
            </button>
          </div>
          <div class="@3xl:col-span-5 rounded-2xl border p-6 flex flex-col justify-between h-52 transition-colors" :style="{ borderColor: paints[paintIdx].hex }" :class="dark ? 'bg-zinc-900' : 'bg-white'">
            <span class="font-mono text-xs opacity-60">AERO CHASSIS · 2026</span>
            <div class="mx-auto h-14 w-44 rounded-full skew-x-[-16deg]" :style="{ backgroundColor: paints[paintIdx].hex }" />
            <span class="font-mono text-xs font-bold text-right" :style="{ color: paints[paintIdx].hex }">
              {{ locale === 'zh-CN' ? paints[paintIdx].nameZh : paints[paintIdx].nameEn }}
            </span>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-3">
          <div v-for="s in copy.stats" :key="s.k" class="rounded-xl border p-4" :class="dark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-300 bg-white'">
            <div class="text-[11px] font-mono opacity-65">{{ s.k }}</div>
            <div class="text-xl @3xl:text-2xl font-black text-orange-500 font-mono mt-1">{{ s.v }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'specs'" class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
        <div v-for="s in copy.stats" :key="s.k" class="rounded-2xl border p-6 space-y-2" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
          <div class="font-mono text-xs opacity-65">{{ s.k }}</div>
          <div class="text-3xl font-black text-orange-500 font-mono">{{ s.v }}</div>
        </div>
      </div>

      <div v-else-if="page === 'configurator'" class="rounded-2xl border p-6 space-y-4" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
        <div class="text-sm font-bold uppercase">{{ copy.nav[2].label }}</div>
        <div class="flex flex-wrap gap-3">
          <button v-for="(p, idx) in paints" :key="p.hex" type="button" @click="paintIdx = idx" class="flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold cursor-pointer" :class="paintIdx === idx ? 'border-orange-500 bg-orange-500/15' : 'border-zinc-600/30'">
            <span class="h-3.5 w-3.5 rounded-full" :style="{ backgroundColor: p.hex }" />
            {{ locale === 'zh-CN' ? p.nameZh : p.nameEn }}
          </button>
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center space-y-4" :class="dark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-300 bg-white'">
        <h2 class="text-xl font-black uppercase">SHANGHAI · NURBURGRING · LAGUNA SECA</h2>
        <button type="button" @click="driveBooked = true" class="px-6 py-3 text-xs font-black uppercase cursor-pointer" :class="driveBooked ? 'bg-emerald-500 text-black' : 'bg-orange-500 text-black'">
          {{ copy.driveBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
