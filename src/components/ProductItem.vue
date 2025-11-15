<template>
  <v-card height="480">
    <v-card-title class="text-center">
      {{ product.title }}
    </v-card-title>
    <v-img :src="product.image" height="200" contain></v-img>
    <v-card-text class="text-center font-weight-black">
      ${{ product.price }}
    </v-card-text>
    <v-card-text style="height: 120px;">
      {{ product.description }}
    </v-card-text>
    <v-card-actions class="justify-center align-end">
      <v-btn @click="addToCart(product); showCartMessage = true" color="primary" icon="mdi-cart-arrow-down"
        variant="text"> </v-btn>
      <v-btn @click="addToFav(product); showFavMessage = true" color="red" icon="mdi-heart" variant="text"> </v-btn>
      <slot name="action" />
    </v-card-actions>
    <v-snackbar v-model="showCartMessage" :timeout="2000" top>
      Item added to cart
    </v-snackbar>
    <v-snackbar v-model="showFavMessage" :timeout="2000" top>
      Item added to favorites
    </v-snackbar>
  </v-card>
</template>

<script>
import { useCartStore } from "@/stores/cart"
import { useFavStore } from "@/stores/Fav";
import { mapActions } from 'pinia'

export default {
  props: {
    product: Object
  },
  data() {
    return {
      showCartMessage: false,
      showFavMessage: false
    };
  },
  methods: {
    ...mapActions(useFavStore, ['addToFav']),
    ...mapActions(useCartStore, ['addToCart'])
  }
}
</script>