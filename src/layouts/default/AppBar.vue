<template>
  <v-app-bar rounded scroll-behavior="collapse elevate" scroll-threshold="666" elevation="3" flat
    style="background-color: #22252c;">

    <v-app-bar-nav-icon v-if="drawer || isNavbarCollapsed" @click="drawer = !drawer"
      style="color: white;"></v-app-bar-nav-icon>

    <v-app-bar-title>
      <a href="www.google.com"><img src="C:\Users\ASUS\Desktop\Sony-Shop\src\assets\playstation1990.png" alt="" width="9%"
          style="display: flex;"></a>
    </v-app-bar-title>

    <v-btn v-if="!isNavbarCollapsed" to="/" exact color="white">Home</v-btn>

    <v-btn v-if="!isNavbarCollapsed" to="/about" color="white">About</v-btn>

    <v-btn v-if="!isNavbarCollapsed" to="/products" color="white">Products</v-btn>

    <div class="text-center" v-if="!isNavbarCollapsed">
      <v-menu>
        <template v-slot:activator="{ props }">
          <v-btn color="white" v-bind="props">
            ar/en
          </v-btn>
        </template>
        <v-list style="background-color: #22252c;">
          <v-list-item v-for="(item, index) in items" :key="index" :value="index">
            <v-list-item-content>
              <v-list-item-title :style="{ color: item.color }">
                <v-icon>{{ item.icon }}</v-icon>
                {{ item.title }}
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </v-menu>
    </div>

    <v-btn v-if="!isNavbarCollapsed" color="white" @click="toggleTheme">
      <lord-icon src="https://cdn.lordicon.com/xkmjbjuw.json" colors="primary:#ffffff" trigger="hover"
        style="width:30px;height:30px">
      </lord-icon>
    </v-btn>

    <v-btn v-if="!isNavbarCollapsed" to="/cart" icon="mdi-cart" style="color: #0074f7;"></v-btn>
    <v-btn v-if="!isNavbarCollapsed" to="/fav" icon="mdi-heart" color="red"></v-btn>

  </v-app-bar>
</template>

<script>
export default {
  data() {
    return {
      items: [
        { title: 'EN', color: '#1a5bd1', icon: 'mdi-earth' },
        { title: 'AR', color: '#009046', icon: 'mdi-earth' },
      ],
      drawer: null,
      isNavbarCollapsed: false,
    };
  },
  created() {
    window.addEventListener('scroll', this.handleScroll);
  },
  destroyed() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    handleScroll() {
      this.isNavbarCollapsed = window.scrollY >= 666;
    },
    toggleTheme() {
      this.$vuetify.theme.global.name = this.$vuetify.theme.global.name == 'dark' ? 'light' : 'dark'
    }
  },
};
</script >
