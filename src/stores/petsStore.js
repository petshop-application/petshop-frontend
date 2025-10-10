import { defineStore } from 'pinia';
import { ref } from 'vue';
import { getPets, addPet, editPet, deletePet, getBreeds } from '../services/petsService';

export const usePetsStore = defineStore('pets', () => {
    const pets = ref([]);
    const breeds = ref([]);

    // Carregar pets do backend
    const loadPets = async () => {
        try {
            pets.value = await getPets();
        } catch (error) {
            console.error('Erro ao carregar pets:', error);
            alert('Falha ao carregar pets do backend.');
        }
    };

    // Carregar raças do backend
    const loadBreeds = async () => {
        try {
            breeds.value = await getBreeds();
        } catch (error) {
            console.error('Erro ao carregar raças:', error);
            alert('Falha ao carregar raças do backend.');
        }
    };

    // Adicionar pet
    const add = async (novoPet) => {
        try {
            await addPet(novoPet);
            alert('Pet adicionado com sucesso!');
        } catch (error) {
            console.error('Erro ao adicionar pet:', error);
            alert('Falha ao adicionar pet.');
        }
    };

    // Editar pet
    const edit = async (id, updatedPet) => {
        try {
            const pet = await editPet(id, updatedPet);
            const index = pets.value.findIndex((p) => p.id === id);
            if (index !== -1) {
                pets.value[index] = pet;
            }
            alert('Pet editado com sucesso!');
        } catch (error) {
            console.error('Erro ao editar pet:', error);
            alert('Falha ao editar pet.');
        }
    };

    // Remover pet
    const remove = async (id) => {
        try {
            await deletePet(id);
            pets.value = pets.value.filter((p) => p.id !== id);
            alert('Pet removido com sucesso!');
        } catch (error) {
            console.error('Erro ao remover pet:', error);
            alert('Falha ao remover pet.');
        }
    };

    const reset = () => {
        pets.value = [];
        breeds.value = [];
    };

    return { pets, breeds, loadPets, loadBreeds, add, edit, remove, reset };
});