<template>
    <h1 class="title text-h2 font-weight-bold text-center my-12 ">Favorite Page<v-icon style="font-size:63px;"
            color="red">mdi-heart</v-icon></h1>
    <v-divider class="my-12 mx-auto border-opacity-75" :thickness="2" length="100" color="third" />

    <v-container>
        <v-row>
            <v-col cols="12" sm="12" md="6" lg="4" xl="3" v-for="(item, index) in items" :key="item.id">
                <ProductItem :product="item">
                    <template #action>
                        <v-btn @click="deleteItem(index); showDeleteMessage = true" icon="mdi-delete" color="error"
                            variant="text">
                        </v-btn>
                    </template>
                </ProductItem>
            </v-col>
        </v-row>
    </v-container>
    <v-snackbar v-model="showDeleteMessage" :timeout="2000" top>
        Item deleted from cart
    </v-snackbar>
</template>
<script>
import ProductItem from '@/components/ProductItem.vue';
import { useFavStore } from '@/stores/Fav';
import { mapState, mapActions } from 'pinia'
export default {
    components: {
        ProductItem,
    },
    computed: {
        ...mapState(useFavStore, ['items'])
    },
    data() {
        return {
            showDeleteMessage: false
        };
    },
    methods: {
        ...mapActions(useFavStore, ['deleteItem'])
    }
}
</script>
