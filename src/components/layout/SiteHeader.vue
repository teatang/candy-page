<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import { Candy, Heart, Languages, Mail, Menu, Moon, Sparkles, Sun, X } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'
import { useTemplateStore } from '@/stores/templates'
import { Button } from '@/components/ui/button'

/**
 * 站点顶部毛玻璃导航栏
 * 集成品牌 Logo、路由跳转、收藏计数、日夜模式切换与中英文 i18n 切换
 */
const { t } = useI18n()
const route = useRoute()
const appStore = useAppStore()
const templateStore = useTemplateStore()

const favoriteCount = computed(() => templateStore.favoriteIds.length)
const isHome = computed(() => route.name === 'home')
const mobileMenuOpen = ref(false)
</script>

<template>
  <header
    class="sticky top-0 z-40 w-full border-b border-border/60 bg-background/75 backdrop-blur-xl transition-colors duration-300"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- 品牌 Logo -->
      <RouterLink to="/" class="group flex items-center gap-2.5">
        <div
          class="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 text-white shadow-md shadow-pink-500/25 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6"
        >
          <Candy class="h-5 w-5" />
        </div>
        <div class="flex flex-col">
          <span class="text-base font-extrabold tracking-tight leading-none">
            {{ t('brand.name') }}
          </span>
          <span class="text-[10px] font-medium text-muted-foreground tracking-wider uppercase mt-0.5">
            Candy Page
          </span>
        </div>
      </RouterLink>

      <!-- 中部导航链接 -->
      <nav class="hidden md:flex items-center gap-1">
        <RouterLink
          to="/"
          class="rounded-lg px-3.5 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          :class="isHome ? 'text-primary font-semibold' : 'text-muted-foreground'"
        >
          {{ t('nav.home') }}
        </RouterLink>
        <RouterLink
          to="/#gallery"
          class="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          {{ t('nav.templates') }}
        </RouterLink>
        <RouterLink
          to="/#workflow"
          class="rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <span class="inline-flex items-center gap-1">
            <Sparkles class="h-3.5 w-3.5 text-primary" />
            {{ t('nav.prompts') }}
          </span>
        </RouterLink>
        <RouterLink
          to="/contact"
          class="rounded-lg px-3.5 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          :class="route.name === 'contact' ? 'text-primary font-semibold' : 'text-muted-foreground'"
        >
          <span class="inline-flex items-center gap-1">
            <Mail class="h-3.5 w-3.5" />
            {{ t('nav.contact') }}
          </span>
        </RouterLink>
      </nav>

      <!-- 右侧操作区：收藏、语言切换、日夜模式 -->
      <div class="flex items-center gap-2">
        <RouterLink
          to="/#gallery"
          @click="templateStore.onlyFavorites = !templateStore.onlyFavorites"
          class="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-secondary cursor-pointer"
          :class="templateStore.onlyFavorites ? 'border-pink-500/50 text-pink-500' : 'text-muted-foreground'"
          :title="t('nav.favorites')"
        >
          <Heart class="h-3.5 w-3.5" :class="favoriteCount > 0 ? 'fill-pink-500 text-pink-500' : ''" />
          <span>{{ favoriteCount }}</span>
        </RouterLink>

        <!-- 中英文 i18n 切换按钮 -->
        <Button
          variant="outline"
          size="sm"
          @click="appStore.toggleLocale()"
          :title="t('nav.toggleLang')"
          data-testid="locale-toggle"
          class="gap-1.5 rounded-full px-3"
        >
          <Languages class="h-3.5 w-3.5 text-primary" />
          <span class="text-xs font-semibold">{{ appStore.isZh ? 'EN' : '中文' }}</span>
        </Button>

        <!-- 日夜模式切换按钮 -->
        <Button
          variant="outline"
          size="icon"
          @click="appStore.toggleTheme()"
          :title="t('nav.toggleTheme')"
          data-testid="theme-toggle"
          class="rounded-full"
        >
          <Sun v-if="appStore.isDark" class="h-4 w-4 text-amber-400 transition-transform duration-300 rotate-0" />
          <Moon v-else class="h-4 w-4 text-indigo-500 transition-transform duration-300 rotate-0" />
        </Button>

        <!-- 移动端折叠菜单按钮 -->
        <Button
          variant="outline"
          size="icon"
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden rounded-full"
          aria-label="Toggle Menu"
          data-testid="mobile-menu-toggle"
        >
          <X v-if="mobileMenuOpen" class="h-4 w-4" />
          <Menu v-else class="h-4 w-4" />
        </Button>
      </div>
    </div>

    <!-- 移动端抽屉式导航 -->
    <div
      v-if="mobileMenuOpen"
      class="md:hidden border-t border-border/60 bg-background/95 px-4 py-3 space-y-1.5 backdrop-blur-xl"
    >
      <RouterLink
        to="/"
        @click="mobileMenuOpen = false"
        class="block rounded-xl px-3.5 py-2 text-sm font-medium hover:bg-accent"
        :class="isHome ? 'text-primary font-semibold bg-primary/5' : 'text-foreground'"
      >
        {{ t('nav.home') }}
      </RouterLink>
      <RouterLink
        to="/#gallery"
        @click="mobileMenuOpen = false"
        class="block rounded-xl px-3.5 py-2 text-sm font-medium text-foreground hover:bg-accent"
      >
        {{ t('nav.templates') }}
      </RouterLink>
      <RouterLink
        to="/#workflow"
        @click="mobileMenuOpen = false"
        class="block rounded-xl px-3.5 py-2 text-sm font-medium text-foreground hover:bg-accent"
      >
        {{ t('nav.prompts') }}
      </RouterLink>
      <RouterLink
        to="/contact"
        @click="mobileMenuOpen = false"
        class="block rounded-xl px-3.5 py-2 text-sm font-medium hover:bg-accent"
        :class="route.name === 'contact' ? 'text-primary font-semibold bg-primary/5' : 'text-foreground'"
      >
        {{ t('nav.contact') }}
      </RouterLink>
    </div>
  </header>
</template>
