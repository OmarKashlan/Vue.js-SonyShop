<template>
  <v-app>
    <default-bar />

    <default-view />

    <default-scroll />

    <default-footer />
  </v-app>
</template>

<script setup>
  import DefaultBar from './AppBar.vue'
  import DefaultView from './View.vue'
  import DefaultFooter from './Footer.vue';
  import DefaultScroll from './Scroll.vue';
</script>
