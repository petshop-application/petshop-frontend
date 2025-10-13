<template>
  <div class="clients-container">
    <Header />
    <main class="main-content">
      <h1>Clients</h1>
      <Table
          :columns="columns"
          :data="formattedClients"
          search-placeholder="Pesquisar por nome ou CPF..."
          @add="openModal"
          @edit="openModal"
          @delete="handleDelete"
      />
      <ClientModal
          :show="showModal"
          :client="selectedClient"
          @close="closeModal"
          @save="handleSave"
      />
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import Header from '../components/HeaderScreen.vue';
import Table from '../components/TableComponent.vue';
import ClientModal from '../components/ClientModal.vue';
import { useClientsStore } from '../stores/clientsStore';
import { formatCpf } from '../utils/formatUtils';

const clientsStore = useClientsStore();

const columns = [
  { key: 'name', label: 'Nome' },
  { key: 'cpf', label: 'CPF' },
  { key: 'createdAt', label: 'Data do Cadastro' },
];

const showModal = ref(false);
const selectedClient = ref({});

const formattedClients = computed(() => {
  return clientsStore.clients.map(client => ({
    ...client,
    cpf: formatCpf(client.cpf),
  }));
});

const openModal = (client = {}) => {
  selectedClient.value = client;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedClient.value = {};
};

const handleSave = async (clientData) => {
  if (selectedClient.value.id) {
    await clientsStore.edit(selectedClient.value.id, clientData);
  } else {
    await clientsStore.add(clientData);
  }
  closeModal();
};

const handleDelete = async (client) => {
  if (confirm(`Deseja remover o client ${client.name}?`)) {
    await clientsStore.remove(client.id);
    alert('Cliente removido com sucesso!');
  }
};

onMounted(async () => {
  await clientsStore.loadClients();
});

onBeforeUnmount(() => {
  clientsStore.reset();
});

</script>

<style scoped>
.clients-container {
  background-color: var(--primary);
  min-height: 100vh;
  padding-top: 80px;
}

.main-content {
  width: 1200px;
  margin: 0 auto;
  padding: 24px;
}

h1 {
  color: var(--text-primary);
  font-size: 32px;
  margin-bottom: 24px;
  text-align: center;
}

@media (max-width: 768px) {
  .clients-container {
    padding-top: 250px;
  }

  h1 {
    font-size: 24px;
  }

  .main-content {
    width: 100%;
    padding: 16px;
  }
}
</style>