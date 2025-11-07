import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import registerGlobalErrorHandler from './utils/errorHandler';
import { createPinia } from 'pinia';  
import router from "@/router";
import { setupRouterGuard } from "@/router/guard";    
    
setupRouterGuard(router);

if (import.meta.env.MODE === "development") {
  import("@/mock");
}

const app = createApp(App);
registerGlobalErrorHandler(app);
app.use(createPinia());
app.use(router);
app.mount('#app');
