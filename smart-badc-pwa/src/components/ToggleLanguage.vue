<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

const { locale } = useI18n();

const languages = ref(['bn', 'en']);
const selectedLanguage = ref(locale.value);

const changeLocale = (newLocale: string) => {
    locale.value = newLocale;
    selectedLanguage.value = newLocale;
};
</script>

<template>
    <v-container class="ma-0 pa-0">
        <v-btn-toggle v-model="selectedLanguage" mandatory class="toggle-text-color">
            <v-btn v-for="lang in languages" :key="lang" @click="changeLocale(lang)"
                :class="['custom-btn', { 'active-btn': selectedLanguage === lang }]">
                {{ lang === 'bn' ? 'বাংলা' : 'English' }}
            </v-btn>
        </v-btn-toggle>       
    </v-container>
</template>

<style scoped>
.custom-btn {
    color: #00693B;
    text-align: center;
    font-family: Roboto;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0.25px;
}

.active-btn {
    border: 1px solid #2F4816;
    background: linear-gradient(180deg, #BB9632 0%, #7E631A 100%);
    color: #fff !important;
}
</style>