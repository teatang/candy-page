<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { getTemplateMotionProfile } from '@/data/motionProfiles'

/**
 * 模版专属动效舞台容器组件
 * 根据模版 ID 自动应用对应的设计流派动效 (cyber / swiss / aura / luxury / terminal / groove)，
 * 并在切换模版或内部子页面时平滑触发 GPU 加速的进场与微交互动画
 */
const props = withDefaults(
  defineProps<{
    templateId: string
    activePage?: string
    enabled?: boolean
  }>(),
  {
    enabled: true,
  },
)

const motionProfile = computed(() => getTemplateMotionProfile(props.templateId))
const isAnimating = ref(true)

const replayAnimation = async () => {
  if (!props.enabled) {
    isAnimating.value = false
    return
  }
  isAnimating.value = false
  await nextTick()
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(() => {
      isAnimating.value = true
    })
  } else {
    isAnimating.value = true
  }
}

watch(
  () => [props.templateId, props.activePage, props.enabled],
  () => {
    void replayAnimation()
  },
)
</script>

<template>
  <div
    :class="['candy-template-stage w-full', isAnimating && enabled ? 'is-animating' : '']"
    :data-motion="motionProfile"
    data-testid="template-motion-stage"
  >
    <slot />
  </div>
</template>
