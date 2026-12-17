<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { SupportedLocale } from '@/i18n'

/**
 * 模版 40：温暖萌宠医疗与洗护中心 (PAW & HEART)
 * 风格流派：暖杏浅蓝治愈萌宠风、猫狗物种切换与线上挂号
 * 包含 4 个可浏览网页：医疗服务 (services)、专科医生 (vets)、洗护套餐 (grooming)、线上挂号 (book)
 */
const props = defineProps<{ dark: boolean; locale: SupportedLocale; activePage?: string }>()
const emit = defineEmits<{ (e: 'update:activePage', page: string): void }>()
const page = ref(props.activePage || 'services')
watch(() => props.activePage, (v) => { if (v) page.value = v })
const goPage = (id: string) => { page.value = id; emit('update:activePage', id) }

const petType = ref<'dog' | 'cat'>('cat')
const booked = ref(false)

const copy = computed(() =>
  props.locale === 'zh-CN'
    ? {
        brand: 'PAW & HEART 爪心宠医',
        nav: [
          { id: 'services', label: '医疗服务' },
          { id: 'vets', label: '专科医师' },
          { id: 'grooming', label: '洗护美容' },
          { id: 'book', label: '线上挂号' },
        ],
        title: '猫犬分诊的温柔宠物医疗与 SPA 空间',
        services: {
          cat: ['猫咪独立静音候诊室', '年度核心疫苗与抗体检测', '无应激口腔洁牙护理'],
          dog: ['全项血液生化体检', '骨科与关节物理理疗', '狂犬及多联疫苗接种'],
        },
        vets: ['Dr. Emily Zhou · 猫科内科主治医师', 'Dr. Leo Wang · 宠物骨科与影像专家'],
        grooming: ['低敏燕麦泡泡浴 · ¥158', '猫咪无水免洗舒缓 SPA · ¥198'],
        bookBtn: booked.value ? '已为毛孩子锁定就诊时段 ✓' : '立即预约宠物门诊',
      }
    : {
        brand: 'PAW & HEART VET',
        nav: [
          { id: 'services', label: 'Care' },
          { id: 'vets', label: 'Doctors' },
          { id: 'grooming', label: 'Grooming' },
          { id: 'book', label: 'Book Visit' },
        ],
        title: 'Fear-Free Cat & Dog Veterinary Clinic & Spa',
        services: {
          cat: ['Sound-Isolated Feline Waiting Lounge', 'Annual Vaccines & Titer Screening', 'Gentle Ultrasonic Dental Care'],
          dog: ['Full Senior Wellness Bloodwork', 'Orthopedic & Joint Rehab', 'Core Immunization Boosters'],
        },
        vets: ['Dr. Emily Zhou · Feline Medicine', 'Dr. Leo Wang · Orthopedics & Imaging'],
        grooming: ['Soothing Oatmeal Bath · $35', 'Calming Feline Spa · $45'],
        bookBtn: booked.value ? 'Appointment Confirmed ✓' : 'Book Vet Appointment',
      },
)
</script>

<template>
  <div :class="['@container min-h-[580px] w-full p-4 @xl:p-6 @3xl:p-8 transition-colors duration-300', dark ? 'bg-[#171B22] text-orange-50' : 'bg-[#FFF9F2] text-slate-800']">
    <div class="mx-auto max-w-5xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3" :class="dark ? 'border-orange-900/40 bg-[#222833]' : 'border-orange-200 bg-white'">
        <button type="button" @click="goPage('services')" class="text-sm font-black text-orange-500 cursor-pointer">🐾 {{ copy.brand }}</button>
        <nav class="flex flex-wrap gap-1 text-xs font-bold">
          <button v-for="item in copy.nav" :key="item.id" type="button" @click="goPage(item.id)" class="rounded-full px-3 py-1 cursor-pointer" :class="page === item.id ? 'bg-orange-500 text-white' : 'opacity-75 hover:opacity-100'">
            {{ item.label }}
          </button>
        </nav>
      </header>

      <div v-if="page === 'services'" class="space-y-5">
        <div class="flex flex-wrap justify-between items-center gap-3">
          <h1 class="text-2xl @3xl:text-3xl font-extrabold">{{ copy.title }}</h1>
          <div class="flex gap-2 text-xs font-bold">
            <button type="button" @click="petType = 'cat'" class="rounded-full px-4 py-1.5 cursor-pointer" :class="petType === 'cat' ? 'bg-orange-500 text-white' : dark ? 'bg-white/10' : 'bg-white border'">🐱 Cat</button>
            <button type="button" @click="petType = 'dog'" class="rounded-full px-4 py-1.5 cursor-pointer" :class="petType === 'dog' ? 'bg-orange-500 text-white' : dark ? 'bg-white/10' : 'bg-white border'">🐶 Dog</button>
          </div>
        </div>
        <div class="grid grid-cols-1 @3xl:grid-cols-3 gap-4">
          <div v-for="s in copy.services[petType]" :key="s" class="rounded-2xl border p-5 text-sm font-bold" :class="dark ? 'border-orange-900/40 bg-[#222833]' : 'border-orange-200 bg-white'">
            ♥ {{ s }}
          </div>
        </div>
      </div>

      <div v-else-if="page === 'vets'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="v in copy.vets" :key="v" class="rounded-2xl border p-6 text-sm font-bold" :class="dark ? 'border-orange-900/40 bg-[#222833]' : 'border-orange-200 bg-white'">
          🩺 {{ v }}
        </div>
      </div>

      <div v-else-if="page === 'grooming'" class="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
        <div v-for="g in copy.grooming" :key="g" class="rounded-2xl border p-6 text-sm font-bold" :class="dark ? 'border-orange-900/40 bg-[#222833]' : 'border-orange-200 bg-white'">
          🫧 {{ g }}
        </div>
      </div>

      <div v-else class="rounded-2xl border p-8 text-center" :class="dark ? 'border-orange-900/40 bg-[#222833]' : 'border-orange-200 bg-white'">
        <button type="button" @click="booked = true" class="rounded-full px-6 py-3 text-xs font-bold text-white cursor-pointer" :class="booked ? 'bg-emerald-500' : 'bg-orange-500'">
          {{ copy.bookBtn }}
        </button>
      </div>
    </div>
  </div>
</template>
