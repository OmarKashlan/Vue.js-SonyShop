
<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-carousel cycle height="650" class="v-carhight" hide-delimiter-background show-arrows="hover">
          <v-carousel-item v-for="(slide, i) in slides" :key="i">
            <v-sheet height="100%">
              <v-img :src="slide" class="d-flex fill-height justify-center align-center"></v-img>
            </v-sheet>
          </v-carousel-item>
        </v-carousel>
      </v-col>


      <v-col cols="12">
        <div class="accordion-container">
          <h1 class="text-h2 my-16 mb-3 text-center">Our Services</h1>
          <v-divider class="my-12 mx-auto border-opacity-75" :thickness="2" length="100" color="third" />

          <v-expansion-panels class="accordion" variant="accordion">
            <v-expansion-panel v-for="(service, index) in services" :key="index" :title="service.title"
              :text="service.description">
            </v-expansion-panel>
          </v-expansion-panels>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      slides: [
        'https://gmedia.playstation.com/is/image/SIEPDC/ps5-product-thumbnail-01-en-14sep21?$facebook$',
        'https://gmedia.playstation.com/is/image/SIEPDC/Controller-XL@2x?fmt=png-alpha&scl=1',
        'https://gmedia.playstation.com/is/image/SIEPDC/psvr-product-thumbnail-01-en-14sep21?$facebook$',
        'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/36a30296-48ab-4d5a-b8fd-16ee9aeb3427/dfcgn06-382eb744-7070-4f37-a642-d7132e82e4d1.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzM2YTMwMjk2LTQ4YWItNGQ1YS1iOGZkLTE2ZWU5YWViMzQyN1wvZGZjZ24wNi0zODJlYjc0NC03MDcwLTRmMzctYTY0Mi1kNzEzMmU4MmU0ZDEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.hBmGxcVNxMG4jAn4b74QhknL3Pz9nJHNTwLEKeDnmsU',
        'https://gmedia.playstation.com/is/image/SIEPDC/ps5-digital-edition-ps4-black-external-hdd-image-block-01-en-01dec21?$facebook$',
      ],
      services: [
        {
          title: 'Online Game Purchases',
          description: `
            Discover and purchase a wide selection of games and add-ons directly from the PlayStation Store. Explore the latest releases, popular titles, and exclusive content for your PlayStation console.
            Whether you're into action, adventure, sports, or multiplayer games, PlayStation Store offers a diverse range of digital content to enhance your gaming experience.
          `,
        },
        {
          title: 'PlayStation Plus Membership',
          description: `
            Unlock exclusive benefits and perks with a PlayStation Plus membership. Enjoy free monthly games, access to online multiplayer, exclusive discounts, and early access to demos and betas
            Join the PlayStation Plus community and connect with players worldwide, compete in online tournaments, and share your gaming experiences with friends and fellow gamers
          `,
        },
        {
          title: 'PlayStation Store Wallet',
          description: `
            Add funds to your PlayStation Store wallet and easily make purchases without the need for a credit card. Top up your wallet balance using various payment methods and enjoy hassle-free transactions.
            With a funded wallet, you can quickly buy games, DLCs, expansions, and other digital content from the PlayStation Store, making it convenient and secure.
          `,
        },
        {
          title: 'Digital Game Downloads',
          description: `
      Discover a vast library of digital games available for download on the PlayStation Store. Skip the wait and instantly access your favorite games without the need for physical discs.
      Download and play games directly on your PlayStation console, and enjoy the convenience of having your game library stored digitally, ready to play whenever you want.
    `,
        },
        {
          title: 'PlayStation Store Sales and Discounts',
          description: `
      Take advantage of regular sales and discounts on the PlayStation Store. Save money on popular games, DLCs, and bundles, and expand your gaming collection without breaking the bank.
      Keep an eye out for seasonal promotions, holiday sales, and special events, where you can find incredible deals on a wide range of gaming content.
    `,
        },
        {
          title: 'Pre-Order and Early Access',
          description: `
      Be among the first to experience highly anticipated games by pre-ordering them on the PlayStation Store. Secure your copy in advance and gain access to exclusive bonuses, early betas, and demos.
      Pre-ordering allows you to reserve your spot in the virtual queue and ensures that you don't miss out on limited editions or special editions of your favorite games.
    `,
        },
      ],
    };
  },
};
</script>

<style>
@media (max-width: 767px) {
  .accordion-container {
    padding: 0 16px;
  }
}

@media (min-width: 768px) {
  .accordion-container {
    width: 750px;
    /* Adjust the width as needed */
    margin: 0 auto;
    /* Center the accordion horizontally */
  }
}
</style>