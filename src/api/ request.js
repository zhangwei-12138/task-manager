import axios from "axios";
import { useUserStore } from "@/stores/user";
import emitter from "@/utils/emitter"; // 全局消息事件系统
import router from "@/router"; // 用于跳转登录页

// 创建 axios 实例
const service = axios.create({
  baseURL: "https://api.example.com", // ✅ 改成你的后端地址
  timeout: 10000, // 超时
});

// ==========================
// 1️⃣ 请求拦截器（发出请求前）
// ==========================
service.interceptors.request.use(
  (config) => {
    const userStore = useUserStore();

    // 如果有 accessToken，则带上 Authorization 头
    if (userStore.accessToken) {
      config.headers.Authorization = `Bearer ${userStore.accessToken}`;
    }

    // 发送 loading 事件（显示全局加载动画）
    emitter.emit("show-loading");

    return config;
  },
  (error) => {
    emitter.emit("hide-loading");
    return Promise.reject(error);
  }
);

// ==========================
// 2️⃣ 响应拦截器（收到响应后）
// ==========================
service.interceptors.response.use(
  (response) => {
    emitter.emit("hide-loading"); // 隐藏加载动画
    return response.data; // 只返回后端返回的数据部分
  },

  async (error) => {
    emitter.emit("hide-loading");

    const userStore = useUserStore();
    const { response, config } = error;

    // 如果没有响应（例如断网）
    if (!response) {
      emitter.emit("show-message", {
        type: "error",
        message: "网络连接失败，请检查网络",
      });
      return Promise.reject(error);
    }

    // 401：未授权（可能 access token 过期）
    if (response.status === 401 && userStore.refreshToken) {
      // 避免多次同时刷新
      if (!userStore.isRefreshing) {
        try {
          const newToken = await userStore.refreshAccessToken();

          // 🔁 更新请求头，重试上一个请求
          config.headers.Authorization = `Bearer ${newToken}`;
          return service(config);
        } catch (refreshError) {
          console.error("刷新 token 失败", refreshError);
          userStore.logout();
          router.push("/login");
          return Promise.reject(refreshError);
        }
      } else {
        // 若正在刷新，等待刷新完成后再请求
        await new Promise((resolve) => {
          const check = setInterval(() => {
            if (!userStore.isRefreshing) {
              clearInterval(check);
              resolve();
            }
          }, 300);
        });
        config.headers.Authorization = `Bearer ${userStore.accessToken}`;
        return service(config);
      }
    }

    // 其他错误（403, 404, 500...）
    const msg =
      response.data?.message ||
      {
        403: "无权限访问",
        404: "请求资源不存在",
        500: "服务器错误，请稍后重试",
      }[response.status] ||
      "未知错误";

    emitter.emit("show-message", {
      type: "error",
      message: msg,
    });

    return Promise.reject(error);
  }
);

// 导出 axios 实例
export default service;