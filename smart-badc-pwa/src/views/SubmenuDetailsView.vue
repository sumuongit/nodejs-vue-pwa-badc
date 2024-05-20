<script setup lang="ts">
import AboutBadcView from '../views/contents/AboutBadcView.vue'
import VisionView from '../views/contents/VisionView.vue'
import MissionView from '../views/contents/MissionView.vue'

</script>
<template>
    <AboutBadcView class="text-left"
        v-if="$route.params.menuItem === 'mission-vision' && $route.params.subMenuItem === 'potovumi'">
    </AboutBadcView>
    <VisionView class="text-left"
        v-if="$route.params.menuItem === 'mission-vision' && $route.params.subMenuItem === 'vision'">
    </VisionView>
    <MissionView class="text-left"
        v-if="$route.params.menuItem === 'mission-vision' && $route.params.subMenuItem === 'mission'">
    </MissionView>
</template>

<style scoped></style>