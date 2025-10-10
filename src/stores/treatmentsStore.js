import { defineStore } from 'pinia';
import { ref } from 'vue';
import { getTreatments, addTreatment, editTreatment, deleteTreatment } from '../services/treatmentsService';

export const useTreatmentsStore = defineStore('treatments', () => {
    const treatments = ref([]);

    // Carregar atendimentos do backend
    const loadTreatments = async () => {
        try {
            treatments.value = await getTreatments();
        } catch (error) {
            console.error('Erro ao carregar atendimentos:', error);
            alert('Falha ao carregar atendimentos do backend.');
        }
    };

    // Adicionar atendimento
    const add = async (novoTreatment) => {
        try {
            await addTreatment(novoTreatment);
            alert('Atendimento adicionado com sucesso!');
        } catch (error) {
            console.error('Erro ao adicionar atendimento:', error);
            alert('Falha ao adicionar atendimento.');
        }
    };

    // Editar atendimento
    const edit = async (id, updatedTreatment) => {
        try {
            const treatment = await editTreatment(id, updatedTreatment);
            const index = treatments.value.findIndex((t) => t.id === id);
            if (index !== -1) {
                treatments.value[index] = treatment;
            }
            alert('Atendimento editado com sucesso!');
        } catch (error) {
            console.error('Erro ao editar atendimento:', error);
            alert('Falha ao editar atendimento.');
        }
    };

    // Remover atendimento
    const remove = async (id) => {
        try {
            await deleteTreatment(id);
            treatments.value = treatments.value.filter((t) => t.id !== id);
        } catch (error) {
            console.error('Erro ao remover atendimento:', error);
            alert('Falha ao remover atendimento.');
        }
    };

    const reset = () => {
        treatments.value = [];
    };

    return { treatments, loadTreatments, add, edit, remove, reset };
});