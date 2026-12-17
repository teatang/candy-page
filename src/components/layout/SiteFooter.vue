<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Candy, Mail, Scale } from 'lucide-vue-next'
import { SITE_CONFIG } from '@/config/site'

/**
 * 站点页脚组件
 * 展示糖果网页简介、MIT 开源协议声明与作者联系邮箱
 */
const { t } = useI18n()
</script>

<template>
  <footer class="border-t border-border/70 bg-background/80 backdrop-blur-sm">
    <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div class="space-y-2 max-w-xl">
          <div class="flex items-center gap-2 font-bold text-base">
            <Candy class="h-5 w-5 text-primary" />
            <span>{{ t('brand.name') }} · {{ t('brand.enName') }}</span>
          </div>
          <p class="text-sm text-muted-foreground">
            {{ t('footer.description') }}
          </p>
        </div>

        <div class="flex flex-col items-start md:items-end gap-2 text-sm">
          <a
            :href="`mailto:${SITE_CONFIG.contactEmail}`"
            class="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Mail class="h-4 w-4 text-primary" />
            <span>{{ t('footer.contactPrefix') }} {{ SITE_CONFIG.contactEmail }}</span>
          </a>
          <div class="flex items-center gap-3 text-xs text-muted-foreground">
            <span class="inline-flex items-center gap-1">
              <Scale class="h-3.5 w-3.5" />
              {{ t('footer.licensePrefix') }} {{ SITE_CONFIG.license }} {{ t('footer.licenseSuffix') }}
            </span>
            <span>·</span>
            <span>
              {{ t('footer.copyright', { year: SITE_CONFIG.copyrightYear, author: SITE_CONFIG.author }) }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
