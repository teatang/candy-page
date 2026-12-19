<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Heart,
  Layers,
  Mail,
  RotateCcw,
  Search,
  Sparkles,
  Wand2,
} from 'lucide-vue-next'
import type { WebTemplate } from '@/types/template'
import { SITE_CONFIG } from '@/config/site'
import { copyToClipboard } from '@/lib/utils'
import { useAppStore } from '@/stores/app'
import { useTemplateStore } from '@/stores/templates'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import TemplateCard from '@/components/templates/TemplateCard.vue'
import PromptModal from '@/components/templates/PromptModal.vue'
import TemplateMotionStage from '@/components/templates/TemplateMotionStage.vue'

/**
 * 糖果网页 (Candy Page) 炫酷动效首页
 * 包含：鼠标追踪光晕 Hero、浮动实时模版展台、多维度分类/行业筛选画廊、3步复刻流程与作者邮箱联系区
 */
const { t } = useI18n()
const appStore = useAppStore()
const templateStore = useTemplateStore()

const langKey = computed(() => (appStore.isZh ? 'zh' : 'en'))

// Hero 区域鼠标交互聚光灯坐标
const mouseX = ref(50)
const mouseY = ref(35)

const handleHeroMouseMove = (event: MouseEvent) => {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  mouseX.value = ((event.clientX - rect.left) / rect.width) * 100
  mouseY.value = ((event.clientY - rect.top) / rect.height) * 100
}

// Hero 右侧浮动轮播焦点模版索引
const featuredIndex = ref(0)
const featuredTemplates = computed(() => templateStore.templates.slice(0, 4))
const activeFeatured = computed(() => featuredTemplates.value[featuredIndex.value])

let rotateTimer: number | undefined
onMounted(() => {
  if (typeof window !== 'undefined') {
    rotateTimer = window.setInterval(() => {
      featuredIndex.value = (featuredIndex.value + 1) % featuredTemplates.value.length
    }, 4500)
  }
})

onUnmounted(() => {
  if (rotateTimer !== undefined && typeof window !== 'undefined') {
    window.clearInterval(rotateTimer)
  }
})

// 快捷提示词弹窗状态
const promptModalOpen = ref(false)
const activePromptTemplate = shallowRef<WebTemplate | null>(null)

const openPromptModal = (tpl: WebTemplate) => {
  activePromptTemplate.value = tpl
  promptModalOpen.value = true
}

// 联系邮箱复制状态
const emailCopied = ref(false)
const handleCopyEmail = async () => {
  const ok = await copyToClipboard(SITE_CONFIG.contactEmail)
  if (ok) {
    emailCopied.value = true
    appStore.showToast(t('contact.emailCopied', { email: SITE_CONFIG.contactEmail }), 'success')
    setTimeout(() => {
      emailCopied.value = false
    }, 2000)
  }
}

const scrollToGallery = () => {
  if (typeof document !== 'undefined') {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })
  }
}

const handlePageChange = (nextPage: number) => {
  templateStore.setPage(nextPage)
  scrollToGallery()
}
</script>

<template>
  <div class="relative overflow-x-hidden">
    <!-- ==================== 1. 炫酷动效 Hero 区域 ==================== -->
    <section
      @mousemove="handleHeroMouseMove"
      class="relative overflow-hidden border-b border-border/60 pt-14 pb-20 md:pt-20 md:pb-28"
    >
      <!-- 鼠标实时聚光灯与糖果弥散漂浮背景 -->
      <div
        class="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500"
        :style="{
          background: `radial-gradient(640px circle at ${mouseX}% ${mouseY}%, rgba(236, 72, 153, 0.14), transparent 60%)`,
        }"
      />
      <div
        class="pointer-events-none absolute -top-28 left-[8%] h-80 w-80 rounded-full bg-pink-500/20 blur-3xl animate-blob-drift"
      />
      <div
        class="pointer-events-none absolute top-12 right-[10%] h-96 w-96 rounded-full bg-violet-500/20 blur-3xl animate-blob-drift"
        style="animation-delay: -5s"
      />
      <div
        class="pointer-events-none absolute -bottom-28 left-[40%] h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl animate-blob-drift"
        style="animation-delay: -9s"
      />

      <!-- 细密点阵装饰 -->
      <div
        class="pointer-events-none absolute inset-0 opacity-[0.25] dark:opacity-[0.15]"
        style="background-image: radial-gradient(currentColor 1px, transparent 1px); background-size: 28px 28px"
      />

      <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12 lg:items-center">
          <!-- 左侧标题与行动号召 -->
          <div class="lg:col-span-6 space-y-7">
            <div class="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur-md">
              <span class="relative flex h-2 w-2">
                <span class="absolute inline-flex h-full w-full rounded-full bg-primary animate-pulse-ring" />
                <span class="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {{ t('hero.badge') }}
            </div>

            <h1 class="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl leading-[1.12]">
              <span class="block">{{ t('hero.titleLine1') }}</span>
              <span
                class="mt-1 block bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent animate-shimmer"
              >
                {{ t('hero.titleHighlight') }}
              </span>
            </h1>

            <p class="max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
              {{ t('hero.subtitle') }}
            </p>

            <div class="flex flex-wrap items-center gap-3.5">
              <Button size="lg" class="rounded-full shadow-xl shadow-primary/25" @click="scrollToGallery">
                <Sparkles class="h-4 w-4" />
                {{ t('hero.ctaExplore') }}
                <ArrowDown class="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" as-child class="rounded-full">
                <RouterLink to="/contact">
                  <Mail class="h-4 w-4 text-primary" />
                  {{ t('hero.ctaContact') }}
                </RouterLink>
              </Button>
            </div>

            <!-- 指标数据卡片条 -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              <div class="rounded-2xl border border-border/70 bg-card/70 p-3.5 backdrop-blur-md">
                <div class="text-2xl font-black text-primary">{{ templateStore.templates.length }}+</div>
                <div class="text-[11px] text-muted-foreground mt-0.5">{{ t('hero.stats.styles') }}</div>
              </div>
              <div class="rounded-2xl border border-border/70 bg-card/70 p-3.5 backdrop-blur-md">
                <div class="text-2xl font-black text-violet-500">2</div>
                <div class="text-[11px] text-muted-foreground mt-0.5">{{ t('hero.stats.themes') }}</div>
              </div>
              <div class="rounded-2xl border border-border/70 bg-card/70 p-3.5 backdrop-blur-md">
                <div class="text-2xl font-black text-cyan-500">CN/EN</div>
                <div class="text-[11px] text-muted-foreground mt-0.5">{{ t('hero.stats.languages') }}</div>
              </div>
              <div class="rounded-2xl border border-border/70 bg-card/70 p-3.5 backdrop-blur-md">
                <div class="text-2xl font-black text-emerald-500">100%</div>
                <div class="text-[11px] text-muted-foreground mt-0.5">{{ t('hero.stats.prompts') }}</div>
              </div>
            </div>
          </div>

          <!-- 右侧 3D 浮动实时组件预览舞台 -->
          <div class="lg:col-span-6 relative">
            <div class="relative mx-auto max-w-xl">
              <!-- 背景装饰倾斜层 -->
              <div
                class="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-pink-500/25 via-purple-500/20 to-cyan-500/25 blur-xl animate-float-reverse"
              />

              <!-- 主浮动展示框 -->
              <div
                class="relative rounded-3xl border border-border/80 bg-card/90 shadow-2xl overflow-hidden backdrop-blur-xl animate-float-slow"
              >
                <div class="flex items-center justify-between border-b border-border/60 bg-muted/60 px-4 py-2.5">
                  <div class="flex items-center gap-1.5">
                    <span class="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span class="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span class="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span class="text-xs font-medium text-muted-foreground">
                    {{ activeFeatured.name[langKey] }}
                  </span>
                  <Badge variant="secondary" class="text-[10px]">
                    {{ t('hero.floatingCardTag') }}
                  </Badge>
                </div>

                <!-- 缩略实时渲染当前轮播焦点模版 -->
                <div class="relative h-[300px] sm:h-[320px] w-full overflow-hidden">
                  <div class="origin-top-left scale-[0.44] sm:scale-[0.52] w-[1080px] pointer-events-none select-none">
                    <TemplateMotionStage :template-id="activeFeatured.id">
                      <component
                        :is="activeFeatured.component"
                        :dark="appStore.isDark"
                        :locale="appStore.locale"
                      />
                    </TemplateMotionStage>
                  </div>

                  <!-- 右下角快捷入口 -->
                  <div class="absolute bottom-3 right-3 flex gap-2">
                    <Button size="sm" as-child class="rounded-full shadow-lg">
                      <RouterLink :to="`/template/${activeFeatured.id}`">
                        {{ t('card.preview') }}
                        <ArrowRight class="h-3.5 w-3.5" />
                      </RouterLink>
                    </Button>
                  </div>
                </div>

                <!-- 轮播指示器 -->
                <div class="flex items-center justify-between border-t border-border/60 bg-background/80 px-4 py-2.5">
                  <div class="flex gap-1.5">
                    <button
                      v-for="(tpl, idx) in featuredTemplates"
                      :key="tpl.id"
                      type="button"
                      @click="featuredIndex = idx"
                      class="h-2 rounded-full transition-all cursor-pointer"
                      :class="featuredIndex === idx ? 'w-7 bg-primary' : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60'"
                      :aria-label="tpl.name[langKey]"
                    />
                  </div>
                  <button
                    type="button"
                    @click="openPromptModal(activeFeatured)"
                    class="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <Wand2 class="h-3.5 w-3.5" />
                    {{ t('card.viewPrompt') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 2. 模版筛选与画廊展示区 ==================== -->
    <section id="gallery" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div class="space-y-2">
          <h2 class="text-3xl font-extrabold tracking-tight">
            {{ t('filter.sectionTitle') }}
          </h2>
          <p class="text-sm md:text-base text-muted-foreground max-w-2xl">
            {{ t('filter.sectionSubtitle') }}
          </p>
        </div>
        <div class="text-sm font-medium text-muted-foreground">
          {{ t('filter.resultCount', { count: templateStore.filteredTemplates.length }) }}
        </div>
      </div>

      <!-- 多维度控制条：搜索、类型分类、所属行业、收藏与重置 -->
      <div class="rounded-3xl border border-border/80 bg-card/75 p-5 backdrop-blur-md space-y-5 shadow-xs">
        <div class="flex flex-col gap-3 md:flex-row md:items-center">
          <!-- 搜索框 -->
          <div class="relative flex-1">
            <Search class="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              v-model="templateStore.searchQuery"
              :placeholder="t('filter.searchPlaceholder')"
              class="pl-10 rounded-xl"
              data-testid="template-search"
            />
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <!-- 仅看收藏按钮 -->
            <Button
              :variant="templateStore.onlyFavorites ? 'default' : 'outline'"
              size="sm"
              @click="templateStore.onlyFavorites = !templateStore.onlyFavorites"
              class="rounded-xl gap-1.5"
            >
              <Heart class="h-3.5 w-3.5" :class="templateStore.onlyFavorites ? 'fill-current' : ''" />
              {{ t('filter.onlyFavorites') }} ({{ templateStore.favoriteIds.length }})
            </Button>

            <!-- 重置按钮 -->
            <Button
              variant="ghost"
              size="sm"
              @click="templateStore.resetFilters()"
              class="rounded-xl gap-1.5 text-muted-foreground"
            >
              <RotateCcw class="h-3.5 w-3.5" />
              {{ t('filter.reset') }}
            </Button>
          </div>
        </div>

        <!-- 网页分类筛选胶囊 -->
        <div class="space-y-2">
          <div class="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Layers class="h-3.5 w-3.5 text-primary" />
            <span>{{ t('filter.categoryLabel') }}</span>
          </div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="cat in templateStore.availableCategories"
              :key="cat"
              type="button"
              @click="templateStore.selectedCategory = cat"
              class="rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer"
              :class="
                templateStore.selectedCategory === cat
                  ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/25'
                  : 'bg-secondary/70 text-secondary-foreground hover:bg-secondary'
              "
              :data-testid="`category-pill-${cat}`"
            >
              {{ t(`filter.categories.${cat}`) }}
            </button>
          </div>
        </div>

        <!-- 适用行业筛选胶囊 -->
        <div class="space-y-2">
          <div class="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Building2 class="h-3.5 w-3.5 text-violet-500" />
            <span>{{ t('filter.industryLabel') }}</span>
          </div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="ind in templateStore.availableIndustries"
              :key="ind"
              type="button"
              @click="templateStore.selectedIndustry = ind"
              class="rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer"
              :class="
                templateStore.selectedIndustry === ind
                  ? 'border-violet-500 bg-violet-500/15 text-violet-600 dark:text-violet-300 font-semibold'
                  : 'border-border bg-background/60 text-muted-foreground hover:border-foreground/30 hover:text-foreground'
              "
              :data-testid="`industry-pill-${ind}`"
            >
              {{ t(`filter.industries.${ind}`) }}
            </button>
          </div>
        </div>
      </div>

      <!-- 模版网格列表（带过渡动画，每页最多展示 9 套模版） -->
      <TransitionGroup
        v-if="templateStore.paginatedTemplates.length > 0"
        name="template-list"
        tag="div"
        class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <TemplateCard
          v-for="tpl in templateStore.paginatedTemplates"
          :key="tpl.id"
          :template="tpl"
          @open-prompt="openPromptModal"
        />
      </TransitionGroup>

      <!-- 空状态引导 -->
      <div
        v-else
        class="rounded-3xl border border-dashed border-border bg-muted/30 px-6 py-16 text-center space-y-4"
      >
        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Search class="h-6 w-6" />
        </div>
        <h3 class="text-lg font-bold">{{ t('filter.emptyTitle') }}</h3>
        <p class="mx-auto max-w-md text-sm text-muted-foreground">
          {{ t('filter.emptyDesc') }}
        </p>
        <Button variant="outline" @click="templateStore.resetFilters()">
          {{ t('filter.reset') }}
        </Button>
      </div>

      <!-- 分页导航栏（每页显示 9 个模版） -->
      <div
        v-if="templateStore.filteredTemplates.length > 0"
        class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-border/50"
        data-testid="gallery-pagination"
      >
        <div class="text-xs font-medium text-muted-foreground">
          {{
            t('filter.pagination.summary', {
              page: templateStore.currentPage,
              total: templateStore.totalPages,
              size: templateStore.pageSize,
            })
          }}
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            :disabled="templateStore.currentPage <= 1"
            @click="handlePageChange(templateStore.currentPage - 1)"
            class="rounded-xl gap-1"
            data-testid="page-prev"
          >
            <ChevronLeft class="h-3.5 w-3.5" />
            <span>{{ t('filter.pagination.prev') }}</span>
          </Button>

          <button
            v-for="p in templateStore.totalPages"
            :key="p"
            type="button"
            @click="handlePageChange(p)"
            class="h-8 min-w-8 rounded-xl px-2.5 text-xs font-bold transition-all cursor-pointer"
            :class="
              templateStore.currentPage === p
                ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/25'
                : 'border border-border bg-background/70 text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            "
            :data-testid="`page-btn-${p}`"
          >
            {{ p }}
          </button>

          <Button
            variant="outline"
            size="sm"
            :disabled="templateStore.currentPage >= templateStore.totalPages"
            @click="handlePageChange(templateStore.currentPage + 1)"
            class="rounded-xl gap-1"
            data-testid="page-next"
          >
            <span>{{ t('filter.pagination.next') }}</span>
            <ChevronRight class="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </section>

    <!-- ==================== 3. 三步提示词复刻工作流 ==================== -->
    <section id="workflow" class="border-y border-border/60 bg-muted/30 py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div class="text-center space-y-2.5 max-w-2xl mx-auto">
          <Badge variant="outline" class="px-3 py-1">
            <Sparkles class="h-3.5 w-3.5 text-primary" />
            {{ t('workflow.badge') }}
          </Badge>
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {{ t('workflow.title') }}
          </h2>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          <div
            v-for="idx in [0, 1, 2]"
            :key="idx"
            class="rounded-2xl border border-border/70 bg-card/85 p-6 space-y-3 shadow-xs hover:border-primary/40 transition-colors"
          >
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/15 to-violet-500/20 text-primary font-black">
              0{{ idx + 1 }}
            </div>
            <h3 class="text-base font-bold">{{ t(`workflow.steps.${idx}.title`) }}</h3>
            <p class="text-sm text-muted-foreground leading-relaxed">
              {{ t(`workflow.steps.${idx}.desc`) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 4. 联系作者定制更多模版横幅 ==================== -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div
        class="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-cyan-500/10 p-8 md:p-12"
      >
        <div class="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div class="space-y-3 max-w-2xl">
            <Badge class="bg-primary/15 text-primary border-primary/20">
              <Mail class="h-3.5 w-3.5" />
              {{ t('contact.badge') }}
            </Badge>
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {{ t('contact.title') }}
            </h2>
            <p class="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {{ t('contact.subtitle') }}
            </p>
            <p class="text-xs text-muted-foreground">
              {{ t('contact.emailLabel') }}：<span class="font-mono font-semibold text-foreground">{{ SITE_CONFIG.contactEmail }}</span>
            </p>
          </div>

          <div class="flex flex-wrap gap-3 shrink-0">
            <Button size="lg" as-child class="rounded-full">
              <a :href="`mailto:${SITE_CONFIG.contactEmail}?subject=Candy%20Page%20Custom%20Template`">
                <Mail class="h-4 w-4" />
                {{ t('contact.sendEmail') }}
              </a>
            </Button>
            <Button size="lg" variant="outline" @click="handleCopyEmail" class="rounded-full">
              <Check v-if="emailCopied" class="h-4 w-4 text-emerald-500" />
              <Copy v-else class="h-4 w-4" />
              {{ t('contact.copyEmail') }}
            </Button>
          </div>
        </div>
      </div>
    </section>

    <!-- 提示词快捷弹窗 -->
    <PromptModal v-model:open="promptModalOpen" :template="activePromptTemplate" />
  </div>
</template>
