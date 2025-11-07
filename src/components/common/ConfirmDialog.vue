<template>
  <div v-if="visible" class="confirm-mask">
    <div class="confirm-box">
      <h3>提示</h3>
      <p>{{ message }}</p>

      <div class="buttons">
        <button class="cancel" @click="onCancel">取消</button>
        <button class="ok" @click="onOk">确定</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const visible = ref(false);
const message = ref("");
let resolver = null;

function open(msg) {
  message.value = msg;
  visible.value = true;
  return new Promise((resolve) => {
    resolver = resolve;
  });
}

function onOk() {
  visible.value = false;
  resolver && resolver(true);
}

function onCancel() {
  visible.value = false;
  resolver && resolver(false);
}

defineExpose({ open });
</script>

<style scoped>
.confirm-mask {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}

.confirm-box {
  background: white;
  border-radius: 12px;
  padding: 1.2rem;
  width: 280px;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}

.buttons {
  margin-top: 1rem;
  display: flex;
  justify-content: space-around;
}

button.ok {
  background-color: #3b82f6;
  color: white;
  border: none;
  padding: 6px 16px;
  border-radius: 6px;
}

button.cancel {
  background-color: #ccc;
  border: none;
  padding: 6px 16px;
  border-radius: 6px;
}
</style>