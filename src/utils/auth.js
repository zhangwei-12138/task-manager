// src/utils/auth.js

const TOKEN_KEY = 'app_token' // 存在本地的 key 名称

// ✅ 保存 token 到浏览器
export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

// ✅ 从浏览器取出 token
export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

// ✅ 删除 token（登出时使用）
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY)
}