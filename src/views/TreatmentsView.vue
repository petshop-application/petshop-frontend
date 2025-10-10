<template>
  <div class="treatments-container">
    <Header />
    <main class="main-content">
      <h1>Atendimentos</h1>
      <Table
        :columns="columns"
        :data="treatmentsStore.treatments"
        search-placeholder="Pesquisar por descrição ou pet..."
        @add="openModal"
        @edit="openModal"
        @delete="handleDelete"
      />
      <TreatmentModal
        :show="showModal"
        :treatment="selectedTreatment"
        @close="closeModal"
        @save="handleSave"
      />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import Header from '../components/HeaderScreen.vue';
import Table from '../components/TableComponent.vue';
import TreatmentModal from '../components/TreatmentModal.vue';
import { useTreatmentsStore } from '../stores/treatmentsStore';

const treatmentsStore = useTreatmentsStore();

const columns = [
  { key: 'petName', label: 'Pet' },
  { key: 'description', label: 'Descrição' },
  { key: 'date', label: 'Data' },
  { key: 'cost', label: 'Valor (R$)' },
];

const showModal = ref(false);
const selectedTreatment = ref({});

const openModal = (treatment = {}) => {
  selectedTreatment.value = treatment;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedTreatment.value = {};
};

const handleSave = async (treatmentData) => {
  if (selectedTreatment.value.id) {
    await treatmentsStore.edit(selectedTreatment.value.id, treatmentData);
  } else {
    await treatmentsStore.add(treatmentData);
    await treatmentsStore.loadTreatments();
  }
  closeModal();
};

const handleDelete = async (treatment) => {
  if (confirm(`Deseja remover o atendimento ${treatment.description}?`)) {
    await treatmentsStore.remove(treatment.id);
    alert('Atendimento removido com sucesso!');
  }
};

onMounted(async () => {
  await treatmentsStore.loadTreatments();
});

onBeforeUnmount(() => {
  treatmentsStore.reset();
});

</script>

<style scoped>
.treatments-container {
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
  .treatments-container {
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