<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['close'])

// Формы данных
const loginForm = ref({
  email: '',
  password: ''
})

const registerForm = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: ''
})

const activeTab = ref('login')
const error = ref('')

// Переключение между вкладками
const switchToLogin = () => {
  activeTab.value = 'login'
  error.value = ''
}

const switchToRegister = () => {
  activeTab.value = 'register'
  error.value = ''
}

// Закрытие модального окна
const closeAuthModal = () => {
  emit('close')
  error.value = ''
}

// Авторизация
const handleLogin = (e: Event) => {
  e.preventDefault()
  error.value = ''
  
  fetch('http://localhost:5041/Api/User/Auth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      Mail: loginForm.value.email,
      Password: loginForm.value.password
    })
  })
  .then((response: Response) => {
    if (response.ok) {
      return response.json();
    } else if (response.status === 404) {
      throw new Error('Неверный email или пароль');
    } else {
      throw new Error('Ошибка авторизации');
    }
  })
  .then((data: any) => {
    // Сохраняем данные пользователя
    localStorage.setItem('userId', data.id)
    localStorage.setItem('userEmail', data.Mail)
    document.cookie = `userId=${data.id}; path=/; max-age=86400`
    
    closeAuthModal()
    window.location.href = '/cabinet'
  })
  .catch((err: Error) => {
    error.value = err.message || 'Ошибка подключения к серверу'
  })
}

// Регистрация
const handleRegister = (e: Event) => {
  e.preventDefault()
  error.value = ''
  
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    error.value = 'Пароли не совпадают'
    return
  }
  
  fetch('http://localhost:5041/Api/User/Regis', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      Name: registerForm.value.name,
      Email: registerForm.value.email,
      PasswordHash: registerForm.value.password,
      PhoneNumber: registerForm.value.phone
    })
  })
  .then((response: Response) => {
    if (response.ok) {
      return response.json();
    } else {
      return response.text().then(text => {
        throw new Error(text || 'Ошибка регистрации');
      });
    }
  })
  .then((data: any) => {
    localStorage.setItem('userId', data.id)
    localStorage.setItem('userEmail', data.mail)
    document.cookie = `userId=${data.id}; path=/; max-age=86400`
    
    closeAuthModal()
    window.location.href = '/cabinet'
  })
  .catch((err: Error) => {
    error.value = err.message || 'Ошибка подключения к серверу'
  })
}
</script>

<template>
  <div class="auth-modal-overlay" @click="closeAuthModal">
    <div class="auth-modal-content" @click.stop>
      <button class="auth-modal-close" @click="closeAuthModal">×</button>
      
      <!-- Вкладки -->
      <div class="auth-tabs">
        <button 
          :class="['tab-btn', { active: activeTab === 'login' }]"
          @click="switchToLogin"
        >
          Вход
        </button>
        <button 
          :class="['tab-btn', { active: activeTab === 'register' }]"
          @click="switchToRegister"
        >
          Регистрация
        </button>
      </div>

      <div v-if="error" class="error-message">
        {{ error }}
      </div>

      <div v-if="activeTab === 'login'" class="auth-form">
        <h2>Вход в систему</h2>
        <form @submit="handleLogin">
          <div class="form-group">
            <input 
              v-model="loginForm.email"
              type="text" 
              placeholder="Email" 
              required
            >
          </div>
          <div class="form-group">
            <input 
              v-model="loginForm.password"
              type="password" 
              placeholder="Пароль" 
              required
            >
          </div>
          <button type="submit" class="submit-btn">Войти</button>
        </form>
        <p class="switch-text">
          Нет аккаунта? 
          <a href="#" @click.prevent="switchToRegister">Зарегистрируйтесь</a>
        </p>
      </div>

      <!-- Форма регистрации -->
      <div v-else class="auth-form">
        <h2>Регистрация</h2>
        <form @submit="handleRegister">
          <div class="form-group">
            <input 
              v-model="registerForm.name"
              type="text" 
              placeholder="Имя" 
              required
            >
          </div>
          <div class="form-group">
            <input 
              v-model="registerForm.email"
              type="text" 
              placeholder="Email" 
              required
            >
          </div>
          <div class="form-group">
            <input 
              v-model="registerForm.password"
              type="password" 
              placeholder="Пароль" 
              required
            >
          </div>
          <div class="form-group">
            <input 
              v-model="registerForm.confirmPassword"
              type="password" 
              placeholder="Подтвердите пароль" 
              required
            >
          </div>
          <div class="form-group">
            <input 
              v-model="registerForm.phone"
              type="text" 
              placeholder="Номер телефона" 
              required
            >
          </div>
          <button type="submit" class="submit-btn">Зарегистрироваться</button>
        </form>
        <p class="switch-text">
          Уже есть аккаунт? 
          <a href="#" @click.prevent="switchToLogin">Войдите</a>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.auth-modal-content {
  background: white;
  border-radius: 8px;
  padding: 30px;
  width: 100%;
  max-width: 400px;
  position: relative;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.auth-modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #666;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-modal-close:hover {
  color: #000;
}

.auth-tabs {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.tab-btn {
  flex: 1;
  padding: 12px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 16px;
  color: #666;
  border-bottom: 3px solid transparent;
}

.tab-btn.active {
  color: #ff0000;
  border-bottom-color: #ff0000;
  font-weight: 500;
}

.tab-btn:hover {
  background-color: #f8f9fa;
}

.error-message {
  color: #ff0000;
  background-color: #ffe6e6;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
  text-align: center;
}

.auth-form h2 {
  margin-top: 0;
  margin-bottom: 20px;
  text-align: center;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #ff0000;
  box-shadow: 0 0 0 2px rgba(255, 0, 0, 0.25);
}

.submit-btn {
  width: 100%;
  background-color: #ff0000;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
}

.submit-btn:hover {
  background-color: #ac1313;
}

.switch-text {
  text-align: center;
  margin-top: 20px;
  color: #666;
}

.switch-text a {
  color: #ff0000;
  text-decoration: none;
}

.switch-text a:hover {
  text-decoration: underline;
}
</style>