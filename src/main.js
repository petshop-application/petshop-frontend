import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import axios from 'axios';
import { useAuthStore } from './stores/authStore';
import './assets/css/global.css';

axios.defaults.baseURL = import.meta.env.VITE_API_URL;

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);

// Restaurar sessão antes de montar
const authStore = useAuthStore();
authStore.restoreSession().then(() => {
    app.use(router);
    app.mount('#app');
});