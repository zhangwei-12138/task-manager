// src/store/task.js
import { defineStore } from "pinia";
import api from "@/api";
import { useMessage } from "naive-ui";

export const useTaskStore = defineStore("task", {
  state: () => ({
    tasks: [],
    loading: false,
  }),

  actions: {
    async loadTasks() {
      this.loading = true;
      try {
        const res = await api.task.getTaskList();
        this.tasks = res.data;
      } catch (error) {
        const message = useMessage();
        message.error("加载任务列表失败");
      } finally {
        this.loading = false;
      }
    },
  },
});