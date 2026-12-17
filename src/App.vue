<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useAppStore } from '@/stores/app'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import ToastHost from '@/components/layout/ToastHost.vue'

/**
 * 糖果网页 (Candy Page) 根组件
 * 组合全局导航栏、路由视口、页脚与 Toast 消息提示宿主
 */
const appStore = useAppStore()

onMounted(() => {
  appStore.setTheme(appStore.theme)
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background text-foreground">
    <SiteHeader />
    <main class="flex-1">
      <RouterView />
    </main>
    <SiteFooter />
    <ToastHost />
  </div>
</template>
