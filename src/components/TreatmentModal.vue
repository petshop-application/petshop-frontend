<template>
  <div v-if="show" class="modal-overlay" @click="close">
    <div class="modal-content" @click.stop>
      <h2>{{ isEdit ? 'Editar Atendimento' : 'Adicionar Novo Atendimento' }}</h2>
      <form @submit.prevent="saveTreatment">
        <div class="form-group">
          <label for="clientId">Cliente</label>
          <select v-model="treatmentData.clientId" id="clientId" required @change="updatePets">
            <option value="" disabled>Selecione um cliente</option>
            <option v-for="cliente in clients" :key="cliente.id" :value="cliente.id">
              {{ cliente.nome }} CPF: {{ cliente.cpf }}
            </option>
          </select>
        </div>
        <div class="form-group">
          <label for="petId">Pet</label>
          <select v-model="treatmentData.petId" id="petId" required :disabled="!treatmentData.clientId">
            <option value="" disabled>Selecione um pet</option>
            <option v-for="pet in filteredPets" :key="pet.id" :value="pet.id">
              {{ pet.name }} (Raça: {{ pet.breedName }})
            </option>
          </select>
        </div>
        <div class="form-group">
          <label for="description">Descrição</label>
          <textarea
            v-model="treatmentData.description"
            id="description"
            required
            placeholder="Descreva o atendimento (ex.: consulta, banho, tosa)"
            rows="4"
          ></textarea>
        </div>
        <div class="form-group">
          <label for="date">Data</label>
          <input v-model="treatmentData.date" type="date" id="date" required />
        </div>
        <div class="form-group">
          <label for="cost">Custo (R$)</label>
          <input
            v-model.number="treatmentData.cost"
            type="number"
            id="cost"
            required
            min="0"
            step="0.01"
            placeholder="Digite o custo"
          />
        </div>
        <div class="modal-actions">
          <button type="submit" class="save-button" :disabled="isEdit">Salvar</button>
          <button type="button" class="cancel-button" @click="close">Cancelar</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, onMounted, onBeforeUnmount } from 'vue';
import { useClientsStore } from '../stores/clientsStore';
import { usePetsStore } from '../stores/petsStore';

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  treatment: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(['close', 'save']);

const treatmentData = ref({
  clientId: '',
  petId: '',
  description: '',
  date: '',
  cost: null,
});

const isEdit = ref(false);

const clientsStore = useClientsStore();
const petsStore = usePetsStore();

const clients = computed(() => clientsStore.clients);
const pets = computed(() => petsStore.pets);

// Filtra pets com base no cliente selecionado
const filteredPets = computed(() => {
  if (!treatmentData.value.clientId) return [];
  return pets.value.filter((pet) => pet.clientId === treatmentData.value.clientId);
});

// Carrega clientes e pets ao montar
onMounted(async () => {
  if (clients.value.length === 0) {
    await clientsStore.loadClients();
  }
  if (pets.value.length === 0) {
    await petsStore.loadPets();
  }
});

// Atualiza dados se for edição
watch(
  () => props.treatment,
  (newTreatment) => {
    treatmentData.value = {
      clientId: newTreatment.clientId || '',
      petId: newTreatment.petId || '',
      description: newTreatment.description || '',
      date: newTreatment.date ? newTreatment.date.split('T')[0] : '',
      cost: newTreatment.cost ? parseFloat(newTreatment.cost) : null,
    };
    isEdit.value = !!newTreatment.id;
  },
  { immediate: true }
);

// Reseta petId quando cliente muda
const updatePets = () => {
  treatmentData.value.petId = '';
};

const close = () => {
  emit('close');
};

const saveTreatment = () => {
  if (
    treatmentData.value.clientId &&
    treatmentData.value.petId &&
    treatmentData.value.description &&
    treatmentData.value.date &&
    treatmentData.value.cost !== null
  ) {
    emit('save', treatmentData.value);
  } else {
    alert('Preencha todos os campos!');
  }
};

onBeforeUnmount(() => {
  clientsStore.reset();
  petsStore.reset();
});

</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background-color: var(--neutral-light);
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 4px 8px var(--shadow);
  width: 100%;
  max-width: 400px;
}

.modal-content h2 {
  color: var(--text-primary);
  font-size: 20px;
  margin-bottom: 16px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  max-width: 100%;
  padding: 10px;
  border: 1px solid var(--input-border);
  border-radius: 6px;
  background-color: #FFFFFF;
  color: var(--input-text);
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--input-focus);
  box-shadow: 0 0 0 2px var(--input-focus);
}

.form-group textarea {
  resize: vertical;
}

.modal-actions {
  display: flex;
  gap: 16px;
  justify-content: flex-end;
  margin-top: 24px;
}

.save-button {
  background-color: var(--accent);
  color: var(--button-text);
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.save-button:hover {
  background-color: var(--accent-hover);
}

.cancel-button {
  background-color: var(--neutral-gray);
  color: var(--text-primary);
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.cancel-button:hover {
  background-color: var(--accent-hover);
  color: var(--button-text);
}

@media (max-width: 480px) {
  .modal-content {
    padding: 16px;
    max-width: 90%;
  }

  .modal-actions {
    flex-direction: column;
    gap: 8px;
  }
}
</style>