<script setup lang="ts">
import { ref } from "vue";
import axios from "axios";
import { defineEmits } from "vue";

const name = ref("");
const mobile = ref("");
const category = ref("");
const comment = ref("");
const isFormSubmitted = ref(false);

const emit = defineEmits(["isFormSubmitted"]);

const categories = [
  "বিভিন্ন পরামর্শ",
  "উপদেশ",
  "জিজ্ঞাসার জন্য এটি একটি প্লাটফর্ম",
];

const sendEmail = async () => {
    try {
        const response = await axios.post('https://www.anwargroup.com/contact', {
            subject: category.value,
            name: name.value,
            email: mobile.value,
            message: comment.value
        });
        //alert('Email sent successfully');
    } catch (error) {
        console.error('Error sending email:', error);
        //alert('Failed to send email');
    }
  try {
    const response = await axios.post("http://localhost:5003/send-email", {
      category: category.value,
      name: name.value,
      mobile: mobile.value,
      comment: comment.value,
    });
    alert("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
    alert("Failed to send email");
  }

  isFormSubmitted.value = true;
  emit("isFormSubmitted", isFormSubmitted.value);
};
</script>

<template>
  <v-container>
    <v-form @submit.prevent="sendEmail" class="d-flex flex-column">
      <v-radio-group
        class="radio-group"
        inline
        v-model="category"
        label=""
        required
      >
        <v-radio
          color="primary"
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
        v-model="comment"
        :label="$t('comment')"
        variant="outlined"
        placeholder="Give Your Comment"
        :rules="[(v) => !!v || 'Comment is required']"
      ></v-textarea>

      <v-btn class="submit-btn align-self-center" type="submit">{{$t("পাঠান")}}</v-btn>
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
</style>
