<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref } from 'vue'
// import { useI18n } from 'vue-i18n'
import SubMenuCard from '../components/SubMenuCard.vue'
import ToggleMenu from '../components/ToggleMenu.vue'

// const { t, locale } = useI18n()
const route = useRoute();

// const changeLocale =()=> {
//     locale.value = locale.value === 'en' ? 'bn' : 'en'
//}

const title = ref();
if (route.query.title) {
    title.value = route.query.title;
}

const subMenus = ref([]);
if (route.query.subMenus) {
    subMenus.value = JSON.parse(route.query.subMenus as string);
}

const isSubMenuRoute = (name: any) => {
    return name === 'submenu';
}
</script>

<template>
    <v-container class="h-screen ma-0 pa-0 d-flex flex-column justify-space-between">
        <!-- <v-btn @click.prevent="changeLocale">{{ locale === 'en' ? 'Bangla' : 'English' }}</v-btn> -->
    <!-- <div>{{ $t('message') }}</div> -->
        <template v-if="isSubMenuRoute($route.name)">
            <SubMenuCard :title="title" :subMenus="subMenus"></SubMenuCard>
            <ToggleMenu></ToggleMenu>
        </template>
        <template v-else>
            <router-view></router-view>
        </template>
    </v-container>
</template>

<style scoped></style>