<script setup lang="ts">
import { defineProps } from 'vue';

interface Auto {
  id: number;
  markName: string;
  modelName: string;
  year: number | null;
  powerEngine: number | null;
  cost: number | null;
  transmission: string | null;
  city: string | null;
  photoAuto: string | null;
  colorName: string;
  availability: string;
}

const props = defineProps<{
  cars: Auto[];
}>();
</script>

<template>
  <div v-for="car in cars" :key="car.id" class="car-item">
    <img
      :src="car.photoAuto || 'https://avatars.mds.yandex.net/i?id=7ef5beeec1384196f18ec32493d0e8f3_l-8961207-images-thumbs&n=13'"
      :alt="`${car.markName} ${car.modelName}`"
      class="car-img"
    />
    <div class="car-details">
      <h3 class="car-title">{{ car.markName }} {{ car.modelName }}</h3>
      <div class="car-specs">
        Объем двигателя: {{ car.powerEngine }} л.с.<br />
        Год: {{ car.year }} г.<br />
        Город: {{ car.city }}<br />
        Под полную пошлину
      </div>
      <div class="car-specs" style="margin-top: 10px">
        Привод: Передний<br />
        КПП: {{ car.transmission }}
      </div>
    </div>
    <div class="car-price">
      Стоимость в Японии:
      <strong>{{ car.cost?.toLocaleString('ru-RU') }} ₽</strong>
      <div
        class="availability"
        :class="{ 'in-stock': car.availability === 'В наличии', 'on-order': car.availability === 'Под заказ' }"
      >
        {{ car.availability }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.car-item {
  display: flex;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  background-color: white;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.05);
}

.car-img {
  width: 240px;
  height: 180px;
  object-fit: cover;
  border-radius: 4px;
}

.car-details {
  flex: 1;
  padding: 0 25px;
}

.car-title {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 5px;
}

.car-specs {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 5px;
}

.car-price {
  display: flex;
  flex-direction: column;
  font-size: 1.1rem;
  color: #333;
  margin-top: 10px;
  align-items: flex-end;
}

.availability {
  display: inline-block;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.85rem;
  margin-top: 5px;
  width: 7vw;
  text-align: center;
}

.in-stock {
  text-align: center;
  background-color: #2ecc71;
  color: white;
}

.on-order {
  text-align: center;
  background-color: #f39c12;
  color: white;
}
</style>