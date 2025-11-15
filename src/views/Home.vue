<template>
  <v-parallax src="../assets/ps5-dualsense-wireless-controller-ndtpuw3lepszkxoc.jpg">

    <v-row>
      <v-col cols="12" md="6" xl="6" offset="6">
        <div class="text-center">
          <h1 class="text-h1 mb-10" style="color:#212121; margin-top: 180px;">
            Sony Store
          </h1>
          <h4 class="subtitle text-h4" style="width: 700px; color: #212121;">
            The Ultimate Destination for All Your Entertainment Needs
          </h4>
          <br>
          <v-btn to="/products" style="background-color: #0259f7; color: white;" rounded>
            Start Your Journey <v-icon>mdi mdi-arrow-right</v-icon>
          </v-btn>
        </div>
      </v-col>
    </v-row>

  </v-parallax>

  <div style="">


    <br>
    <br>
    <br>
    <br>


    <h1 class="text-h2  mb-3 text-center">Our Products</h1>
    <v-divider class="my-12 mx-auto border-opacity-75" :thickness="2" length="100" color="third" />
  </div>
  <products-list />

  <br>
  <br>


  <v-container style="padding: 0px; max-width: 100%;">
    <div class="img-section">
      <v-img
        src="https://gamextreme.ph/cdn/shop/files/ps5-banner-new_44e07ae9-bbc2-469d-aeba-09c6af05b4a4.jpg?v=1614398417"
        alt="" width="100%"></v-img>
    </div>
  </v-container>


  <v-container fluid class="team-section" style="max-width: 100%;">
    <v-row>
      <v-col cols="1" md="10" xl="1" offset="1">
        <h1 class="text-h2 my-16 mb-3 text-center">Our Team</h1>
        <v-divider class="my-12 mx-auto border-opacity-75" :thickness="2" length="100" color="third" />




        <v-row justify="center">
          <v-col v-for="(member, index) in teamMembers" :key="index" cols="12" sm="6" md="4">
            <v-card class="team-member" hover>
              <v-img :src="member.image" alt="Team Member" height="150" width="150" class="mx-auto"></v-img>
              <h3 class="text-h6">{{ member.name }}</h3>
              <p class="role">{{ member.role }}</p>
              <div class="social-links">
                <a href="www.facebook.com"><v-icon style="font-size: 20px; color: #216df8;">mdi-facebook</v-icon></a>
                <a href="www.twitter.com"><v-icon style="font-size: 20px; color: #216df8;">mdi-twitter</v-icon></a>
                <a href="www.github.com"><v-icon style="font-size: 20px; color: #216df8;">mdi-github</v-icon></a>
              </div>
            </v-card>
          </v-col>
        </v-row>




      </v-col>
    </v-row>
  </v-container>


  <br>
  <br>
  <br>

  <v-divider class="my-12 mx-auto border-opacity-15" :thickness="2" length="100%" color="six" />

  <v-container style=" max-width: 100%;">
    <v-row>
      <v-col cols="1" md="10" xl="1" offset="1">
        <h1 class="text-h2 my-16 mb-3 text-center">Testimonials</h1>
        <v-divider class="my-12 mx-auto border-opacity-75" :thickness="2" length="100" color="third" />


        <v-row>
          <v-col cols="4" v-for="(cardData, index) in cardDataList" :key="index">
            <v-img :src="cardData.image"></v-img>
            <div class="d-flex flex-column justify-center">
              <h2 class="text-h6 text-primary text-center">{{ cardData.title }}</h2>
              <p class="text-center">{{ cardData.description }}</p>
              <div class="text-center"> <v-icon style="font-size: 20px; color: rgb(241, 202, 7);">mdi-star</v-icon>
                <v-icon style="font-size: 20px; color: rgb(241, 202, 7);">mdi-star</v-icon>
                <v-icon style="font-size: 20px; color: rgb(241, 202, 7);">mdi-star</v-icon>
                <v-icon style="font-size: 20px; color: rgb(241, 202, 7);">mdi-star</v-icon>
                <v-icon style="font-size: 20px; color: rgb(241, 202, 7);">mdi-star</v-icon>
              </div>
            </div>
          </v-col>
        </v-row>

        <br>
        <br>
        <br>

      </v-col>
    </v-row>
  </v-container>


  <div class="d-flex justify-center">
    <v-btn>
      Give us a minute
      <v-overlay activator="parent" location-strategy="connected" scroll-strategy="none" v-model="showOverlay">
        <v-card class="px-2 mx-auto" max-width="300" rounded="lg"
          text="Please rate your overall experience with the PlayStation 5 console" theme="dark" title="SURVEY"
          variant="flat">
          <template v-slot:append>
            <div class="me-n2">
              <v-btn icon="$close" density="comfortable" variant="plain" @click="showOverlay = false"></v-btn>
            </div>
          </template>

          <v-item-group v-model="model" class="d-flex justify-sm-space-between px-6 pt-2 pb-6">
            <v-item v-for="n in 5" :key="n">
              <template v-slot:default="{ toggle }">
                <v-btn :icon="`mdi-numeric-${n}`" :active="model != null && model + 1 >= n" border height="40"
                  variant="text" width="40" @click="toggle"></v-btn>
              </template>
            </v-item>
          </v-item-group>
          <v-btn @click="showRateMessage = true" icon="mdi-star" color="yellow" variant="text"></v-btn>
        </v-card>
        <v-snackbar v-model="showRateMessage" :timeout="2000" top>
          Thanks For Rating
        </v-snackbar>
      </v-overlay>
    </v-btn>
  </div>

  <br>
  <br>
  <br>
  <br>

  <v-container style="padding: 0px; max-width: 100%;">
    <div class="img-section">
      <v-img
        src="https://images.contentstack.io/v3/assets/blt1d2d260317d3b8f0/blt916bc6a3dedca7ff/60f73a2b60e48e11c968fc90/Web-Banner-LIGHT-TEXT-PS5-Launch-v1.1.jpg"
        alt="" width="100%"></v-img>
    </div>
  </v-container>



  <v-container style=" max-width: 100%;">
    <v-row>
      <v-col cols="1" md="10" xl="1" offset="1">
        <br>
        <br>
        <h1 class="text-h2 my-16 mb-3 text-center">
          Contact US<v-icon style="font-size: 66px;">mdi-headset</v-icon>
        </h1>
        <v-divider class="my-12 mx-auto border-opacity-75" :thickness="2" length="100" color="third" />

        <br>
        <br>
        <br>
        

        <v-form class="donation-form">
          <v-row justify="center"> <!-- Center the form elements -->
            <v-col cols="12" sm="6">
              <v-text-field v-model="name" label="Name" required></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="email" label="Email" suffix="@gmail.com" required></v-text-field>
            </v-col>
          </v-row>
          <v-row justify="center"> <!-- Center the form elements -->
            <v-col cols="12">
              <v-textarea v-model="message" label="Message"></v-textarea>
            </v-col>
          </v-row>
          <v-row justify="center"> <!-- Center the form elements -->
            <v-col cols="12" class="text-center">
              <v-btn color="primary">
                <a href="mailto:omarkashlan2003@gmail.com" style="text-decoration: none; color: white;">Submit</a>
              </v-btn>
            </v-col>
          </v-row>
        </v-form>


      </v-col>
    </v-row>
  </v-container>

  <br>
  <br>
  <br>



  <v-divider class="my-12 mx-auto border-opacity-15" :thickness="2" length="100%" color="six" />


  <v-container style=" max-width: 100%;">
    <v-row>
      <v-col cols="1" md="10" xl="1" offset="1">
        <br>
        <br>
        <h1 class="text-h2 my-16 mb-3 text-center">
          <img src="https://images.emojiterra.com/twitter/v14.0/128px/1f1f5-1f1f8.png" alt="" class="emoji-icon">
          Support Palestinian
          <img src="https://images.emojiterra.com/twitter/v14.0/128px/1f1f5-1f1f8.png" alt="" class="emoji-icon">
        </h1>
        <v-divider class="my-12 mx-auto border-opacity-75" :thickness="2" length="100" color="third" />

        <br>
        <br>
        <br>

        <v-form class="donation-form">
          <v-row justify="center"> <!-- Center the form elements -->
            <v-col cols="12" sm="6">
              <v-text-field v-model="name" label="Name" required></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="email" label="Email" suffix="@gmail.com" required></v-text-field>
            </v-col>
            <v-col cols="12" sm="6" class="text-center"> <!-- Center the donation field -->
              <v-text-field v-model="donate" label="Amount $" prefix="$" required></v-text-field>
            </v-col>
          </v-row>
          <v-row justify="center"> <!-- Center the form elements -->
            <v-col cols="12">
              <v-textarea v-model="message" label="Message"></v-textarea>
            </v-col>
          </v-row>
          <v-row justify="center"> <!-- Center the form elements -->
            <v-col cols="12" class="text-center">
              <v-btn color="primary" @click="openOverlay = true">
                Donate
              </v-btn>
              <v-dialog v-model="openOverlay" persistent max-width="500px" @click:outside="closeOverlay">
                <v-card>
                  <v-img src="https://i.pinimg.com/564x/45/77/71/457771242fb32bd8008fa56f9a3b381a.jpg"
                    width="100%"></v-img>
                </v-card>
              </v-dialog>
            </v-col>
          </v-row>
        </v-form>


      </v-col>
    </v-row>
  </v-container>

  <br>
  <br>
  <br>
</template>


<script>
import ProductsList from '@/components/ProductsList.vue';

export default {
  components: {
    ProductsList,
  },
  data() {
    return {
      showRateMessage: false,
      showOverlay: false,
      model: null,
      openOverlay: false,
      cardDataList: [
        {
          image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Angel&flip=true&scale=70',
          title: 'OMAR KASHLAN',
          description: 'Travel to the best outdoor experience...',
        },
        {
          image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Jasmine&scale=70',
          title: 'MANAR AL HALLAK',
          description: 'Travel to the best outdoor experience...',
        },
        {
          image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Pepper&scale=70',
          title: 'S3OOD AL KHDRI',
          description: 'Travel to the best outdoor experience...',
        },
      ],
      teamMembers: [
        {
          name: "Emma Johnson",
          role: "Product Manager",
          image: "https://api.dicebear.com/7.x/notionists/svg?seed=Tiger&scale=70"
        },
        {
          name: "Alex Ramirez",
          role: "Graphic Designer",
          image: "https://api.dicebear.com/7.x/notionists/svg?seed=Buster&scale=70"
        },
        {
          name: "Sarah Anderson",
          role: "Content Writer",
          image: "https://api.dicebear.com/7.x/notionists/svg?seed=Nala&flip=true&scale=70"
        }
      ],
      name: '',
      email: '',
      donate: '',
      message: ''
    };
  },
  methods: {
    closeOverlay() {
      this.openOverlay = false;
    }
  }
};
</script>

<style>
.team-section {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.team-member {
  text-align: center;
  margin: 20px;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.21);
  transition: transform 0.3s ease-in-out;
}

.team-member:hover {
  transform: translateY(-10px);
}

.team-member img {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 10px;
}

.team-member h3 {
  font-weight: 700;
  margin: 0;
}

.team-member .role {
  margin-bottom: 10px;
}

.fa {
  font-size: 24px;
  margin: 0 10px;
  color: #000;
  transition: transform 0.3s ease-in-out, color 0.3s ease-in-out;
  text-decoration: none;
}

.team-member:hover .fa {
  transform: scale(1.2);
}

.social-links {
  display: flex;
  justify-content: center;
  align-items: center;
}

.social-links a {
  margin: 0 5px;
  /* Adjust the margin value as needed */
}



.emoji-icon {
  width: 1em;
  height: 1em;
  vertical-align: middle;
}

.donation-section {
  background-color: #f2f2f2;
  padding: 40px 0;
}

.section-title {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 20px;
}

.donation-form {
  max-width: 600px;
  margin: 0 auto;
}



.img-section {
  width: 100%;
  position: relative;
  overflow: hidden;
}

.img-section img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  min-width: 100%;
  min-height: 100%;
}
</style>