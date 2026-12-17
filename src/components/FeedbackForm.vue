<script setup lang="ts">
import { ref } from "vue";
import axios from "axios";
import { defineEmits } from "vue";
import { useRoute } from "vue-router";

const name = ref("");
const mobile = ref("");
const category = ref("");
const comment = ref("");
const isFormSubmitted = ref(false);
const valid = ref(false);
const formRef = ref(null);

const emit = defineEmits(["isFormSubmitted"]);

const categories = [
  "বিভিন্ন পরামর্শ",
  "উপদেশ",
  "জিজ্ঞাসার জন্য এটি একটি প্লাটফর্ম",
];

const isLoading = ref(false);
const sendEmail = async () => {
  isLoading.value = true;
  try {
    if (name.value && mobile.value && category.value && comment.value) {
      const response = await axios.post("https://www.anwargroup.com/contact", {
        subject: category.value,
        name: name.value,
        email: mobile.value,
        message: comment.value,
      });
      isFormSubmitted.value = true;
      emit("isFormSubmitted", isFormSubmitted.value);
    }
  } catch (error) {
    console.error("Error sending email:", error);
    //alert('Failed to send email');
  }
  isLoading.value = false;
};

const route = useRoute();
if (route.query.select === "suggestion") category.value = categories[0];
else if (route.query.select === "opinion") category.value = categories[1];
else if (route.query.select === "faq") category.value = categories[2];
</script>

<template>
  <v-container :style="{ marginBottom: '100px' }">
    <v-form @submit.prevent="sendEmail" class="d-flex flex-column">
      <v-radio-group
        class="radio-group"
        inline
        v-model="category"
        label=""
        required
      >
        <v-radio
          active-class="active"
          color="green"
          v-for="(cat, index) in categories"
          :key="index"
          :label="$t(cat)"
          :value="cat"
        ></v-radio>
      </v-radio-group>

      <v-text-field
        v-model="name"
        :label="$t('name')"
        variant="outlined"
        placeholder="Enter Your Name"
        :rules="[(v) => !!v || 'Name is required']"
      ></v-text-field>

      <v-text-field
        v-model="mobile"
        :label="$t('mobile')"
        variant="outlined"
        placeholder="Enter Your Mobile Number"
        :rules="[(v) => !!v || 'Mobile number is required']"
      ></v-text-field>

      <v-textarea
        density="compact"
        v-model="comment"
        :label="$t('comment')"
        variant="outlined"
        placeholder="Give Your Comment"
        :rules="[(v) => !!v || 'Comment is required']"
      ></v-textarea>

      <v-btn
        :loading="isLoading"
        class="submit-btn align-self-center"
        type="submit"
        >{{ $t("পাঠান") }}</v-btn
      >
    </v-form>
  </v-container>
</template>

<style scoped>
.submit-btn {
  width: 330px;
  height: 56px;
  padding: 8px 32px;
  border-radius: 100px;
  background: #00693b;

  color: #fff;
  text-align: center;
  font-family: Inter;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 160%;
}

.radio-group {
  color: #051b44;
  font-family: Inter;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
}

.v-text-field--outlined >>> fieldset {
  border-color: 07864B;
}
</style>
