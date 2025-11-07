<template>
  <div class="task-list">
    <button @click="router.push('/tasks/new')">➕ 新建任务</button>
    <h1>任务列表</h1>

    <!-- 搜索框 -->
    <div class="search-bar">
      <input v-model="keyword" placeholder="搜索任务..." @keyup.enter="loadTasks" />
      <button @click="loadTasks">🔍 搜索</button>
    </div>

    <!-- 任务列表 -->
    <ul v-if="tasks.length">
      <li v-for="task in tasks" :key="task.id" @click="goDetail(task.id)">
        <h3>{{ task.title }}</h3>
        <p>{{ task.description }}</p>
        <button @click="router.push(`/tasks/${task.id}/edit`)">编辑</button>
      </li>
    </ul>

    <p v-else>暂无任务</p>

    <!-- 分页 -->
    <div class="pagination">
      <button :disabled="page === 1" @click="prevPage">上一页</button>
      <span>第 {{ page }} 页</span>
      <button :disabled="page === totalPages" @click="nextPage">下一页</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useTaskStore } from "@/store/task";
import { useRouter } from "vue-router";
const router = useRouter();

const taskStore = useTaskStore();
const page = ref(1);
const pageSize = ref(5);
const totalPages = ref(1);
const keyword = ref("");
const tasks = ref([])

onMounted(() => {
  taskStore.loadTasks();
});


async function loadTasks() {
  emitter.emit("show-loading");
  try {
    const res = await api.task.getTaskList({
      page: page.value,
      pageSize: pageSize.value,
      keyword: keyword.value,
    });

    // 假设服务器返回的数据格式如下
    // { data: [...], total: 20 }
    tasks.value = res.data.data || [];
    totalPages.value = Math.ceil((res.data.total || 0) / pageSize.value);
  } catch (err) {
    emitter.emit("show-message", { type: "error", text: "加载任务失败" });
  } finally {
    emitter.emit("hide-loading");
  }
}

function goDetail(id) {
  router.push(`/tasks/${id}`);
}

function prevPage() {
  if (page.value > 1) {
    page.value--;
    loadTasks();
  }
}

function nextPage() {
  if (page.value < totalPages.value) {
    page.value++;
    loadTasks();
  }
}
</script>
<style scoped>
.task-list {
  padding: 1.2rem;
}
.search-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 1rem;
}
.search-bar input {
  flex: 1;
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #ccc;
}
button {
  background: #3b82f6;
  color: #fff;
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  cursor: pointer;
}
.pagination {
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  gap: 10px;
}
.pagination button {
  background: #2563eb;
}
</style>