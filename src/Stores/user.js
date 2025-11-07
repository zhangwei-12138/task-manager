import { defineStore } from "pinia";
import api from "@/api"; // 引入我们之前的 api 模块（里面有 user.js）
import { ref } from "vue";

export const useUserStore = defineStore("user", () => {
  // -----------------------------
  // 1️⃣ 定义用户相关的状态（state）
  // -----------------------------
  const userInfo = ref(null); // 存储用户资料（用户名、邮箱等）
  const accessToken = ref(localStorage.getItem("accessToken") || ""); // 短期令牌
  const refreshToken = ref(localStorage.getItem("refreshToken") || ""); // 长期令牌
  const isRefreshing = ref(false); // 当前是否正在刷新 token

  // -----------------------------
  // 2️⃣ 登录：获取 access + refresh token
  // -----------------------------
  async function login(data) {
    try {
      const res = await api.user.login(data);
      accessToken.value = res.access_token;
      refreshToken.value = res.refresh_token;
      userInfo.value = res.user || null;

      // 保存到本地存储（防止刷新丢失）
      localStorage.setItem("accessToken", res.access_token);
      localStorage.setItem("refreshToken", res.refresh_token);
    } catch (error) {
      throw error; // 让外部捕获（交给全局错误系统）
    }
  }

  // -----------------------------
  // 3️⃣ 刷新 Token：使用 refresh_token 换新 access_token
  // -----------------------------
  async function refreshAccessToken() {
    if (isRefreshing.value) {
      // 如果正在刷新，直接返回，避免多次请求
      return;
    }

    try {
      isRefreshing.value = true;

      const res = await api.user.refreshToken({
        refresh_token: refreshToken.value,
      });

      // 更新新的令牌
      accessToken.value = res.access_token;
      refreshToken.value = res.refresh_token;

      // 同步到本地
      localStorage.setItem("accessToken", res.access_token);
      localStorage.setItem("refreshToken", res.refresh_token);

      console.log("✅ Token 已刷新成功");
      return res.access_token;
    } catch (error) {
      console.error("❌ Token 刷新失败", error);
      logout(); // 清空所有状态
      throw error;
    } finally {
      isRefreshing.value = false;
    }
  }

  // -----------------------------
  // 4️⃣ 登出：清除所有登录信息
  // -----------------------------
  function logout() {
    accessToken.value = "";
    refreshToken.value = "";
    userInfo.value = null;
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }

  // -----------------------------
  // 5️⃣ 返回所有要暴露出去的内容
  // -----------------------------
  return {
    userInfo,
    accessToken,
    refreshToken,
    isRefreshing,
    login,
    refreshAccessToken,
    logout,
  };
});