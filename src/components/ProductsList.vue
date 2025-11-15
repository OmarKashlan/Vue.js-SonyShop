<template>
  <v-container>
    <v-row>
      <v-col v-for="product in visibleProducts" :key="product.id" cols="12" sm="12" md="6" lg="4" xl="3">
        <ProductItem :product="product"></ProductItem>
      </v-col>
    </v-row>
    <div class="text-center">
      <v-btn v-if="!allProductsLoaded" @click="loadMore" color="primary">Load More</v-btn>
    </div>
  </v-container>
</template>

<script>
import ProductItem from './ProductItem.vue';

export default {
  components: {
    ProductItem
  },
  created() {
    this.fetchProducts();
  },
  data() {
    return {
      products: [],
      visibleProducts: [],
      itemsPerPage: 10,
      currentPage: 1,
      allProductsLoaded: false
    };
  },
  methods: {
    fetchProducts() {
      fetch('Products.json')
        .then(res => res.json())
        .then(products => {
          this.products = products;
          this.loadMore();
        })
        .catch(error => {
          console.error('Error fetching products:', error);
        });
    },
    loadMore() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      this.visibleProducts = this.products.slice(0, end);
      this.currentPage++;
      this.allProductsLoaded = end >= this.products.length;
    }
  }
};
</script>