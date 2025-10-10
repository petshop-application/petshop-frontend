<template>
  <div v-if="show" class="modal-overlay" @click="close">
    <div class="modal-content" @click.stop>
      <h2>{{ isEdit ? 'Editar Pet' : 'Adicionar Novo Pet' }}</h2>
      <form @submit.prevent="savePet">
        <div class="form-group">
          <label for="name">Nome</label>
          <input v-model="petData.name" type="text" id="name" required placeholder="Digite o nome do pet" />
        </div>
        <div class="form-group">
          <label for="birthday">Data de Nascimento</label>
          <input v-model="petData.birthday" type="date" id="birthday" required />
        </div>
        <div class="form-group">
          <label for="clientId">Cliente (Dono)</label>
          <select v-model="petData.clientId" id="clientId" required>
            <option value="" disabled>Selecione um cliente</option>
            <option v-for="cliente in clients" :key="cliente.id" :value="cliente.id">
              {{ cliente.nome }} CPF: {{ cliente.cpf }}
            </option>
          </select>
        </div>
        <div class="form-group">
          <label for="breedId">Raça (Breed)</label>
          <select v-model="petData.breedId" id="breedId" required>
            <option value="" disabled>Selecione uma raça</option>
            <option v-for="breed in breeds" :key="breed.id" :value="breed.id">
              {{ breed.name }}
            </option>
          </select>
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
import { ref, watch, onMounted, computed, onBeforeUnmount } from 'vue';
import { useClientsStore } from '../stores/clientsStore';
import { usePetsStore } from '../stores/petsStore';

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  pet: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(['close', 'save']);

const petData = ref({
  name: '',
  birthday: '',
  clientId: '',
  breedId: '',
});

const isEdit = ref(false);

const clientsStore = useClientsStore();
const petsStore = usePetsStore();

const clients = computed(() => clientsStore.clients);
const breeds = computed(() => petsStore.breeds);

onMounted(async () => {
  if (clients.value.length === 0) {
    await clientsStore.loadClients();
  }
  if (breeds.value.length === 0) {
    await petsStore.loadBreeds();
  }
});

// Atualiza dados se for edição
watch(
  () => props.pet,
  (newPet) => {
    petData.value = {
      name: newPet.name || '',
      birthday: newPet.birthday ? newPet.birthday.split('T')[0] : '',
      clientId: newPet.clientId || '',
      breedId: newPet.breedId || '',
    };
    isEdit.value = !!newPet.id;
  },
  { immediate: true }
);

const close = () => {
  emit('close');
};

const savePet = () => {
  if (petData.value.name && petData.value.birthday && petData.value.clientId && petData.value.breedId) {
    emit('save', petData.value);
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
.form-group select {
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
.form-group select:focus {
  border-color: var(--input-focus);
  box-shadow: 0 0 0 2px var(--input-focus);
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