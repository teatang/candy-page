<script setup lang="ts">
import { computed, ref } from 'vue'

/**
 * 单页长卷模版 #80：深海珊瑚礁生态修复计划 (CoralArk Marine Restoration)
 * 特点：生物荧光海蓝配珊瑚橘暖调，单一长卷流畅展现修复成果数据、3D 打印礁石基座流程与交互捐赠试算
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
const coralsSponsored = ref(12)
const pledged = ref(false)
</script>

<template>
  <div
    class="@container min-h-full transition-colors duration-300 font-sans"
    :class="dark ? 'bg-[#071A2F] text-[#E6F4F1]' : 'bg-[#F0F9FA] text-[#071A2F]'"
  >
    <header class="px-5 py-4 border-b flex justify-between items-center text-xs font-mono" :class="dark ? 'border-[#123152]' : 'border-[#CBE7EA]'">
      <span class="font-bold text-[#2EC4B6]">CORALARK.ORG</span>
      <span class="text-[#FF6B6B] font-bold">ANNUAL AUDIT 100% OPEN</span>
    </header>

    <!-- 1. Hero -->
    <section class="px-5 py-10 @3xl:px-10 space-y-4">
      <h1 class="text-3xl @3xl:text-5xl font-black leading-tight">
        {{ isZh ? '用 3D 打印多孔礁基，为热带海域重新种回色彩。' : 'Rebuilding Ocean Biodiversity One Limestone Reef at a Time.' }}
      </h1>
      <p class="text-sm opacity-80 max-w-2xl">
        {{ isZh ? '无需反复跳转——顺着这页垂直长卷了解已投放人工礁体数据、幼苗培育流程并直接测算您的认捐影响。' : 'Follow our restoration story from top to bottom—review live planted reef metrics, nursery science, and sponsor coral fragments inline.' }}
      </p>
      <div class="grid gap-3 @md:grid-cols-3 font-mono text-xs pt-2">
        <div class="rounded-xl border p-3.5" :class="dark ? 'border-[#123152] bg-[#0B2541]' : 'border-[#CBE7EA] bg-white'">
          <div class="opacity-60">{{ isZh ? '累计移植珊瑚株' : 'CORALS PLANTED' }}</div>
          <div class="text-xl font-black text-[#2EC4B6]">184,200+</div>
        </div>
        <div class="rounded-xl border p-3.5" :class="dark ? 'border-[#123152] bg-[#0B2541]' : 'border-[#CBE7EA] bg-white'">
          <div class="opacity-60">{{ isZh ? '幼苗年成活率' : '12-MO SURVIVAL' }}</div>
          <div class="text-xl font-black text-[#FF6B6B]">88.4%</div>
        </div>
        <div class="rounded-xl border p-3.5" :class="dark ? 'border-[#123152] bg-[#0B2541]' : 'border-[#CBE7EA] bg-white'">
          <div class="opacity-60">{{ isZh ? '海洋研究站点' : 'REEF STATIONS' }}</div>
          <div class="text-xl font-black">19 SITES</div>
        </div>
      </div>
    </section>

    <!-- 2. 交互认捐测算条 -->
    <section class="px-5 py-8 @3xl:px-10 border-t space-y-4" :class="dark ? 'border-[#123152]' : 'border-[#CBE7EA]'">
      <div class="rounded-2xl border p-5 space-y-4" :class="dark ? 'border-[#123152] bg-[#0B2541]' : 'border-[#CBE7EA] bg-white'">
        <div class="flex flex-wrap justify-between items-center gap-2 text-xs font-bold">
          <span>{{ isZh ? '认养培育珊瑚断枝数量：' : 'Sponsor Nursery Coral Fragments:' }} <strong class="text-[#2EC4B6] text-base">{{ coralsSponsored }}</strong></span>
          <span class="font-mono text-[#FF6B6B]">${{ coralsSponsored * 5 }} USD · ≈ {{ (coralsSponsored * 0.4).toFixed(1) }} m² REEF</span>
        </div>
        <input v-model.number="coralsSponsored" type="range" min="2" max="50" step="2" class="w-full accent-[#FF6B6B] cursor-pointer" />
        <button
          type="button"
          @click="pledged = !pledged"
          class="rounded-xl px-5 py-2.5 text-xs font-bold cursor-pointer transition-colors"
          :class="pledged ? 'bg-emerald-500 text-white' : 'bg-[#FF6B6B] text-white'"
        >
          {{ pledged ? (isZh ? `✓ 感谢支持 ${coralsSponsored} 株珊瑚宝宝的培育！` : `✓ Thank you for sponsoring ${coralsSponsored} corals!`) : (isZh ? '立即支持认捐计划' : 'Sponsor Reef Restoration') }}
        </button>
      </div>
    </section>
  </div>
</template>
