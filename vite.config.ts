import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

/**
 * 规范化部署基础路径，确保始终以 "/" 结尾
 * 绑定自定义域名（如 cp.tbf1211.xx.kg）时为 "/"，默认项目路径时为 "/candy-page/"
 */
function resolveBasePath(): string {
  const raw = process.env.VITE_BASE_PATH?.trim()
  if (!raw || raw === '/') return '/'
  return raw.endsWith('/') ? raw : `${raw}/`
}

/**
 * Vite 构建配置
 * 集成 Vue 3 插件、Tailwind CSS v4 插件，配置 @ 路径别名与动态基础路径
 */
export default defineConfig({
  base: resolveBasePath(),
  plugins: [
    vue(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
