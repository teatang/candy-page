<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { getTemplateMotionProfile } from '@/data/motionProfiles'

/**
 * 模版专属动效舞台容器组件
 * 根据模版 ID 自动应用对应的设计流派动效 (cyber / swiss / aura / luxury / terminal / groove)，
 * 支持：
 * 1. 强制布局重排 (forced reflow) + 双帧延迟，确保切页或点击重播时稳定触发入场级联动画
 * 2. IntersectionObserver 滚动显影，单页长卷向下滚动时自动触发区块浮现
 * 3. 与全局风格 CSS 协同，叠加持续性的呼吸光晕、霓虹扫描线与奢华光影等直观可见动效
 */
const props = withDefaults(
  defineProps<{
    templateId: string
    activePage?: string
    enabled?: boolean
    replayTick?: number
  }>(),
  {
    enabled: true,
    replayTick: 0,
  },
)

const motionProfile = computed(() => getTemplateMotionProfile(props.templateId))
const stageRef = ref<HTMLElement | null>(null)
const isAnimating = ref(true)

let observer: IntersectionObserver | null = null

/** 清理滚动观察器与滚动动画状态类 */
const cleanupObserver = () => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
}

/** 为首屏以下的长页面板块绑定平滑滚动触发 */
const setupScrollReveal = () => {
  cleanupObserver()
  if (!props.enabled || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return
  }
  const stage = stageRef.value
  if (!stage) return

  const sections = Array.from(stage.querySelectorAll('section'))
  if (sections.length <= 1) return

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('candy-scroll-revealed')
          observer?.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.12 },
  )

  const viewportH = window.innerHeight || 800
  sections.forEach((sec) => {
    sec.classList.remove('candy-scroll-pending', 'candy-scroll-revealed')
    const rect = sec.getBoundingClientRect()
    // 仅对当前视口以下的板块启用滚动揭示，避免首屏闪现
    if (rect.top > viewportH * 0.92) {
      sec.classList.add('candy-scroll-pending')
      observer?.observe(sec)
    }
  })
}

/** 强制重排并跨两帧重启 CSS 入场关键帧，杜绝浏览器合成批处理吞掉动画 */
const replayAnimation = async () => {
  if (!props.enabled) {
    isAnimating.value = false
    cleanupObserver()
    return
  }
  isAnimating.value = false
  await nextTick()
  if (stageRef.value) {
    // 读取 offsetWidth 强制浏览器同步 Flush 样式，使移除类生效
    void stageRef.value.offsetWidth
  }
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (props.enabled) {
          isAnimating.value = true
          setupScrollReveal()
        }
      })
    })
  } else {
    isAnimating.value = true
  }
}

watch(
  () => [props.templateId, props.activePage, props.enabled, props.replayTick],
  () => {
    void replayAnimation()
  },
)

onMounted(() => {
  setupScrollReveal()
})

onUnmounted(() => {
  cleanupObserver()
})
</script>

<template>
  <div
    ref="stageRef"
    :class="['candy-template-stage relative w-full overflow-hidden', isAnimating && enabled ? 'is-animating' : '']"
    :data-motion="motionProfile"
    data-testid="template-motion-stage"
  >
    <slot />
  </div>
</template>
