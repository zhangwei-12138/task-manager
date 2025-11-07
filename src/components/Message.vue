<template>
    <div class="message-wrapper">
      <div v-for="msg in messages"
       :key="msg.id" 
       :class="['message', msg.type]"
       @click="removeMessage(msg.id)"
       >
        {{ msg.content }}
      </div>
    </div>
</template>
<script setup>
import { ref } from 'vue'
import emitter from '@/utils/emitter'

const messages = ref([]);
const showMessage = (msg) => {
    const id = Date.now();
    messages.value.push({id, ...msg});

    setTimeout(() => {
      messages.value = messages.value.filter(m => m.id !== id);
    }, 3000);
}

const removeMessage = (id) => {
  messages.value = messages.value.filter(m => m.id !== id);
}

onMounted(() => {
  emitter.on('showMessage', showMessage);
});

onUnmounted(() => {
  emitter.off('showMessage', showMessage);
});

</script>
<style scoped>
.message-wrapper {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
}

.message {
  background: #fff;
  border-radius: 8px;
  padding: 10px 16px;
  margin-bottom: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  font-size: 14px;
  transition: all 0.3s ease;
}

.message.success {
  border-left: 5px solid #4caf50;
}

.message.error {
  border-left: 5px solid #f44336;
}

.message.info {
  border-left: 5px solid #2196f3;
}
</style>
