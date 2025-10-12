import api from './api';

const API_URL = '/clients';

// Obter todos os clientes
export const getClients = async () => {
    const response = await api.get(API_URL);
    return response.data;
};

// Adicionar um novo cliente
export const addClient = async (novoCliente) => {
    const response = await api.post(API_URL, novoCliente);
    const client = {
        ...response.data,
        createdAt: new Date(response.data.createdAt).toLocaleString('pt-BR', {
            dateStyle: 'short',
            timeStyle: 'short'
        })
    };

    return client;
};

// Editar um cliente
export const editClient = async (id, updatedCliente) => {
    const response = await api.put(`${API_URL}/${id}`, updatedCliente);
    return response.data;
};

// Remover um cliente
export const deleteClient = async (id) => {
    const response = await api.delete(`${API_URL}/${id}`);
    return response.data;
};