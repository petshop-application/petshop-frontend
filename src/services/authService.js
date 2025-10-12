import api from './api';

const API_URL_LOGIN = '/auth/login';
const API_URL_ME = '/auth/me';

export const authLogin = async (credentials) => {
    const response = await api.post(API_URL_LOGIN, credentials);
    return response.data;
};

export const authMe = async () => {
    const response = await api.get(API_URL_ME, {
    });
    return response.data;
}