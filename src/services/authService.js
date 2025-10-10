import axios from 'axios';

const API_URL_LOGIN = import.meta.env.VITE_API_URL + '/auth/login';
const API_URL_ME = import.meta.env.VITE_API_URL + '/auth/me';

export const authLogin = async (credentials) => {
    const response = await axios.post(API_URL_LOGIN, credentials);
    return response.data;
};

export const authMe = async () => {
    const response = await axios.get(API_URL_ME, {
    });
    return response.data;
}