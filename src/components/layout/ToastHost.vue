<script setup lang="ts">
import { CheckCircle2, Info, X } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'

/**
 * 全局轻量 Toast 消息提示宿主组件
 */
const appStore = useAppStore()
</script>

<template>
  <div class="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm">
    <TransitionGroup name="template-list">
      <div
        v-for="toast in appStore.toasts"
        :key="toast.id"
        class="flex items-center gap-2.5 rounded-xl border border-border bg-card/95 px-4 py-3 text-sm font-medium text-card-foreground shadow-xl backdrop-blur-md"
      >
        <CheckCircle2 v-if="toast.type === 'success'" class="h-4 w-4 shrink-0 text-emerald-500" />
        <Info v-else class="h-4 w-4 shrink-0 text-primary" />
        <span class="flex-1">{{ toast.text }}</span>
        <button
          type="button"
          @click="appStore.dismissToast(toast.id)"
          class="rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <X class="h-3.5 w-3.5" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>
