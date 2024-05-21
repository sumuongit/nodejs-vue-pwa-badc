<script setup lang="ts">;
import MenuCard from '../components/MenuCard.vue'
import ToggleMenu from '../components/ToggleMenu.vue'

const isMenuRoute = (name: any) => {
    return name === 'menu';
}
</script>

<template>
    <div class="h-screen" :style="{width: '93vw'}">
        <template v-if="isMenuRoute($route.name)">
            <div class="d-flex flex-column justify-space-between align-center">
                <MenuCard></MenuCard>
            </div>
        </template>
        <template v-else>
            <router-view></router-view>
        </template>
        <ToggleMenu class="d-flex justify-end"></ToggleMenu>
    </div>
</template>

<style scoped>
.v-container {
    background-color: #FAFFFD;
}

.sticky {
    position: sticky;
    bottom: 0;
}
</style>