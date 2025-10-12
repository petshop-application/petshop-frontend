import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { useAuthStore } from './stores/authStore';
import './assets/css/global.css';

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);

// Restaurar sessão antes de montar
const authStore = useAuthStore();
authStore.restoreSession().then(() => {
    app.use(router);
    app.mount('#app');
});