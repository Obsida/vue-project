<script setup lang="ts">
import { ref } from 'vue'
import Header from '@/component/Header.vue';
import Navigation from '@/component/Navigation.vue';
import MainContent from '@/component/MainContent.vue';
import AuthModal from '@/component/AuthModal.vue' 

// Определяем переменную для управления модальным окном
const showAuthModal = ref(false)

// Функция для открытия модального окна
const openAuthModal = () => {
  showAuthModal.value = true
}

// Функция для закрытия модального окна
const closeAuthModal = () => {
  showAuthModal.value = false
}
</script>

<template>
  <div class="app-container">
    <Header />
    <div class="main-layout">
      <Navigation @open-cabinet="openAuthModal" />
      <MainContent />
    </div>
    <AuthModal 
      v-if="showAuthModal" 
      @close="closeAuthModal"
    />
  </div>
</template>