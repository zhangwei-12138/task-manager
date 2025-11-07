// src/router/guard.js
import { useUserStore } from "@/stores/user";
import emitter from "@/utils/emitter";

export function setupRouterGuard(router) {
  router.beforeEach((to, from, next) => {
    const userStore = useUserStore();
    const token = userStore.token;

    // 如果去的是登录页，直接通过
    if (to.path === "/login") {
      next();
      return;
    }

    // 如果没有 token，则跳转到登录页
    if (!token) {
      emitter.emit("show-message", {
        type: "error",
        text: "请先登录！",
      });
      next("/login");
      return;
    }

    next();
  });
}