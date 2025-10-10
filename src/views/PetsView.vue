<template>
  <div class="pets-container">
    <Header />
    <main class="main-content">
      <h1>Pets</h1>
      <Table
        :columns="columns"
        :data="petsStore.pets"
        search-placeholder="Pesquisar por nome ou raça..."
        @add="openModal"
        @edit="openModal"
        @delete="handleDelete"
      />
      <PetModal
        :show="showModal"
        :pet="selectedPet"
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
import PetModal from '../components/PetModal.vue';
import { usePetsStore } from '../stores/petsStore';

const petsStore = usePetsStore();

const columns = [
  { key: 'name', label: 'Nome' },
  { key: 'birthday', label: 'Data de nascimento' },
  { key: 'breedName', label: 'Raça' },
  { key: 'clientName', label: 'Cliente' },
];

const showModal = ref(false);
const selectedPet = ref({});

const openModal = (pet = {}) => {
  selectedPet.value = pet;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedPet.value = {};
};

const handleSave = async (petData) => {
  if (selectedPet.value.id) {
    await petsStore.edit(selectedPet.value.id, petData);
  } else {
    await petsStore.add(petData);
    await petsStore.loadPets();
  }
  closeModal();
};

const handleDelete = async (pet) => {
  if (confirm(`Deseja remover o pet ${pet.name}?`)) {
    await petsStore.remove(pet.id);
  }
};

onMounted(async () => {
  await petsStore.loadPets();
});

onBeforeUnmount(() => {
  petsStore.reset();
});

</script>

<style scoped>
.pets-container {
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
  .pets-container {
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