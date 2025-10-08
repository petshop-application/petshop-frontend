<template>
  <div class="home-container">
    <header-screen />
    <main class="main-content">
      <div class="placeholder">
        <h1>Bem-vindo ao Petshop</h1>
        <p>Gerencie seus clientes, pets e atendimentos com facilidade!</p>
        <img src="../assets/images/paws.gif" alt="Patas de cachorro" class="paws-gif" />
      </div>
    </main>
  </div>
</template>
  
<script setup>
import HeaderScreen from '../components/HeaderScreen.vue';
</script>
  
<style scoped>
.home-container {
  background-color: var(--primary);
  min-height: 100vh;
  padding-top: 80px;
}

.main-content {
  width: 1200px;
  margin: 0 auto;
  padding: 24px;
  text-align: center;
}

h1 {
  color: var(--text-primary);
  font-size: 32px;
  margin-bottom: 16px;
}

p {
  color: var(--text-primary);
  font-size: 18px;
  margin-bottom: 24px;
}

.placeholder {
  background-color: var(--neutral-light);
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 4px 8px var(--shadow);
}

.paws-gif {
  width: 600px;
  height: auto;
  margin-top: 16px;
}

@media (max-width: 768px) {
  .home-container {
    padding-top: 250px;
  }

  .main-content {
    padding: 24px 10px;
    width: 100%
  }

  h1 {
    font-size: 24px;
  }

  p {
    font-size: 16px;
  }

  .paws-gif {
    width: 100%;
    height: auto;
  }
}
</style>