<template>
  <div>
    <router-view />
    <Message />
    <GlobalLoading />
    <ConfirmDialog ref="confirmDialog" />
  </div>
</template>
<script setup>
import Message from './components/Message.vue'
import GlobalLoading from './components/GlobalLoading.vue'
import ConfirmDialog from './components/common/ConfirmDialog.vue'
import emitter from './utils/emitter';

const confirmDialog = ref(null);
onMounted(()=>{
  emitter.on("show-confirm",async(msg,callback)=>{
    const result = await confirmDialog.value.open(msg);
    callback && callback(result);
  })
})
</script>
