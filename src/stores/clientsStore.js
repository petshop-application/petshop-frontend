import { defineStore } from 'pinia';
import { ref } from 'vue';
import { getClients, addClient, editClient, deleteClient } from '../services/clientsService';

export const useClientsStore = defineStore('clients', () => {
    const clients = ref([]);

    // Carregar clientes do backend
    const loadClients = async () => {
        try {
            const response = await getClients();
            clients.value = response.map(client => ({
                ...client,
                createdAt: new Date(client.createdAt).toLocaleString('pt-BR', {
                    dateStyle: 'short',
                    timeStyle: 'short'
                })
            }));
        } catch (error) {
            console.error('Erro ao carregar clientes:', error);
            alert('Falha ao carregar clientes do backend.');
        }
    };

    // Adicionar cliente
    const add = async (novoCliente) => {
        try {
            const client = await addClient(novoCliente);
            clients.value.push(client);
            alert('Cliente adicionado com sucesso!');
        } catch (error) {
            console.error('Erro ao adicionar cliente:', error);
            alert('Falha ao adicionar cliente.');
        }
    };

    // Editar cliente
    const edit = async (id, updatedCliente) => {
        try {
            const client = await editClient(id, updatedCliente);
            const index = clients.value.findIndex((c) => c.id === id);
            if (index !== -1) {
                clients.value[index] = client;
            }
            alert('Cliente editado com sucesso!');
        } catch (error) {
            console.error('Erro ao editar cliente:', error);
            alert('Falha ao editar cliente.');
        }
    };

    // Remover cliente
    const remove = async (id) => {
        try {
            await deleteClient(id);
            clients.value = clients.value.filter((c) => c.id !== id);
        } catch (error) {
            console.error('Erro ao remover cliente:', error);
            alert('Falha ao remover cliente.');
        }
    };

    const reset = () => {
        clients.value = [];
    };

    return { clients, loadClients, add, edit, remove, reset };
});