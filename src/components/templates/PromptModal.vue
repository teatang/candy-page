<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import { Check, Copy, Eye, Palette, Sparkles } from 'lucide-vue-next'
import type { WebTemplate } from '@/types/template'
import { copyToClipboard } from '@/lib/utils'
import { useAppStore } from '@/stores/app'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

/**
 * 模版 AI 提示词快捷弹窗组件
 * 展示模版的设计理念、色板与可一键复制的双语 AI 生成提示词
 */
const props = defineProps<{
  open: boolean
  template: WebTemplate | null
}>()

const emit = defineEmits<{
  (e: 'update:open', value: boolean): void
}>()

const { t } = useI18n()
const appStore = useAppStore()
const promptLang = ref<'zh' | 'en'>(appStore.isZh ? 'zh' : 'en')
const copied = ref(false)

watch(
  () => appStore.isZh,
  (val) => {
    promptLang.value = val ? 'zh' : 'en'
  },
)

const langKey = computed(() => (appStore.isZh ? 'zh' : 'en'))

const handleCopyPrompt = async () => {
  if (!props.template) return
  const text = props.template.prompt.fullPrompt[promptLang.value]
  const ok = await copyToClipboard(text)
  if (ok) {
    copied.value = true
    appStore.showToast(
      t('card.promptCopied', { name: props.template.name[langKey.value] }),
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
  <Dialog :open="open" @update:open="emit('update:open', $event)">
    <DialogContent v-if="template" class="max-h-[88vh] overflow-y-auto">
      <div class="space-y-4">
        <div class="flex flex-wrap items-center gap-2 pr-8">
          <Badge class="gap-1">
            <Sparkles class="h-3 w-3" />
            {{ t('preview.promptPanelTitle') }}
          </Badge>
          <Badge variant="outline">{{ template.styleName[langKey] }}</Badge>
        </div>

        <div>
          <DialogTitle class="text-xl">{{ template.name[langKey] }}</DialogTitle>
          <DialogDescription class="mt-1">
            {{ t('preview.promptPanelSubtitle') }}
          </DialogDescription>
          <div class="mt-2.5 flex flex-wrap gap-1.5">
            <Badge
              v-for="(sub, idx) in template.pages"
              :key="sub.id"
              variant="secondary"
              class="text-[11px]"
            >
              0{{ idx + 1 }} · {{ sub.label[langKey] }}
            </Badge>
          </div>
        </div>

        <!-- 色板与设计理念 -->
        <div class="grid gap-3 sm:grid-cols-2">
          <div class="rounded-xl border border-border bg-muted/40 p-3.5 space-y-2">
            <div class="flex items-center gap-1.5 text-xs font-semibold">
              <Palette class="h-3.5 w-3.5 text-primary" />
              {{ t('preview.colorPalette') }}
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="hex in template.prompt.colorPalette"
                :key="hex"
                type="button"
                @click="handleCopyHex(hex)"
                class="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-mono hover:border-primary cursor-pointer"
              >
                <span class="h-3 w-3 rounded-full" :style="{ backgroundColor: hex }" />
                {{ hex }}
              </button>
            </div>
          </div>

          <div class="rounded-xl border border-border bg-muted/40 p-3.5 space-y-1.5">
            <div class="text-xs font-semibold">{{ t('preview.designPhilosophy') }}</div>
            <p class="text-xs text-muted-foreground leading-relaxed">
              {{ template.prompt.designPhilosophy[langKey] }}
            </p>
          </div>
        </div>

        <!-- Prompt 语言切换 + 文本展示 -->
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-muted-foreground">
              {{ t('preview.fullPromptLabel') }}
            </span>
            <div class="inline-flex rounded-lg border border-border bg-muted p-0.5 text-xs">
              <button
                type="button"
                @click="promptLang = 'zh'"
                class="rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer"
                :class="promptLang === 'zh' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground'"
              >
                中文 Prompt
              </button>
              <button
                type="button"
                @click="promptLang = 'en'"
                class="rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer"
                :class="promptLang === 'en' ? 'bg-background text-foreground shadow-xs' : 'text-muted-foreground'"
              >
                English Prompt
              </button>
            </div>
          </div>

          <pre class="whitespace-pre-wrap rounded-xl border border-border bg-muted/60 p-4 text-xs leading-relaxed text-foreground max-h-80 overflow-y-auto">{{ template.prompt.fullPrompt[promptLang] }}</pre>
        </div>

        <!-- 底部操作按钮 -->
        <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <Button variant="outline" as-child>
            <RouterLink :to="`/template/${template.id}`" @click="emit('update:open', false)">
              <Eye class="h-4 w-4" />
              {{ t('card.preview') }}
            </RouterLink>
          </Button>
          <Button @click="handleCopyPrompt">
            <Check v-if="copied" class="h-4 w-4" />
            <Copy v-else class="h-4 w-4" />
            {{ copied ? t('preview.copiedBtn') : t('preview.copyPromptBtn') }}
          </Button>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>
