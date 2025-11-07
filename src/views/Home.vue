<template>
  <div class="home-page flex flex-col items-center justify-center min-h-screen bg-gray-50">
    <div class="card bg-white shadow-md rounded-2xl p-8 w-96 text-center">
      <h1 class="text-2xl font-bold mb-4">欢迎回来！</h1>

      <p class="text-gray-700 mb-6">
        当前登录用户：<span class="font-semibold">{{ userStore.user?.username || '未知' }}</span>
      </p>

      <button
        @click="handleLogout"
        class="bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition"
      >
        退出登录
      </button>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '@/store/user'
import { useRouter } from 'vue-router'
import emitter from '@/utils/emitter'

const userStore = useUserStore()
const router = useRouter()

const handleLogout = async () => {
  try {
    await userStore.logout()
    emitter.emit('message', { type: 'success', text: '已退出登录' })
    router.push('/login')
  } catch (error) {
    emitter.emit('message', { type: 'error', text: '退出登录失败' })
  }
}
</script>

<style scoped>
.home-page {
  background: linear-gradient(180deg, #f1f8e9, #fff);
}
</style>