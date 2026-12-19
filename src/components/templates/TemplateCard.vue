<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { Eye, Heart, Sparkles } from 'lucide-vue-next'
import type { WebTemplate } from '@/types/template'
import { useAppStore } from '@/stores/app'
import { useTemplateStore } from '@/stores/templates'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import TemplateMotionStage from '@/components/templates/TemplateMotionStage.vue'

/**
 * 模版画廊展示卡片组件
 * 内置真实网页模版缩略实时渲染窗口，支持收藏、进入全屏交互预览以及快捷查看 AI 提示词
 */
const props = defineProps<{
  template: WebTemplate
}>()

const emit = defineEmits<{
  (e: 'openPrompt', template: WebTemplate): void
}>()

const { t } = useI18n()
const appStore = useAppStore()
const templateStore = useTemplateStore()

const isFav = computed(() => templateStore.isFavorite(props.template.id))
const langKey = computed(() => (appStore.isZh ? 'zh' : 'en'))
</script>

<template>
  <Card
    class="group relative flex flex-col overflow-hidden border-border/70 bg-card/90 backdrop-blur-sm hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
  >
    <!-- 顶部浏览器视窗缩略图（真实组件等比缩放渲染） -->
    <div class="relative h-52 w-full overflow-hidden border-b border-border/60 bg-muted/40">
      <!-- 迷你浏览器顶栏 -->
      <div class="relative z-10 flex h-7 items-center justify-between border-b border-border/50 bg-background/85 px-3 backdrop-blur-md">
        <div class="flex items-center gap-1.5">
          <span class="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span class="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span class="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span class="text-[10px] font-mono text-muted-foreground truncate max-w-[160px]">
          candy.page/{{ template.id }}
        </span>
        <button
          type="button"
          @click.stop="templateStore.toggleFavorite(template.id)"
          class="rounded-full p-1 transition-transform hover:scale-110 cursor-pointer"
          :title="isFav ? t('card.favorited') : t('card.favorite')"
        >
          <Heart
            class="h-3.5 w-3.5 transition-colors"
            :class="isFav ? 'fill-pink-500 text-pink-500' : 'text-muted-foreground hover:text-pink-500'"
          />
        </button>
      </div>

      <!-- 等比缩放渲染容器（支持随主站日夜模式及中英双语同步） -->
      <div class="relative h-[180px] w-full overflow-hidden pointer-events-none select-none">
        <div class="origin-top-left scale-[0.34] sm:scale-[0.32] w-[1080px]">
          <TemplateMotionStage :template-id="template.id">
            <component
              :is="template.component"
              :dark="appStore.isDark"
              :locale="appStore.locale"
            />
          </TemplateMotionStage>
        </div>
      </div>

      <!-- 悬停操作遮罩 -->
      <div
        class="absolute inset-0 top-7 z-20 flex items-center justify-center gap-2.5 bg-background/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100"
      >
        <Button as-child size="sm" class="rounded-full shadow-lg">
          <RouterLink :to="`/template/${template.id}`">
            <Eye class="h-3.5 w-3.5" />
            {{ t('card.preview') }}
          </RouterLink>
        </Button>
        <Button
          size="sm"
          variant="secondary"
          class="rounded-full shadow-lg"
          @click="emit('openPrompt', template)"
        >
          <Sparkles class="h-3.5 w-3.5 text-primary" />
          {{ t('card.viewPrompt') }}
        </Button>
      </div>
    </div>

    <!-- 卡片信息区 -->
    <CardHeader class="pb-3 pt-4">
      <div class="flex flex-wrap items-center gap-1.5 mb-2">
        <Badge variant="secondary" class="text-[11px]">
          {{ t(`filter.categories.${template.category}`) }}
        </Badge>
        <Badge variant="outline" class="text-[11px]">
          {{ t(`filter.industries.${template.industry}`) }}
        </Badge>
        <Badge variant="outline" class="text-[11px] border-primary/30 text-primary">
          {{
            template.pages.length <= 1
              ? t('card.singlePageBadge')
              : t('card.pagesCount', { count: template.pages.length })
          }}
        </Badge>
      </div>

      <RouterLink
        :to="`/template/${template.id}`"
        class="text-lg font-bold tracking-tight transition-colors group-hover:text-primary"
      >
        {{ template.name[langKey] }}
      </RouterLink>
      <p class="text-xs font-medium text-primary/90">
        {{ template.styleName[langKey] }}
      </p>
    </CardHeader>

    <CardContent class="flex-1 pb-3">
      <p class="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
        {{ template.description[langKey] }}
      </p>

      <!-- 色板与特色标签 -->
      <div class="mt-4 flex items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">
          <span
            v-for="tag in template.tags[langKey].slice(0, 3)"
            :key="tag"
            class="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
          >
            #{{ tag }}
          </span>
        </div>
        <div class="flex -space-x-1 shrink-0">
          <span
            v-for="hex in template.prompt.colorPalette.slice(0, 4)"
            :key="hex"
            class="h-4 w-4 rounded-full border border-background shadow-xs"
            :style="{ backgroundColor: hex }"
            :title="hex"
          />
        </div>
      </div>
    </CardContent>

    <CardFooter class="gap-2 border-t border-border/50 pt-3">
      <Button as-child variant="default" size="sm" class="flex-1 rounded-xl">
        <RouterLink :to="`/template/${template.id}`">
          <Eye class="h-3.5 w-3.5" />
          {{ t('card.preview') }}
        </RouterLink>
      </Button>
      <Button
        variant="outline"
        size="sm"
        class="flex-1 rounded-xl"
        @click="emit('openPrompt', template)"
      >
        <Sparkles class="h-3.5 w-3.5 text-primary" />
        {{ t('card.viewPrompt') }}
      </Button>
    </CardFooter>
  </Card>
</template>
