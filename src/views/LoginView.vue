<template>
  <div class="login-container">
    <div class="login-card">
      <!-- Logo Section -->
      <div class="logo-section">
        <img src="../assets/images/logo2.png" alt="Petshop Logo" class="logo">
      </div>
      <!-- Form Section -->
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="cpf" class="form-label">CPF</label>
          <input 
            v-model="cpf" 
            @input="formatCpfValue" 
            type="text" 
            id="cpf" 
            placeholder="123.456.789-00" 
            class="form-input"
            maxlength="14"
            required
          >
        </div>
        <div class="form-group">
          <label for="password" class="form-label">Senha</label>
          <div class="password-container">
            <input 
              v-model="password" 
              :type="showPassword ? 'text' : 'password'" 
              id="password" 
              placeholder="Digite sua senha" 
              class="form-input password-input"
              required
            >
            <button 
              type="button" 
              class="password-toggle" 
              @click="togglePassword" 
              :aria-label="showPassword ? 'Esconder senha' : 'Mostrar senha'"
            >
              <i class="material-icons">{{ showPassword ? 'visibility_off' : 'visibility' }}</i>
            </button>
          </div>
        </div>
        <button type="submit" class="login-button">Entrar</button>
      </form>
    </div>
  </div>
</template>
  
<script setup>
import { ref, onMounted } from 'vue';
import { formatCpf } from '../utils/formatUtils';
import { useAuthStore } from '../stores/authStore';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const cpf = ref('');
const password = ref('');
const showPassword = ref(false);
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

const handleLogin = async () => {
  if (cpf.value && password.value) {
    const credentials = {
      cpf: cpf.value.replace(/\D/g, ''),
      password: password.value,
    };
    await authStore.login(credentials);
    router.push('/home');
  } else {
    alert('Por favor, preencha todos os campos.');
  }
};

const formatCpfValue = () => {
  cpf.value = formatCpf(cpf.value);
};

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};
</script>

<style scoped>
.login-container {
  background-color: var(--primary);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
}

.login-card {
  background-color: var(--neutral-light);
  padding: 32px;
  border-radius: 8px;
  box-shadow: 0 4px 8px var(--shadow);
  width: 100%;
  max-width: 400px;
}

.logo-section {
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.logo {
  height: 150px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
}

.form-input {
  padding: 12px;
  border: 1px solid var(--input-border);
  border-radius: 6px;
  background-color: #FFFFFF;
  color: var(--input-text);
  font-size: 16px;
  outline: none;
}

.form-input:focus {
  border-color: var(--input-focus);
  box-shadow: 0 0 0 2px var(--input-focus);
}

.password-container {
  position: relative;
  display: flex;
  align-items: center;
}

.password-input {
  padding-right: 40px;
}

.password-toggle {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-primary);
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 24px;
  height: 24px;
}

.password-toggle:hover {
  color: var(--accent-hover);
}

.login-button {
  background-color: var(--accent);
  color: var(--button-text);
  font-weight: 600;
  padding: 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s ease;
}

.login-button:hover {
  background-color: var(--accent-hover);
}

@media (max-width: 480px) {
  .login-card {
    padding: 24px;
    max-width: 90%;
  }

  .logo {
    height: 40px;
  }

  .form-input,
  .login-button {
    font-size: 14px;
    padding: 10px;
  }

  .password-toggle {
    font-size: 18px;
    width: 20px;
    height: 20px;
  }
}
</style>