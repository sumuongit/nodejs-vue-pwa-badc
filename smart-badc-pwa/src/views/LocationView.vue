<script setup lang="ts">
import { useI18n } from "vue-i18n";
import ToggleMenu from "../components/ToggleMenu.vue";
import { useRouter } from "vue-router";

const router = useRouter();

// const goBack = () => {
//   router.back();
// };

const { locale } = useI18n();
</script>

<template>
  <div :style="{ width: '90vw', minHeight: '100vh' }">
    <v-sheet class="w-100">
      <v-row class="d-flex flex-row align-center py-5">
        <!-- <v-col class="flex-grow-0" @click="goBack">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M18.1251 10C18.1251 10.345 17.8451 10.625 17.5001 10.625H4.00929L8.77593 15.3917C9.0201 15.6358 9.0201 16.0317 8.77593 16.2759C8.65427 16.3975 8.49424 16.4592 8.33424 16.4592C8.17424 16.4592 8.01422 16.3984 7.89255 16.2759L2.05922 10.4425C2.00172 10.385 1.956 10.3159 1.92433 10.2393C1.861 10.0868 1.861 9.91428 1.92433 9.76178C1.956 9.68511 2.00172 9.61583 2.05922 9.55833L7.89255 3.725C8.13672 3.48083 8.53258 3.48083 8.77675 3.725C9.02091 3.96916 9.02091 4.36502 8.77675 4.60919L4.01011 9.37583H17.5001C17.8451 9.375 18.1251 9.65502 18.1251 10Z"
              fill="#25314C"
            />
          </svg>
        </v-col> -->
        <v-col>
          <div class="title">
            {{
              locale === "en"
                ? "Service Locations"
                : "সার্ভিস পয়েন্ট এর অবস্থান"
            }}
          </div>
        </v-col>
      </v-row>
    </v-sheet>
    <div class="w-100" :style="{ marginBottom: '80px' }">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29212.602195620384!2d90.3442898347656!3d23.76252062351686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8abe8d95047%3A0xf4e31397eb15d2a5!2sBangladesh%20Agricultural%20Development%20Corporation%2C%20Sech%20Bhaban!5e0!3m2!1sen!2sbd!4v1716112546280!5m2!1sen!2sbd"
        :style="{ border: '0', height: 'calc(100vh - 160px)', width: '90vw' }"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      >
      </iframe>
    </div>
    <ToggleMenu class="d-flex justify-end pa-0 mt-2"></ToggleMenu>
  </div>
</template>

<style scoped>
.title {
  color: #000;
  text-align: center;
  font-family: Roboto;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0.25px;
}
</style>
