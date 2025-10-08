<template>
  <div class="table-container">
    <!-- Barra de pesquisa e botão de adicionar -->
    <div class="table-header">
      <input
        v-model="searchQuery"
        type="text"
        :placeholder="searchPlaceholder"
        class="search-input"
        aria-label="Pesquisar na tabela"
      />
      <button class="add-button" @click="$emit('add')" aria-label="Adicionar novo item">
        <i class="material-icons">add</i>
        Adicionar
      </button>
    </div>
    <!-- Tabela -->
    <table class="data-table">
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key">{{ column.label }}</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in filteredData" :key="item.id">
          <td v-for="column in columns" :key="column.key">
            {{ item[column.key] }}
          </td>
          <td class="actions-cell">
            <button
              class="action-button edit-button"
              @click="$emit('edit', item)"
              aria-label="Editar item"
            >
              <i class="material-icons">edit</i>
            </button>
            <button
              class="action-button delete-button"
              @click="$emit('delete', item)"
              aria-label="Remover item"
            >
              <i class="material-icons">delete</i>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  columns: {
    type: Array,
    required: true,
    validator: (columns) => columns.every((col) => 'key' in col && 'label' in col),
  },
  data: {
    type: Array,
    required: true,
  },
  searchPlaceholder: {
    type: String,
    default: 'Pesquisar...',
  },
});

defineEmits(['add', 'edit', 'delete']);

const searchQuery = ref('');

// Filtrar dados com base na pesquisa
const filteredData = computed(() => {
  if (!searchQuery.value) return props.data;
  const query = searchQuery.value.toLowerCase();
  return props.data.filter((item) =>
    Object.values(item).some(
      (value) => value && value.toString().toLowerCase().includes(query)
    )
  );
});
</script>
  
<style scoped>
.table-container {
  background-color: var(--neutral-light);
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 4px 8px var(--shadow);
  max-width: 100%;
  overflow-x: auto;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  gap: 16px;
}

.search-input {
  flex: 1;
  max-width: 300px;
  padding: 10px;
  border: 1px solid var(--input-border);
  border-radius: 6px;
  background-color: #FFFFFF;
  color: var(--input-text);
  font-size: 14px;
  outline: none;
}

.search-input:focus {
  border-color: var(--input-focus);
  box-shadow: 0 0 0 2px var(--input-focus);
}

.add-button {
  background-color: var(--accent);
  color: var(--button-text);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.add-button:hover {
  background-color: var(--accent-hover);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid var(--text-primary);
  color: var(--text-primary);
}

th {
  font-weight: 600;
  font-size: 14px;
  background-color: var(--primary);
}

th:last-child {
  text-align: right;
}

td {
  font-size: 14px;
}

.actions-cell {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.action-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background-color 0.3s ease;
}

.edit-button {
  color: var(--secondary);
}

.edit-button:hover {
  background-color: var(--neutral-gray);
}

.delete-button {
  color: #e74c3c;
}

.delete-button:hover {
  background-color: var(--neutral-gray);
}

@media (max-width: 768px) {
  .table-container {
    padding: 16px;
  }

  .table-header {
    flex-direction: column;
    align-items: stretch;
  }

  .search-input {
    max-width: none;
  }

  th,
  td {
    padding: 8px;
    font-size: 12px;
  }

  .action-button .material-icons {
    font-size: 18px;
  }
}
</style>