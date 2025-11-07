<template>
  <div class="task-detail">
    <h2>任务详情</h2>

    <div v-if="loading" class="loading">加载中...</div>

    <div v-else-if="task">
      <p><strong>ID：</strong>{{ task.id }}</p>
      <p><strong>标题：</strong>{{ task.title }}</p>
      <p><strong>描述：</strong>{{ task.description }}</p>
      <p><strong>状态：</strong>{{ task.done ? "已完成" : "未完成" }}</p>

      <div class="actions">
        <button @click="goEdit">✏️ 编辑</button>
        <button @click="confirmDelete">🗑 删除</button>
      </div>
    </div>

    <div v-else>
      <p>未找到任务。</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "@/api";
import emitter from "@/utils/emitter";

const route = useRoute();
const router = useRouter();

const task = ref(null);
const loading = ref(true);

async function fetchTask() {
  try {
    emitter.emit("show-loading");
    const res = await api.task.getTaskDetail(route.params.id);
    task.value = res.data;
  } catch (err) {
    emitter.emit("show-message", { type: "error", text: "加载任务失败" });
  } finally {
    emitter.emit("hide-loading");
    loading.value = false;
  }
}

function goEdit() {
  router.push(`/tasks/edit/${task.value.id}`);
}

async function confirmDelete() {
  emitter.emit("shou-confirm","确定删除此项任务",async(confirm)=>{
    if (!confirm) return;

    try {
      emitter.emit("show-loading");
      await api.task.deleteTask(task.value.id);
      emitter.emit("show-message", { type: "success", text: "任务已删除" });
      router.push("/tasks");
    } catch (err) {
      emitter.emit("show-message", { type: "error", text: "删除失败" });
    } finally {
      emitter.emit("hide-loading");
    }
  })
}

onMounted(fetchTask);
</script>

<style scoped>
.task-detail {
  padding: 1rem;
}
.actions button {
  margin-right: 8px;
}
.loading {
  color: gray;
}
</style>