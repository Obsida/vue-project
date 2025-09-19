<script setup lang="ts">
</script>

<template>
  <div class="hero-image">
    <form class="search-form">
      <div class="search-group">
        <label for="type">Тип техники</label>
        <select id="type" class="search-select">
          <option>Не выбрано</option>
          <option>Автомобиль</option>
          <option>Грузовик</option>
        </select>
      </div>

      <div class="search-group">
        <label for="manufacturer">Производитель</label>
        <select id="manufacturer" class="search-select">
          <option>Не выбрано</option>
          <option>Honda</option>
          <option>BMW</option>
          <option>Toyota</option>
        </select>
      </div>

      <div class="search-group">
        <label for="brand">Марка</label>
        <select id="brand" class="search-select">
          <option>Не выбрано</option>
          <option>Fit</option>
          <option>X5</option>
          <option>Prius</option>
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
          />
          <input
            type="number"
            placeholder="до"
            class="search-select"
            style="width: 60px"
          />
        </div>
      </div>

      <button type="submit" class="btn">Найти</button>
      
      <div class="footer-search">
        <div class="filter-info">
          <span>Автомобилей в наличии: <strong>256</strong></span>
        </div>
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
  height: 10%;
  margin-top: 25px;
}

.btn:hover {
  background-color: #c0392b;
}

.filter-info {
  display: flex;
  justify-content: space-between;
  margin: 10px 0;
  font-size: 0.9rem;
  color: #666;
}

.filter-info span {
  color: #e74c3c;
}

.expanded-filter {
  margin-left: 550px;
}

.exp-combo {
  width: 100%;
  padding: 10px;
  border: 1px solid #dd1919;
  border-radius: 4px;
  font-size: 0.95rem;
}
</style>