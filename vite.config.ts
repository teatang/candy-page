import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

/**
 * Vite 构建配置
 * 集成 Vue 3 插件、Tailwind CSS v4 插件，配置 @ 路径别名，并支持通过 VITE_BASE_PATH 环境变量适配 GitHub Pages 子路径部署
 */
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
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
