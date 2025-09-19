<script setup lang="ts">
import CardCars from './CardCars.vue';
import SearchForm from './SearchForm.vue';
import { ref, onMounted } from 'vue';

const selectedStatus = ref('Любые');
const allCars = ref<any[]>([]);
const filteredCars = ref<any[]>([]);
const currentSearchParams = ref<any>(null);

// Функция для загрузки данных
function loadCars() {
  fetch('http://localhost:5041/api/Auto/GetAuto')
    .then(response => response.json())
    .then(data => {
      allCars.value = data;
      applyFilters();
    })
    .catch(error => {
      console.error('Ошибка загрузки:', error);
    });
}

function applyFilters() {
  let result = [...allCars.value];
  
  // Фильтр по статусу
  if (selectedStatus.value !== 'Любые') {
    result = result.filter(car => car.availability === selectedStatus.value);
  }
  
  // Фильтр по поисковым параметрам
  if (currentSearchParams.value) {
    const params = currentSearchParams.value;
    
    // Фильтр по производителю (markName)
    if (params.manufacturer && params.manufacturer !== 'Не выбрано') {
      result = result.filter(car => car.markName === params.manufacturer);
    }
    
    // Фильтр по марке (modelName)
    if (params.brand && params.brand !== 'Не выбрано') {
      result = result.filter(car => car.modelName === params.brand);
    }
    
    // Фильтр по году выпуска
    if (params.yearFrom) {
      result = result.filter(car => car.year >= params.yearFrom);
    }
    
    if (params.yearTo) {
      result = result.filter(car => car.year <= params.yearTo);
    }
  }
  
  filteredCars.value = result;
}

function filterCars() {
  applyFilters();
}

// Обработчик поиска из SearchForm
function handleSearch(searchParams: any) {
  currentSearchParams.value = searchParams;
  applyFilters();
}

// Загружаем данные при монтировании
onMounted(() => {
  loadCars();
});
</script>

<template>
  <section class="popular-cars">
    <h2 class="section-title">Популярные автомобили</h2>

    <!-- Форма поиска -->
    <SearchForm @search="handleSearch" />

    <!-- Фильтры по статусу -->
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

    <div class="filter-info">
      <span>Найдено автомобилей: <strong>{{ filteredCars.length }}</strong></span>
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

.filter-info {
  margin: 10px 0;
  font-size: 0.9rem;
  color: #666;
}

.filter-info span {
  color: #e74c3c;
}
</style>