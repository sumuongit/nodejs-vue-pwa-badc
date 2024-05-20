<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref } from 'vue'
import ContentCard from '../components/ContentCard.vue'
import ToggleMenu from '../components/ToggleMenu.vue'

const route = useRoute();

const title = ref();
const content = ref();
if (route.query.title) {
    title.value = route.query.title;
}
if (route.query.content) {
    content.value = route.query.content;
}

const isContentRoute = (name: any) => {
    return name === 'content';
}
</script>

<template>
    <v-container class="h-screen ma-0 pa-0 d-flex flex-column justify-space-between">
        <template v-if="isContentRoute($route.name)">
            <ContentCard :title="title" :content="content"></ContentCard>
            <ToggleMenu></ToggleMenu>
        </template>
        <template v-else>
            <router-view></router-view>
        </template>
    </v-container>
</template>

<style scoped></style>