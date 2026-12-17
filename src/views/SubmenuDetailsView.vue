<script setup lang="ts">
import AboutBadcView from "../views/contents/AboutBadcView.vue";
import VisionView from "../views/contents/VisionView.vue";
import MissionView from "../views/contents/MissionView.vue";
import { onBeforeRouteUpdate, useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

function redirectToMap(route) {
  if (
    route.params.menuItem === "offices" &&
    route.params.subMenuItem === "location"
  ) {
    router.replace("/location");
  } else if (route.params.menuItem === "feedback") {
    router.replace(`/contact?select=${route.params.subMenuItem}`);
  }
}

redirectToMap(route);

onBeforeRouteUpdate((to, from, next) => {
  redirectToMap(to);
  next();
});
</script>
<template>
  <AboutBadcView
    class="text-left"
    v-if="
      $route.params.menuItem === 'mission-vision' &&
      $route.params.subMenuItem === 'potovumi'
    "
  >
  </AboutBadcView>
  <VisionView
    class="text-left"
    v-if="
      $route.params.menuItem === 'mission-vision' &&
      $route.params.subMenuItem === 'vision'
    "
  >
  </VisionView>
  <MissionView
    class="text-left"
    v-if="
      $route.params.menuItem === 'mission-vision' &&
      $route.params.subMenuItem === 'mission'
    "
  >
  </MissionView>
</template>

<style scoped></style>
