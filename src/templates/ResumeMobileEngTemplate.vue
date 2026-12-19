<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 56：跨平台移动与图形工程师名片 (MOBILE_CRAFT // SWE)
 * 风格流派：苹果设备圆角 Bento 拟物风、120Hz 帧率演示与 App Store 作品展台
 * 包含 4 个可浏览网页：工程师名片 (overview)、上线应用 (apps)、底层技术栈 (stack)、入职沟通 (offer)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'overview')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const platformFilter = ref<'ALL' | 'iOS' | 'Flutter'>('ALL')
const refreshRate = ref<'60Hz' | '120Hz'>('120Hz')
const demoBooked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'MOBILE_CRAFT // 周朗',
        nav: [
          { id: 'overview', label: '工程师名片' },
          { id: 'apps', label: '上线应用' },
          { id: 'stack', label: '核心技术' },
          { id: 'offer', label: '入职沟通' },
        ],
        title: '5 年原生 iOS 与 Flutter 跨端工程师，极致打磨 120FPS 交互手感',
        desc: '曾主导千万级用户效率 App 渲染引擎调优，熟练运用 SwiftUI、Metal 着色器与端侧 SQLite 离线同步架构。',
        metrics: [
          { k: 'App Store 评分', v: '4.9 ★' },
          { k: '线上无崩溃率', v: '99.96%' },
          { k: '累计装机量', v: '3.2M+' },
        ],
        apps: [
          { name: 'FocusNote 极简手帐', platform: 'iOS', spec: 'SwiftUI + Metal 纸张物理渲染', users: '1.8M 下载' },
          { name: 'PulseFit 运动手表端', platform: 'Flutter', spec: 'Flutter + BLE 低功耗蓝牙同步', users: '950K 下载' },
          { name: 'SnapCut 端侧视频剪辑', platform: 'iOS', spec: 'AVFoundation + CoreML 实时抠像', users: '520K 下载' },
        ],
        pillars: ['SwiftUI / UIKit 复杂手势与弹簧物理动效', 'Flutter Impeller 引擎渲染管线与 FFI 原生桥接', 'CRDT 端侧离线优先数据同步与增量加密'],
        offerBtn: demoBooked.value ? 'App 现场演示与面试已预约 ✓' : '预约 App 实机演示 & 面试',
      }
    : {
        brand: 'MOBILE_CRAFT // LANG ZHOU',
        nav: [
          { id: 'overview', label: 'Overview' },
          { id: 'apps', label: 'Shipped Apps' },
          { id: 'stack', label: 'Tech Stack' },
          { id: 'offer', label: 'Hire & Demo' },
        ],
        title: '5-Yr iOS & Flutter Engineer Obsessed With 120FPS Craft',
        desc: 'Optimized rendering pipelines for 3M+ mobile users using SwiftUI, Metal shaders, and offline-first SQLite sync.',
        metrics: [
          { k: 'App Store Rating', v: '4.9 ★' },
          { k: 'Crash-Free Rate', v: '99.96%' },
          { k: 'Total Installs', v: '3.2M+' },
        ],
        apps: [
          { name: 'FocusNote Journal', platform: 'iOS', spec: 'SwiftUI + Metal Paper Physics', users: '1.8M Installs' },
          { name: 'PulseFit Wearable', platform: 'Flutter', spec: 'Flutter + BLE Low-Energy Sync', users: '950K Installs' },
          { name: 'SnapCut Mobile Editor', platform: 'iOS', spec: 'AVFoundation + CoreML Matting', users: '520K Installs' },
        ],
        pillars: ['SwiftUI / UIKit spring physics & custom gesture recognizers', 'Flutter Impeller rendering & native C++/Swift FFI bridges', 'Offline-first CRDT SQLite sync with biometric keychain'],
        offerBtn: demoBooked.value ? 'Live App Demo & Interview Scheduled ✓' : 'Schedule Live App Demo & Interview',
      },
)

const filteredApps = computed(() =>
  platformFilter.value === 'ALL' ? copy.value.apps : copy.value.apps.filter((a) => a.platform === platformFilter.value),
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#000000] text-[#F5F5F7]' : 'bg-[#F5F5F7] text-[#1D1D1F]']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3 backdrop-blur-xl" :class="dark ? 'border-zinc-800 bg-[#1C1C1E]/90' : 'border-white bg-white/85 shadow-xs'">
        <button type="button" @click="goPage('overview')" class="text-xs @3xl:text-sm font-bold tracking-tight text-blue-500 cursor-pointer">📱 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-semibold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-xl px-3 py-1.5 cursor-pointer" :class="page === item.id ? 'bg-blue-500 text-white' : 'opacity-70 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
        <button type="button" @click="refreshRate = refreshRate === '120Hz' ? '60Hz' : '120Hz'" class="rounded-full bg-blue-500/15 px-3 py-1 font-mono text-[11px] font-bold text-blue-500 cursor-pointer">
          ProMotion {{ refreshRate }}
        </button>
      </header>

      <div v-if="page === 'overview'" class="space-y-5">
        <div class="rounded-3xl border p-6 @3xl:p-8 space-y-4" :class="dark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-white bg-white shadow-sm'">
          <h1 class="text-2xl @xl:text-4xl font-bold tracking-tight leading-tight">{{ copy.title }}</h1>
          <p class="text-xs @3xl:text-sm opacity-75 leading-relaxed max-w-2xl">{{ copy.desc }}</p>
        </div>
        <div class="grid grid-cols-1 @2xl:grid-cols-3 gap-4">
          <div v-for="m in copy.metrics" :key="m.k" class="rounded-3xl border p-5" :class="dark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-white bg-white shadow-sm'">
            <div class="text-xs opacity-65">{{ m.k }}</div>
            <div class="mt-1 text-3xl font-extrabold text-blue-500">{{ m.v }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'apps'" class="space-y-4">
        <div class="flex gap-1.5 text-xs font-bold">
          <button v-for="pf in (['ALL', 'iOS', 'Flutter'] as const)" :key="pf" type="button" @click="platformFilter = pf" class="rounded-full px-3.5 py-1 cursor-pointer" :class="platformFilter === pf ? 'bg-blue-500 text-white' : dark ? 'bg-[#1C1C1E]' : 'bg-white'">
            {{ pf }}
          </button>
        </div>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
          <div v-for="app in filteredApps" :key="app.name" class="rounded-3xl border p-5 space-y-2" :class="dark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-white bg-white shadow-sm'">
            <span class="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-bold text-blue-500">{{ app.platform }}</span>
            <div class="text-base font-bold">{{ app.name }}</div>
            <div class="text-xs opacity-70">{{ app.spec }}</div>
            <div class="text-xs font-mono text-emerald-500 pt-1">{{ app.users }}</div>
          </div>
        </div>
      </div>

      <div v-else-if="page === 'stack'" class="space-y-3">
        <div v-for="(p, i) in copy.pillars" :key="p" class="rounded-2xl border p-5 text-sm font-semibold" :class="dark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-white bg-white shadow-sm'">
          0{{ i + 1 }} · {{ p }}
        </div>
      </div>

      <div v-else class="rounded-3xl border p-8 text-center" :class="dark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-white bg-white shadow-sm'">
        <button type="button" @click="demoBooked = true" class="rounded-full px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="demoBooked ? 'bg-emerald-500' : 'bg-blue-500'">
          {{ copy.offerBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
