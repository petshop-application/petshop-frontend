import { defineStore } from 'pinia';
import { ref } from 'vue';
import axios from 'axios';
import { authLogin, authMe } from '../services/authService';

export const useAuthStore = defineStore('auth', () => {
    const user = ref(null);
    const token = ref(localStorage.getItem('token') || null);

    async function restoreSession() {
        if (token.value) {
            try {
                axios.defaults.headers.common['Authorization'] = `Bearer ${token.value}`;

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
            axios.defaults.headers.common['Authorization'] = `Bearer ${loginData.token}`;
        } catch (error) {
            alert(error.response.data.message);
            throw new Error(error.response.data.message);
        }
    }

    function logout() {
        user.value = null;
        token.value = null;
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['Authorization'];
    }

    return { user, token, login, logout, restoreSession };
});