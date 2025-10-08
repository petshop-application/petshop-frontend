<template>
  <div class="app-container">
    <router-view />
  </div>
</template>

<script setup>
// Não precisa de lógica aqui, o roteador cuida do resto
</script>

<style scoped>
/* Importa o CSS global para aplicar a paleta de cores em todo o projeto */
@import '@/assets/css/global.css';

.app-container {
  min-height: 100vh;
  background-color: var(--primary); /* Verde claro (#A8D5BA) ou #BEE1CC no modo escuro */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>