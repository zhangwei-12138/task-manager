<template>
  <div class="login-page flex flex-col items-center justify-center min-h-screen bg-gray-100">
    <div class="login-box bg-white shadow-xl rounded-2xl p-8 w-80">
      <h2 class="text-2xl font-bold mb-6 text-center">登录系统</h2>

      <!-- 用户名输入 -->
      <input
        v-model="username"
        type="text"
        placeholder="用户名"
        class="w-full mb-4 p-2 border rounded focus:outline-none focus:ring"
      />

      <!-- 密码输入 -->
      <input
        v-model="password"
        type="password"
        placeholder="密码"
        class="w-full mb-6 p-2 border rounded focus:outline-none focus:ring"
      />

      <!-- 登录按钮 -->
      <button
        @click="handleLogin"
        :disabled="loading"
        class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
      >
        <span v-if="!loading">登录</span>
        <span v-else>正在登录...</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'
import emitter from '@/utils/emitter'

const router = useRouter()
const userStore = useUserStore()

// 双向绑定表单数据
const username = ref('')
const password = ref('')
const loading = ref(false)

const handleLogin = async () => {
  if (!username.value || !password.value) {
    emitter.emit('message', { type: 'error', text: '请输入用户名和密码' })
    return
  }

  loading.value = true
  try {
    // 调用 Pinia 的 login 方法（它内部会请求 API）
    await userStore.login({
      username: username.value,
      password: password.value
    })

    emitter.emit('message', { type: 'success', text: '登录成功' })
    router.push('/') // 登录成功后跳转主页
  } catch (error) {
    emitter.emit('message', { type: 'error', text: error.message || '登录失败' })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  background: linear-gradient(180deg, #e3f2fd, #fff);
}
</style>