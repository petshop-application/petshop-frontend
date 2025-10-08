<template>
  <div class="home-container">
    <header-screen />
    <main class="main-content">
      <h1>Sobre nós</h1>
      <div class="placeholder">
          <p>
              Somos o Pet Shop, o lugar ideal para quem busca praticidade e qualidade para o seu animal de estimação. Oferecemos uma ampla gama de serviços, que vão desde o banho e tosa profissional até a procedimentos específicos como a castração.
          </p>
          <p>
              Nossa equipe está preparada para atender seu pet com carinho e profissionalismo. Aqui, a felicidade do seu amigo de quatro patas é a nossa maior recompensa.
          </p>
          <p>
              Explore nosso site e descubra como é fácil e prático cuidar do seu melhor amigo com a gente.
          </p>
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
  max-width: 1200px;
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
  text-align: justify;
}

.placeholder {
  background-color: var(--neutral-light);
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 4px 8px var(--shadow);
  text-align: left;
}

@media (max-width: 768px) {
  .home-container {
    padding-top: 250px;
  }

  .main-content {
    padding: 16px;
  }

  h1 {
    font-size: 24px;
  }

  p {
    font-size: 16px;
  }
}
</style>