import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL + '/treatments';

// Obter todos os atendimentos
export const getTreatments = async () => {
    const response = await axios.get(API_URL);
    // Mapeia os dados para extrair petName e simplificar a estrutura
    return response.data.map(treatment => ({
        id: treatment.id,
        clientId: treatment.Pet.clientId,
        petId: treatment.Pet.id,
        petName: treatment.Pet.name,
        description: treatment.description,
        date: treatment.date.split('T')[0], // Formata para YYYY-MM-DD
        cost: parseFloat(treatment.cost).toFixed(2),
    }));
};

// Adicionar um novo atendimento
export const addTreatment = async (novoTreatment) => {
    const response = await axios.post(API_URL, {
        petId: novoTreatment.petId,
        description: novoTreatment.description,
        date: novoTreatment.date,
        cost: novoTreatment.cost,
    });
    // Mapeia a resposta para o formato esperado
    const treatment = response.data;
    return treatment;
};

// Editar um atendimento
export const editTreatment = async (id, updatedTreatment) => {
    const response = await axios.put(`${API_URL}/${id}`, {
        petId: updatedTreatment.petId,
        description: updatedTreatment.description,
        date: updatedTreatment.date,
        cost: updatedTreatment.cost,
    });
    const treatment = response.data;
    return {
        id: treatment.id,
        clientId: treatment.Pet.clientId,
        clientName: treatment.clientName || 'Unknown',
        petId: treatment.Pet.id,
        petName: treatment.petName,
        description: treatment.description,
        date: treatment.date.split('T')[0],
        cost: parseFloat(treatment.cost).toFixed(2),
    };
};

// Remover um atendimento
export const deleteTreatment = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};