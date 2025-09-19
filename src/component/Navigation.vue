<script setup lang="ts">
import { defineEmits } from 'vue'

const emit = defineEmits(['open-cabinet'])

// Функция для получения значения куки
const getCookie = (name: string): string | undefined => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop()?.split(';').shift();
  }
  return undefined;
}

const handleCabinetClick = () => {
  // Проверяем наличие куки userId
  const userId = getCookie('userId');
  
  if (userId) {
    // Если пользователь авторизован, переходим на страницу истории
    window.location.href = '/History';
  } else {
    // Если не авторизован, открываем модальное окно
    emit('open-cabinet');
  }
}
</script>

<template>
  <ul class="nav">
    <li><a href="#">Главная</a></li>
    <li><a href="/" class="active">Каталог техники</a></li>
    <li><a href="#" @click.prevent="handleCabinetClick">Личный кабинет</a></li>
  </ul>
</template>


<style>
.nav {
  width: 200px;
  background-color: white;
  position: fixed;
  top: 80px;
  left: 0;
  height: calc(100vh - 80px);
  padding: 20px 0;
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
  z-index: 99;
}

.nav ul {
  list-style: none;
}

.nav li {
  margin-bottom: 15px;
}

.nav a {
  text-decoration: none;
  color: #666;
  padding: 10px 15px;
  display: block;
  transition: color 0.3s;
}

.nav a:hover,
.nav a.active {
  color: #000000;
  font-weight: 500;
}
</style>