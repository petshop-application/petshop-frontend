<template>
  <header class="header">
    <div class="header-content">
      <!-- Logo -->
      <div class="logo-section">
        <img src="../assets/images/logo3.png" alt="Petshop Logo" class="logo">
      </div>
      <!-- Menu -->
      <nav class="menu">
        <router-link to="/home" class="menu-item">Home</router-link>
        <router-link v-if="authStore?.user?.perfil === 'admin'" to="/clients" class="menu-item">Clientes</router-link>
        <router-link to="/pets" class="menu-item">Pets</router-link>
        <router-link to="/treatments" class="menu-item">Atendimentos</router-link>
        <router-link to="/about" class="menu-item">Sobre</router-link>
      </nav>
      <!-- Ações -->
      <div class="actions">
        <button class="theme-toggle" @click="toggleTheme" :aria-label="isDarkMode ? 'Mudar para modo claro' : 'Mudar para modo escuro'">
          <i class="material-icons">{{ isDarkMode ? 'light_mode' : 'dark_mode' }}</i>
        </button>
        <button class="logout-button" @click="logout" aria-label="Sair da aplicação">
          <i class="material-icons">logout</i>
          Sair
        </button>
      </div>
    </div>
  </header>
</template>
  
<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/authStore';

const authStore = useAuthStore();
const isDarkMode = ref();

onMounted(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    isDarkMode.value = savedTheme === 'dark';
  } else {
    isDarkMode.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  if (isDarkMode.value) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
});

// Função para alternar tema
const toggleTheme = () => {
  isDarkMode.value = !isDarkMode.value;
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDarkMode.value ? 'dark' : 'light');
};
  
// Função de logout
const router = useRouter();
const logout = () => {
  authStore.logout();
  router.push('/login');
};
</script>
  
<style scoped>
.header {
  background-color: var(--neutral-light);
  box-shadow: 0 2px 4px var(--shadow);
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
}

.logo-section {
  flex: 0 0 auto;
}

.logo {
  height: 40px;
}

.menu {
  display: flex;
  gap: 24px;
}

.menu-item {
  color: var(--text-primary);
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  transition: color 0.3s ease;
}

.menu-item:hover,
.menu-item.router-link-active {
  color: var(--accent);
}

.actions {
  display: flex;
  gap: 16px;
  align-items: center;
}

.theme-toggle,
.logout-button {
  background-color: var(--accent);
  color: var(--button-text);
  border: none;
  border-radius: 4px;
  padding: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  transition: background-color 0.3s ease;
}

.theme-toggle:hover,
.logout-button:hover {
  background-color: var(--accent-hover);
}

.theme-toggle .material-icons,
.logout-button .material-icons {
  font-size: 20px;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 16px;
    padding: 12px;
  }

  .menu {
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }

  .logo {
    height: 32px;
  }

  .theme-toggle,
  .logout-button {
    padding: 6px;
    font-size: 12px;
  }

  .theme-toggle .material-icons,
  .logout-button .material-icons {
    font-size: 18px;
  }
}
</style>