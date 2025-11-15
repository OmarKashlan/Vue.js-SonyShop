<template>
    <v-footer class="text-center d-flex flex-column" style="background-color: #22252c; color: aliceblue;">
        <div>
            <v-btn v-for="icon in icons" :key="icon" class="mx-4" :icon="icon" variant="text"></v-btn>
        </div>

        <div class="pt-0">
            <div class="mx-auto" style="max-width: 1000px;">
                Explore a vast collection of PlayStation games, consoles, and accessories. Find the latest releases,
                exclusive titles, and must-have gaming experiences. Immerse yourself in stunning graphics, captivating
                stories, and thrilling gameplay. Discover the world of PlayStation and unleash your gaming passion today!
            </div>
        </div>

        <v-divider></v-divider>

        <div>
            {{ new Date().getFullYear() }} — <strong>Sony</strong>
        </div>
    </v-footer>
</template>
<script>
export default {
    data: () => ({
        icons: [
            'mdi-facebook',
            'mdi-twitter',
            'mdi-github',
            'mdi-instagram',
        ],
    }),
}
</script>