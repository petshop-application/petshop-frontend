<template>
  <div v-if="show" class="modal-overlay" @click="close">
    <div class="modal-content" @click.stop>
      <h2>{{ isEdit ? 'Editar Client' : 'Adicionar Novo Client' }}</h2>
      <form @submit.prevent="saveClient">
        <div class="form-group">
          <label for="name">Nome</label>
          <input v-model="clientData.name" type="text" id="name" required placeholder="Digite o nome" />
        </div>
        <div class="form-group">
          <label for="cpf">CPF</label>
          <input
            v-model="clientData.cpf"
            type="text"
            id="cpf"
            required
            placeholder="123.456.789-00"
            maxlength="14"
            @input="formatCpfValue"
          />
        </div>
        <div class="form-group">
          <label for="perfil">Perfil</label>
          <select v-model="clientData.perfil" id="perfil" required>
            <option value="client">Cliente</option>
            <option value="admin">Administrador</option>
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
import { ref, watch } from 'vue';
import { formatCpf } from '../utils/formatUtils';

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  client: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(['close', 'save']);

const clientData = ref({
  name: '',
  cpf: '',
  perfil: 'client',
});

const isEdit = ref(false);

// Atualiza dados se for edição
watch(
  () => props.client,
  (newClient) => {
    clientData.value = {
      ...newClient,
      cpf: newClient.cpf ? formatCpf(newClient.cpf) : '',
    };
    isEdit.value = !!newClient.id;
  },
  { immediate: true }
);

const formatCpfValue = () => {
  clientData.value.cpf = formatCpf(clientData.value.cpf);
};

const close = () => {
  emit('close');
};

const saveClient = () => {
  if (clientData.value.name && clientData.value.cpf && clientData.value.perfil) {
    // Emite apenas os números do CPF
    const dataToEmit = {
      ...clientData.value,
      cpf: clientData.value.cpf.replace(/\D/g, ''), // Remove non-digits
    };
    emit('save', dataToEmit);
  } else {
    alert('Preencha todos os campos!');
  }
};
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

.form-group select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12"><path fill="%23000" d="M6 9L2 5h8z"/></svg>');
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 12px;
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