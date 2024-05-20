<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { locale } = useI18n();
</script>

<template>
    <v-card class="d-flex pa-5">
        <div class="d-flex flex-column ga-5 content" v-if="locale === 'en'">
            <span class="mission">Mission</span>
            <div>
            Production of high yielding seeds of different crops, preservation and increasing supply, irrigation
            technology
            development, the best use of surface water, irrigation efficiency by reducing logging and increasing
            irrigated
            areas and farmers to supply quality fertilizer.
        </div>
        </div>
        <div class="d-flex flex-column ga-5 content" v-if="locale === 'bn'">
            <span class="mission">মিশন</span>
            <div>
            উচ্চ ফলনশীল বিভিন্ন ফসলের বীজ উৎপাদন, সংরক্ষণ ও সরবরাহ বৃদ্ধি করা, সেচ প্রযুক্তি উন্নয়ন, ভূ-পরিস্থ পানির
            সর্বোত্তম ব্যবহার, জলাবদ্ধতা দূরীকরণের মাধ্যমে সেচ দক্ষতা ও সেচকৃত এলাকা বৃদ্ধি এবং কৃষক পর্যায়ে মানসম্পন্ন
            সার সারবরাহ করা।
        </div>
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

.mission {
    font-weight: 600;
}
</style>