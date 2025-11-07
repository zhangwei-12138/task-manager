import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path' // Node.js 内置模块，无需额外安装

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src') // 关键：将 @ 指向 src 目录
    }
  }
})
