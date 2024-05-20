<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n';
const { t } = useI18n();

defineProps({
    title: {
        type: String,
        required: true,
    },
    iconPath: {
        type: String,
        required: true,
    },
    route: {
        type: String,
        required: true
    },
    subMenus: {
        type: Array,
        required: false,
        default: () => []
    }
});
</script>

<template>
    <router-link :to="{ path: title, query: { title: title,  subMenus: JSON.stringify(subMenus) } }">
        <v-card>
            <v-row class="d-flex flex-column align-center pa-5">
                <v-col cols="auto">
                    <v-img :src="iconPath" class="icon"></v-img>
                </v-col>
                <v-col>
                    <div class="title">{{ t(title) }}</div>
                </v-col>
            </v-row>
        </v-card>
    </router-link>
</template>

<style scoped>
.icon {
    width: 62px;
    height: 62px;
}

.v-card {
    border-radius: 16px;
    border: 1px solid rgba(21, 29, 72, 0.10);
    background: #FFF;
    box-shadow: 0px 0px 5.5px 0px #ECECEC;
    height: 100%;
}

.title {
    color: #000;
    text-align: center;
    font-family: Inter;
    font-size: 15px;
    font-style: normal;
    font-weight: 600;
    line-height: 16px;
}
</style>