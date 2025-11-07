<template>
  <div class="task-form">
    <h2>{{ isEdit ? "编辑任务" : "创建新任务" }}</h2>

    <form @submit.prevent="saveTask">
      <div>
        <label>任务标题：</label>
        <input v-model="form.title" placeholder="请输入任务标题" />
      </div>

      <div>
        <label>任务描述：</label>
        <textarea v-model="form.description" placeholder="请输入任务描述"></textarea>
      </div>

      <button type="submit">
        {{ isEdit ? "更新任务" : "创建任务" }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted ,computed} from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "@/api";
import emitter from "@/utils/emitter";

const route = useRoute();
const router = useRouter();

const isEdit = computed(()=> !!route.params.id); // 是否编辑模式

const form = ref({
  title: "",
  description: "",
});

onMounted(async () => {
  if (isEdit.value) {
    emitter.emit("show-loading");
    try {
      const res = await api.task.getTaskDetail(route.params.id);
      form.value = res.date;
    } catch (err) {
      emitter.emit("show-message", { type: "error", text: "加载任务失败" });
    } finally {
      emitter.emit("hide-loading");
    }
  }
});

async function saveTask() {
  emitter.emit("show-loading");
  try {
    if (isEdit.value) {
      await api.task.updateTask(route.params.id, form.value);
      emitter.emit("show-message", { type: "success", text: "任务已更新" });
    } else {
      await api.task.createTask(form.value);
      emitter.emit("show-message", { type: "success", text: "任务已创建" });
    }
    router.push("/tasks"); // 跳回任务列表
  } catch (err) {
    emitter.emit("show-message", { type: "error", text: "保存失败" });
  } finally {
    emitter.emit("hide-loading");
  }
}
</script>

<style scoped>
.task-form {
  max-width: 500px;
  margin: 30px auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
label {
  display: block;
  margin-bottom: 5px;
}
input,
textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
button {
  padding: 8px 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 6px;
}
</style>