<script setup lang="ts">;
import MenuCard from '../components/MenuCard.vue'
import ToggleMenu from '../components/ToggleMenu.vue'

const isMenuRoute = (name: any) => {
    return name === 'menu';
}
</script>

<template>
    <v-container class="h-screen ma-0 pa-0">
        <template v-if="isMenuRoute($route.name)">
            <div class="d-flex flex-column justify-space-between">
            <MenuCard></MenuCard>
            <ToggleMenu></ToggleMenu>
            </div>
        </template>
        <template v-else>
            <router-view></router-view>
        </template>
    </v-container>
</template>

<style scoped>
.v-container {
    background-color: #FAFFFD;
}
</style>