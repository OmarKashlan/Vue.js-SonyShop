<template>
    <div class="fab-container" :class="{ show: fab }">
        <v-btn fab dark color="primary" class="fab-btn" size="x-small" stacked @click="toTop">
            <v-icon>mdi-chevron-up</v-icon>
        </v-btn>
    </div>
</template>
  
<style>
.fab-container {
    position: fixed;
    bottom: 20px;
    right: 50px;
    width: 56px;
    height: 56px;
    z-index: 999999999;
    opacity: 0;
    transition: opacity 0.2s ease-out;
}

.fab-btn {
    border-radius: 20px;
}

.fab-container.show {
    opacity: 1;
}
</style>
  
<script>
export default {
    data() {
        return {
            fab: false
        }
    },
    mounted() {
        window.addEventListener('scroll', this.onScroll)
    },
    beforeUnmounted() {
        window.removeEventListener('scroll', this.onScroll)
    },
    methods: {
        onScroll() {
            const scrollThreshold = 666;
            const top = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
            this.fab = top > scrollThreshold;
        },
        toTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }
}
</script>