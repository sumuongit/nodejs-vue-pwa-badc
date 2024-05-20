<script setup lang="ts">
import { ref } from 'vue'
import { defineEmits } from 'vue'

const name = ref('')
const mobile = ref('')
const category = ref('')
const comment = ref('')
const isFormSubmitted = ref(false)
const emit = defineEmits(['isFormSubmitted'])

const categories = ['বিভিন্ন পরামর্শ', 'উপদেশ', 'জিজ্ঞাসার জন্য এটি একটি প্লাটফর্ম']

const handleSubmit = () => {
    console.log({
        category: category.value,
        name: name.value,
        mobile: mobile.value,        
        comment: comment.value
    });

    isFormSubmitted.value = true
    emit('isFormSubmitted', isFormSubmitted.value)
};
</script>

<template>
    <v-container>
        <v-form @submit.prevent="handleSubmit" class="d-flex flex-column">
            <v-radio-group class="radio-group" inline v-model="category" label="" required>
                <v-radio color="primary" v-for="(cat, index) in categories" :key="index" :label="cat" :value="cat"></v-radio>
            </v-radio-group>

            <v-text-field v-model="name" label="Name" variant="outlined" placeholder="Enter Your Name" 
                ></v-text-field>

            <v-text-field v-model="mobile" label="Mobile Number" variant="outlined"
                placeholder="Enter Your Mobile Number" 
                ></v-text-field>

            <v-textarea v-model="comment" label="Your Comment" variant="outlined" placeholder="Give Your Comment"
                 ></v-textarea>

            <v-btn class="submit-btn align-self-center" type="submit">পাঠান</v-btn>
        </v-form>
    </v-container>
</template>

<style scoped>
.submit-btn {   
    width: 330px;
    height: 56px;
    padding: 8px 32px;    
    border-radius: 100px;
    background: #00693B;

    color: #FFF;
    text-align: center;
    font-family: Inter;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: 160%;
}

.radio-group {
    color: var(--Neutral-N900, #051B44);
    font-family: Inter;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: normal;
}
</style>