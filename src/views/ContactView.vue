<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { ArrowLeft, Check, Copy, Mail, Sparkles } from 'lucide-vue-next'
import { SITE_CONFIG } from '@/config/site'
import { copyToClipboard } from '@/lib/utils'
import { useAppStore } from '@/stores/app'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

/**
 * 作者联系与定制页面
 * 展示作者联系邮箱，方便需要更多网页模版的用户快速联络
 */
const { t } = useI18n()
const appStore = useAppStore()
const copied = ref(false)

const handleCopy = async () => {
  const ok = await copyToClipboard(SITE_CONFIG.contactEmail)
  if (ok) {
    copied.value = true
    appStore.showToast(t('contact.emailCopied', { email: SITE_CONFIG.contactEmail }), 'success')
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
    <div>
      <Button variant="ghost" size="sm" as-child class="rounded-xl">
        <RouterLink to="/">
          <ArrowLeft class="h-4 w-4" />
          {{ t('preview.backToGallery') }}
        </RouterLink>
      </Button>
    </div>

    <Card class="overflow-hidden border-primary/25 shadow-xl">
      <div class="h-2 w-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500" />
      <CardHeader class="space-y-3 pt-8 px-6 sm:px-10">
        <Badge class="w-fit gap-1.5">
          <Sparkles class="h-3.5 w-3.5" />
          {{ t('contact.badge') }}
        </Badge>
        <CardTitle class="text-2xl sm:text-4xl font-extrabold">
          {{ t('contact.title') }}
        </CardTitle>
        <p class="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {{ t('contact.subtitle') }}
        </p>
      </CardHeader>

      <CardContent class="px-6 sm:px-10 pb-10 space-y-6">
        <div
          class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-border bg-muted/40 p-5"
        >
          <div class="space-y-1">
            <div class="text-xs font-medium text-muted-foreground">
              {{ t('contact.emailLabel') }}
            </div>
            <div class="text-lg sm:text-xl font-mono font-bold text-primary">
              {{ SITE_CONFIG.contactEmail }}
            </div>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <Button as-child class="rounded-xl">
              <a :href="`mailto:${SITE_CONFIG.contactEmail}?subject=Candy%20Page%20Template%20Inquiry`">
                <Mail class="h-4 w-4" />
                {{ t('contact.sendEmail') }}
              </a>
            </Button>
            <Button variant="outline" @click="handleCopy" class="rounded-xl">
              <Check v-if="copied" class="h-4 w-4 text-emerald-500" />
              <Copy v-else class="h-4 w-4" />
              {{ t('contact.copyEmail') }}
            </Button>
          </div>
        </div>

        <p class="text-xs sm:text-sm text-muted-foreground">
          {{ t('contact.responseNote') }}
        </p>
      </CardContent>
    </Card>
  </div>
</template>
