<script setup lang="ts">
import CardCars from './CardCars.vue';
import { ref } from 'vue';

const selectedStatus = ref('Любые');
const allCars = ref<any[]>([]);
const filteredCars = ref<any[]>([]);

// Функция для загрузки данных
function loadCars() {
  fetch('http://localhost:5041/api/Auto')
    .then(response => response.json())
    .then(data => {
      allCars.value = data;
      filteredCars.value = data;
      
    })
    .catch(error => {
      console.error('Ошибка загрузки:', error);
    });
}

// Функция фильтрации
function filterCars() {
  if (selectedStatus.value === 'Любые') {
    filteredCars.value = allCars.value;
  } else {
    filteredCars.value = allCars.value.filter(
      car => car.availability === selectedStatus.value,
      console.log(allCars)
    );
  }
}

// Загружаем данные при монтировании
loadCars();
</script>

<template>
  <section class="popular-cars">
    <h2 class="section-title">Популярные автомобили</h2>

    <div class="filters">
      <label>
        <input
          type="radio"
          name="status"
          value="Любые"
          v-model="selectedStatus"
          @change="filterCars"
        />
        <span class="radio-custom"></span>
        Любые
      </label>
      <label>
        <input
          type="radio"
          name="status"
          value="В наличии"
          v-model="selectedStatus"
          @change="filterCars"
        />
        <span class="radio-custom"></span>
        В наличии
      </label>
      <label>
        <input
          type="radio"
          name="status"
          value="Под заказ"
          v-model="selectedStatus"
          @change="filterCars"
        />
        <span class="radio-custom"></span>
        Под заказ
      </label>
    </div>

    <CardCars :cars="filteredCars" />
  </section>
</template>

<style>
.popular-cars {
  margin-top: 40px;
}

.filters {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.filters input[type="radio"] {
  display: none;
}

.filters label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 16px;
}

.radio-custom {
  display: inline-block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: red;
  position: relative;
  margin-right: 5px;
  flex-shrink: 0;
}

.radio-custom::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: white;
}

.filters input[type="radio"]:checked + .radio-custom {
  background-color: #cc0000;
}

.filters label:hover .radio-custom {
  background-color: #ff3333;
}

.filters input[type="radio"]:checked + .radio-custom:hover {
  background-color: #990000;
}

.section-title {
  font-size: 2rem;
  margin-bottom: 20px;
  color: #333;
}
</style>