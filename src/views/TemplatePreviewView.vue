<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Check,
  Copy,
  Heart,
  Monitor,
  Moon,
  Palette,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
  Type,
  Wand2,
  Zap,
} from 'lucide-vue-next'
import { copyToClipboard } from '@/lib/utils'
import { getTemplateMotionProfile, MOTION_PROFILE_META } from '@/data/motionProfiles'
import { useAppStore } from '@/stores/app'
import { useTemplateStore } from '@/stores/templates'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import TemplateMotionStage from '@/components/templates/TemplateMotionStage.vue'

/**
 * 模版实时交互预览与 AI 提示词复刻工作台页面
 * 支持：多端视口切换（桌面/平板/手机）、模版独立日夜模式预览、双语实时渲染与完整 Prompt 一键复制
 */
const props = defineProps<{
  id: string
}>()

const { t } = useI18n()
const appStore = useAppStore()
const templateStore = useTemplateStore()

const template = computed(() => templateStore.getTemplateById(props.id))
const adjacent = computed(() => templateStore.getAdjacentTemplates(props.id))
const langKey = computed(() => (appStore.isZh ? 'zh' : 'en'))

// 当前模版内部激活的子页面 ID，切换模版时自动重置为首个子页面
const activeSubPage = ref(template.value?.pages[0]?.id ?? '')
watch(
  () => props.id,
  () => {
    activeSubPage.value = template.value?.pages[0]?.id ?? ''
  },
)

// 模版预览画布独立日夜模式，默认跟随全局主题，同时允许用户单独预览日夜效果
const previewDark = ref(appStore.isDark)
watch(
  () => appStore.isDark,
  (val) => {
    previewDark.value = val
  },
)

// 当前模版专属动效风格配置与开关
const motionEnabled = ref(true)
const motionReplayTick = ref(0)
const replayTemplateMotion = () => {
  motionEnabled.value = true
  motionReplayTick.value += 1
}
const motionProfile = computed(() =>
  template.value ? getTemplateMotionProfile(template.value.id) : 'aura',
)
const motionMeta = computed(() => MOTION_PROFILE_META[motionProfile.value])

// 右侧提示词工作台面板展开状态
const showPromptPanel = ref(true)
const promptLang = ref<'zh' | 'en'>(appStore.isZh ? 'zh' : 'en')
watch(
  () => appStore.isZh,
  (val) => {
    promptLang.value = val ? 'zh' : 'en'
  },
)

const copied = ref(false)

const viewportWidthClass = computed(() => {
  switch (templateStore.previewViewport) {
    case 'mobile':
      return 'max-w-[392px]'
    case 'tablet':
      return 'max-w-[770px]'
    default:
      return 'max-w-full'
  }
})

const viewportSizeLabel = computed(() => {
  switch (templateStore.previewViewport) {
    case 'mobile':
      return '390px'
    case 'tablet':
      return '768px'
    default:
      return '100%'
  }
})

const handleCopyPrompt = async () => {
  if (!template.value) return
  const text = template.value.prompt.fullPrompt[promptLang.value]
  const ok = await copyToClipboard(text)
  if (ok) {
    copied.value = true
    appStore.showToast(
      t('card.promptCopied', { name: template.value.name[langKey.value] }),
      'success',
    )
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}

const handleCopyHex = async (hex: string) => {
  const ok = await copyToClipboard(hex)
  if (ok) {
    appStore.showToast(`${hex} ✓`, 'info', 1600)
  }
}
</script>

<template>
  <div class="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
    <!-- 未找到模版提示 -->
    <div
      v-if="!template"
      class="mx-auto max-w-lg rounded-3xl border border-border bg-card p-12 text-center space-y-4 my-12"
    >
      <h1 class="text-2xl font-bold">{{ t('preview.notFoundTitle') }}</h1>
      <p class="text-sm text-muted-foreground">{{ t('preview.notFoundDesc') }}</p>
      <Button as-child>
        <RouterLink to="/">
          <ArrowLeft class="h-4 w-4" />
          {{ t('preview.backToGallery') }}
        </RouterLink>
      </Button>
    </div>

    <div v-else class="space-y-5">
      <!-- ==================== 顶部工作台控制栏 ==================== -->
      <div
        class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card/85 px-4 py-3 backdrop-blur-md shadow-xs"
      >
        <!-- 返回与模版信息 -->
        <div class="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" as-child class="rounded-xl">
            <RouterLink to="/">
              <ArrowLeft class="h-4 w-4" />
              {{ t('preview.backToGallery') }}
            </RouterLink>
          </Button>
          <div class="h-5 w-px bg-border hidden sm:block" />
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-base font-bold tracking-tight">{{ template.name[langKey] }}</h1>
              <Badge variant="secondary" class="text-[11px]">
                {{ t(`filter.categories.${template.category}`) }}
              </Badge>
              <Badge variant="outline" class="text-[11px]">
                {{ t(`filter.industries.${template.industry}`) }}
              </Badge>
            </div>
          </div>
        </div>

        <!-- 视口切换、独立日夜模式、提示词抽屉开关与上下切换 -->
        <div class="flex flex-wrap items-center gap-2">
          <!-- 视口尺寸切换（兼容 PC / 平板 / 手机） -->
          <div class="inline-flex items-center rounded-xl border border-border bg-muted/60 p-1">
            <button
              type="button"
              @click="templateStore.previewViewport = 'desktop'"
              class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer"
              :class="
                templateStore.previewViewport === 'desktop'
                  ? 'bg-background text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              "
              :title="t('preview.viewport.desktop')"
              data-testid="viewport-desktop"
            >
              <Monitor class="h-3.5 w-3.5" />
              <span class="hidden sm:inline">{{ t('preview.viewport.desktop') }}</span>
            </button>
            <button
              type="button"
              @click="templateStore.previewViewport = 'tablet'"
              class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer"
              :class="
                templateStore.previewViewport === 'tablet'
                  ? 'bg-background text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              "
              :title="t('preview.viewport.tablet')"
              data-testid="viewport-tablet"
            >
              <Tablet class="h-3.5 w-3.5" />
              <span class="hidden sm:inline">{{ t('preview.viewport.tablet') }}</span>
            </button>
            <button
              type="button"
              @click="templateStore.previewViewport = 'mobile'"
              class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer"
              :class="
                templateStore.previewViewport === 'mobile'
                  ? 'bg-background text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              "
              :title="t('preview.viewport.mobile')"
              data-testid="viewport-mobile"
            >
              <Smartphone class="h-3.5 w-3.5" />
              <span class="hidden sm:inline">{{ t('preview.viewport.mobile') }}</span>
            </button>
          </div>

          <!-- 模版画布独立日夜模式切换 -->
          <Button
            variant="outline"
            size="sm"
            @click="previewDark = !previewDark"
            class="rounded-xl gap-1.5"
            data-testid="template-theme-toggle"
          >
            <Sun v-if="!previewDark" class="h-3.5 w-3.5 text-amber-500" />
            <Moon v-else class="h-3.5 w-3.5 text-indigo-400" />
            <span class="text-xs">
              {{ previewDark ? t('preview.nightMode') : t('preview.dayMode') }}
            </span>
          </Button>

          <!-- 模版专属动效开关与重播控制 -->
          <div class="inline-flex items-center rounded-xl border border-border bg-muted/40 p-0.5 gap-0.5">
            <Button
              variant="ghost"
              size="sm"
              @click="motionEnabled = !motionEnabled"
              class="rounded-lg h-7 px-2.5 gap-1.5"
              :title="t('preview.motionTooltip', { name: motionMeta.label[langKey] })"
              data-testid="template-motion-toggle"
            >
              <Zap
                class="h-3.5 w-3.5 transition-colors"
                :class="motionEnabled ? 'text-primary' : 'text-muted-foreground'"
              />
              <span class="text-xs">
                {{ motionEnabled ? motionMeta.label[langKey] : t('preview.motionOff') }}
              </span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              @click="replayTemplateMotion"
              class="rounded-lg h-7 px-2 text-xs gap-1 text-muted-foreground hover:text-foreground"
              :title="t('preview.motionReplay')"
              data-testid="template-motion-replay"
            >
              <RotateCcw class="h-3 w-3" />
              <span class="hidden sm:inline">{{ t('preview.motionReplay') }}</span>
            </Button>
          </div>

          <!-- 收藏 -->
          <Button
            variant="outline"
            size="icon"
            @click="templateStore.toggleFavorite(template.id)"
            class="rounded-xl"
            :title="t('card.favorite')"
          >
            <Heart
              class="h-4 w-4"
              :class="templateStore.isFavorite(template.id) ? 'fill-pink-500 text-pink-500' : ''"
            />
          </Button>

          <!-- 上一套 / 下一套 -->
          <div class="inline-flex items-center gap-1">
            <Button
              v-if="adjacent.prev"
              variant="outline"
              size="icon"
              as-child
              class="rounded-xl"
              :title="t('preview.previousTemplate')"
            >
              <RouterLink :to="`/template/${adjacent.prev.id}`">
                <ChevronLeft class="h-4 w-4" />
              </RouterLink>
            </Button>
            <Button
              v-if="adjacent.next"
              variant="outline"
              size="icon"
              as-child
              class="rounded-xl"
              :title="t('preview.nextTemplate')"
            >
              <RouterLink :to="`/template/${adjacent.next.id}`">
                <ChevronRight class="h-4 w-4" />
              </RouterLink>
            </Button>
          </div>

          <!-- 提示词面板折叠 -->
          <Button
            variant="default"
            size="sm"
            @click="showPromptPanel = !showPromptPanel"
            class="rounded-xl gap-1.5"
          >
            <PanelRightClose v-if="showPromptPanel" class="h-3.5 w-3.5" />
            <PanelRightOpen v-else class="h-3.5 w-3.5" />
            <span class="text-xs">{{ t('preview.promptPanelTitle') }}</span>
          </Button>
        </div>
      </div>

      <!-- ==================== 主体工作区：左预览 + 右提示词 ==================== -->
      <div class="grid gap-6 lg:grid-cols-12 items-start">
        <!-- 实时渲染浏览器视口 -->
        <div :class="showPromptPanel ? 'lg:col-span-8' : 'lg:col-span-12'">
          <div
            :class="[
              'mx-auto w-full rounded-3xl border border-border/80 bg-card shadow-2xl overflow-hidden transition-all duration-300',
              viewportWidthClass,
            ]"
            data-testid="preview-frame"
          >
            <!-- 模拟浏览器地址栏 -->
            <div class="flex items-center justify-between gap-2 border-b border-border/70 bg-muted/60 px-3 sm:px-4 py-2.5">
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-rose-400" />
                <span class="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-amber-400" />
                <span class="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-400" />
              </div>
              <div class="min-w-0 truncate rounded-full border border-border/60 bg-background/80 px-3 py-1 text-[11px] font-mono text-muted-foreground">
                candy-page.dev/{{ template.id }}/{{ activeSubPage }}
              </div>
              <span class="inline-flex items-center gap-1.5 shrink-0 text-[11px] font-mono font-medium text-emerald-500">
                <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{{ viewportSizeLabel }}</span>
              </span>
            </div>

            <!-- 模版多页面快捷标签栏（单页长卷模式展示单一路由纵向提示条） -->
            <div
              v-if="template.pages.length > 1"
              class="flex flex-wrap items-center gap-1.5 border-b border-border/60 bg-muted/35 px-3 sm:px-4 py-2"
            >
              <button
                v-for="sub in template.pages"
                :key="sub.id"
                type="button"
                @click="activeSubPage = sub.id"
                class="rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer"
                :class="
                  activeSubPage === sub.id
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                "
                :data-testid="`subpage-tab-${sub.id}`"
              >
                {{ sub.label[langKey] }}
              </button>
            </div>
            <div
              v-else
              class="flex items-center gap-2 border-b border-border/60 bg-muted/35 px-3 sm:px-4 py-2 text-xs text-muted-foreground"
              data-testid="single-page-banner"
            >
              <span class="h-2 w-2 rounded-full bg-primary shrink-0" />
              <span>{{ t('preview.singlePageHint') }}</span>
            </div>

            <!-- 真实交互模版挂载点（注入风格化动效舞台容器） -->
            <div class="w-full overflow-hidden">
              <TemplateMotionStage
                :template-id="template.id"
                :active-page="activeSubPage"
                :enabled="motionEnabled"
                :replay-tick="motionReplayTick"
              >
                <component
                  :is="template.component"
                  :dark="previewDark"
                  :locale="appStore.locale"
                  v-model:active-page="activeSubPage"
                />
              </TemplateMotionStage>
            </div>
          </div>
        </div>

        <!-- 右侧 AI 复刻提示词面板 -->
        <aside
          v-if="showPromptPanel"
          class="lg:col-span-4 rounded-3xl border border-border/80 bg-card/90 p-5 backdrop-blur-md space-y-5 shadow-lg"
        >
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="flex items-center gap-1.5 text-sm font-bold text-primary">
                <Sparkles class="h-4 w-4" />
                <span>{{ t('preview.promptPanelTitle') }}</span>
              </div>
              <p class="mt-1 text-xs text-muted-foreground">
                {{ t('preview.promptPanelSubtitle') }}
              </p>
            </div>
          </div>

          <!-- 色板令牌（支持点击复制色值） -->
          <div class="space-y-2">
            <div class="flex items-center gap-1.5 text-xs font-semibold">
              <Palette class="h-3.5 w-3.5 text-primary" />
              <span>{{ t('preview.colorPalette') }}</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="hex in template.prompt.colorPalette"
                :key="hex"
                type="button"
                @click="handleCopyHex(hex)"
                class="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-mono hover:border-primary transition-colors cursor-pointer"
              >
                <span class="h-3.5 w-3.5 rounded-full border border-black/10" :style="{ backgroundColor: hex }" />
                {{ hex }}
              </button>
            </div>
          </div>

          <!-- 设计哲学与字体排版 -->
          <div class="space-y-3">
            <div class="rounded-2xl border border-border/60 bg-muted/40 p-3.5 space-y-1">
              <div class="flex items-center gap-1.5 text-xs font-semibold">
                <Wand2 class="h-3.5 w-3.5 text-violet-500" />
                <span>{{ t('preview.designPhilosophy') }}</span>
              </div>
              <p class="text-xs text-muted-foreground leading-relaxed">
                {{ template.prompt.designPhilosophy[langKey] }}
              </p>
            </div>

            <div class="rounded-2xl border border-border/60 bg-muted/40 p-3.5 space-y-1">
              <div class="flex items-center gap-1.5 text-xs font-semibold">
                <Type class="h-3.5 w-3.5 text-cyan-500" />
                <span>{{ t('preview.typography') }}</span>
              </div>
              <p class="text-xs text-muted-foreground leading-relaxed">
                {{ template.prompt.typography[langKey] }}
              </p>
            </div>

            <div class="rounded-2xl border border-border/60 bg-muted/40 p-3.5 space-y-1">
              <div class="text-xs font-semibold">{{ t('preview.motionAndEffects') }}</div>
              <p class="text-xs text-muted-foreground leading-relaxed">
                {{ template.prompt.motionAndEffects[langKey] }}
              </p>
            </div>
          </div>

          <!-- 完整双语 AI Prompt -->
          <div class="space-y-2.5 pt-1 border-t border-border/60">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold">{{ t('preview.fullPromptLabel') }}</span>
              <div class="inline-flex rounded-lg border border-border bg-muted p-0.5 text-[11px]">
                <button
                  type="button"
                  @click="promptLang = 'zh'"
                  class="rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer"
                  :class="promptLang === 'zh' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground'"
                >
                  中文
                </button>
                <button
                  type="button"
                  @click="promptLang = 'en'"
                  class="rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer"
                  :class="promptLang === 'en' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground'"
                >
                  EN
                </button>
              </div>
            </div>

            <pre
              class="whitespace-pre-wrap rounded-2xl border border-border bg-muted/60 p-4 text-xs leading-relaxed text-foreground max-h-96 overflow-y-auto"
              data-testid="full-prompt-text"
            >{{ template.prompt.fullPrompt[promptLang] }}</pre>

            <Button class="w-full rounded-xl" @click="handleCopyPrompt" data-testid="copy-prompt-btn">
              <Check v-if="copied" class="h-4 w-4" />
              <Copy v-else class="h-4 w-4" />
              {{ copied ? t('preview.copiedBtn') : t('preview.copyPromptBtn') }}
            </Button>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>
