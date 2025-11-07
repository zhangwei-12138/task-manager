<template>
  <div v-if="visible" class="loading-overlay">
    <div class="spinner"></div>
  </div>
</template>
<script setup>
const visible = ref(false);

const show = () => {
  visible.value = true;
}

const hide = () => {
  visible.value = false;
}

onMounted(() => {
  emitter.on('showLoading', show);
  emitter.on('hideLoading', hide);
});

onUnmounted(() => {
  emitter.off('showLoading', show);
  emitter.off('hideLoading', hide);
});

</script>

<style scoped>
.loading-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.2);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9998;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>