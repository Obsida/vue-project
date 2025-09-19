<script setup lang="ts">
import { ref, onMounted, defineEmits } from 'vue';

// Данные для формы поиска
const selectedType = ref('Не выбрано');
const selectedManufacturer = ref('Не выбрано');
const selectedBrand = ref('Не выбрано');
const yearFrom = ref('');
const yearTo = ref('');

// Справочники
const manufacturers = ref<any[]>([]);
const brands = ref<any[]>([]);

const emit = defineEmits(['search']);

// Функция для загрузки производителей
function loadManufacturers() {
  fetch('http://localhost:5041/api/Auto/GetMark')
    .then(response => response.json())
    .then(data => {
      manufacturers.value = data;
    })
    .catch(error => {
      console.error('Ошибка загрузки производителей:', error);
    });
}

// Функция для загрузки марок
function loadBrands() {
  fetch('http://localhost:5041/api/Auto/GetModel')
    .then(response => response.json())
    .then(data => {
      brands.value = data;
    })
    .catch(error => {
      console.error('Ошибка загрузки марок:', error);
    });
}

// Функция обработки поиска по кнопке "Найти"
function handleSearch() {
  const searchParams = {
    type: selectedType.value,
    manufacturer: selectedManufacturer.value,
    brand: selectedBrand.value,
    yearFrom: yearFrom.value ? parseInt(yearFrom.value) : null,
    yearTo: yearTo.value ? parseInt(yearTo.value) : null
  };
  
  emit('search', searchParams);
}

// Загружаем справочники при монтировании
onMounted(() => {
  loadManufacturers();
  loadBrands();
});
</script>

<template>
  <div class="hero-image">
    <form class="search-form" @submit.prevent="handleSearch">
      <div class="search-group">
        <label for="type">Тип техники</label>
        <select id="type" class="search-select" v-model="selectedType">
          <option>Не выбрано</option>
          <option>Автомобиль</option>
          <option>Грузовик</option>
        </select>
      </div>

      <div class="search-group">
        <label for="manufacturer">Производитель</label>
        <select id="manufacturer" class="search-select" v-model="selectedManufacturer">
          <option>Не выбрано</option>
          <option v-for="manufacturer in manufacturers" :key="manufacturer.id" :value="manufacturer.markName">
            {{ manufacturer.markName }}
          </option>
        </select>
      </div>

      <div class="search-group">
        <label for="brand">Марка</label>
        <select id="brand" class="search-select" v-model="selectedBrand">
          <option>Не выбрано</option>
          <option v-for="brand in brands" :key="brand.id" :value="brand.markName">
            {{ brand.markName }}
          </option>
        </select>
      </div>

      <div class="search-group">
        <label for="year">Год выпуска</label>
        <div style="display: flex; gap: 5px">
          <input
            type="number"
            placeholder="от"
            class="search-select"
            style="width: 60px"
            v-model="yearFrom"
          />
          <input
            type="number"
            placeholder="до"
            class="search-select"
            style="width: 60px"
            v-model="yearTo"
          />
        </div>
      </div>

      <button type="submit" class="btn">Найти</button>
      
      <div class="footer-search">
        <div class="expanded-filter">
          <div class="ex-filter">
            <select id="ex-fil" class="exp-combo">
              <option>Расширенный поиск</option>
            </select>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<style>
.hero-image {
  width: 100%;
  height: 400px;
  background-image: url("https://vita-property.ru/wp-content/uploads/5/c/2/5c2e4b7d853ee0374ab6e9938fc2a554.jpeg");
  background-size: cover;
  background-position: center;
  border-radius: 8px;
  margin-bottom: 20px;
  position: relative;
}

.search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 30px;
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
  max-width: 1000px;
  margin: auto;
  top: 170px;
}

.footer-search {
  display: flex;
  align-content: center;
  width: 100%;
}

.search-group {
  flex: 1;
  min-width: 180px;
}

.search-group label {
  display: block;
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 5px;
}

.search-select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.95rem;
}

.btn {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background 0.3s;
  height: fit-content;
  margin-top: 25px;
  align-self: flex-end;
}

.btn:hover {
  background-color: #c0392b;
}

.expanded-filter {
  margin-left: auto;
  align-self: flex-end;
}

.exp-combo {
  width: 100%;
  padding: 10px;
  border: 1px solid #dd1919;
  border-radius: 4px;
  font-size: 0.95rem;
}
</style>