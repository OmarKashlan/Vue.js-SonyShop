<script setup>
import ProductsList from '@/components/ProductsList.vue';
</script>
<template>
  <h1 class="title text-h2 font-weight-bold text-center my-12">
    All Products
  </h1>
  <v-divider class="my-12 mx-auto border-opacity-75" :thickness="2" length="100" color="third" />
  <ProductsList all />
</template>

