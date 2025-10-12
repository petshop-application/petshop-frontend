import { defineStore } from 'pinia';
import { ref } from 'vue';
import { authLogin, authMe } from '../services/authService';

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null);
    const token = ref(localStorage.getItem('token') || null);

    async function restoreSession() {
        if (token.value) {
            try {
                const userInfo = await authMe();
                user.value = userInfo;
            } catch {
                logout();
            }
        }
    }

    async function login(credentials) {
        try {
            const loginData = await authLogin(credentials);
            user.value = loginData.user;
            token.value = loginData.token;
            localStorage.setItem('token', loginData.token);
        } catch (error) {
            if (error?.response?.data?.message) {
                alert(error.response.data.message);
            } else {
                alert('Ocorreu um erro ao efetuar o login.');
            }
            throw new Error(error.response.data.message);
        }
    }

    function logout() {
        user.value = null;
        token.value = null;
        localStorage.removeItem('token');
    }

    return { user, token, login, logout, restoreSession };
});