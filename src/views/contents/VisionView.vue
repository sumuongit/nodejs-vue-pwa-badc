<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { locale } = useI18n();
</script>

<template>
    <v-card class="d-flex pa-5">
        <div class="d-flex flex-column ga-5 content" v-if="locale === 'en'">
            <span class="vision">Vision</span>
            <div> Quality agricultural inputs supply and efficient irrigation management</div>
        </div>

        <div class="d-flex flex-column ga-5 content" v-if="locale === 'bn'">
            <span class="vision">ভিশন</span>
            <div>মানসম্পন্ন কৃষি উপকরণ যোগান ও দক্ষ সেচ ব্যবস্থাপনা</div>
        </div>
    </v-card>
</template>

<style scoped>
.content {
    color: #000;
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 24px;
}

.vision {
    font-weight: 600;
}
</style>