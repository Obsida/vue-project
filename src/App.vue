<script setup>
import HomeView from "./view/HomeView.vue";
</script>
<template>
  <HomeView></HomeView>
</template>
<style scoped>
@font-face {
  font-family: "Montserrat";
  src: url("@/assets/fonts/Montserrat-Regular.ttf") format("truetype");
}
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: "Montserrat", sans-serif;
}
body {
  background-color: #f9f9f9;
  color: #333;
  line-height: 1.6;
}
</style>
