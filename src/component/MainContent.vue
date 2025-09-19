<script setup lang="ts">
import Contact from './Contact.vue';
import SearchForm from './SearchForm.vue';
import PopularCars from './PopularCars.vue';
</script>

<template>
  <main class="content">
    <Contact />
    <h1 class="section-title">Каталог техники</h1>
    <SearchForm />
    <PopularCars />
  </main>
</template>

<style >
.content {
  margin-left: 220px;
  padding: 30px;
  flex: 1;
}

.section-title {
  font-size: 2rem;
  margin-bottom: 20px;
  color: #333;
}
</style>