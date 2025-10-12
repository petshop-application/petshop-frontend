import api from './api';

const PETS_URL = '/pets';
const BREEDS_URL = '/breeds';

// Obter todos os pets
export const getPets = async () => {
    const response = await api.get(PETS_URL);
    return response.data.map(pet => ({
        id: pet.id,
        name: pet.name,
        birthday: pet.birthday.split('T')[0], // Formata para YYYY-MM-DD
        clientId: pet.Client.id,
        clientName: pet.Client.name,
        breedId: pet.Breed.id,
        breedName: pet.Breed.description,
    }));
};

// Adicionar um novo pet
export const addPet = async (novoPet) => {
    const response = await api.post(PETS_URL, {
        name: novoPet.name,
        birthday: novoPet.birthday,
        clientId: novoPet.clientId,
        breedId: novoPet.breedId,
    });
    const pet = response.data;
    return pet;
};

// Editar um pet
export const editPet = async (id, updatedPet) => {
    const response = await api.put(`${PETS_URL}/${id}`, {
        name: updatedPet.name,
        birthday: updatedPet.birthday,
        clientId: updatedPet.clientId,
        breedId: updatedPet.breedId,
    });
    const pet = response.data;
    return pet;
};

// Remover um pet
export const deletePet = async (id) => {
    const response = await api.delete(`${PETS_URL}/${id}`);
    return response.data;
};

// Obter raças
export const getBreeds = async () => {
    const response = await api.get(BREEDS_URL);
    return response.data.map(breed => ({
        id: breed.id,
        name: breed.description,
    }));
};