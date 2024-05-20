<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter, useRoute } from 'vue-router'
import ReusableSubMenuCard from './reusable/ReusableSubMenuCard.vue'

const { t } = useI18n();

const router = useRouter()
const route = useRoute()

interface SubMenu {
  title: string;
  iconPath: string;
  route: string;
  //content: string;
}

defineProps<{
  title: String,
  subMenus: SubMenu[];
}>();

const routeParts = computed(() => route.path.split('/').filter(part => part));
</script>

<template>
    <v-container class="d-flex flex-column ma-0 pa-0">
        <v-row class="px-5 py-5">
            <v-col cols="12" v-for="(item, index) in subMenus" :key="index" class="pa-2">
                <ReusableSubMenuCard :title="item.title" :iconPath="item.iconPath" :route="`${$route.params.menuItem}${item.route}`">
                </ReusableSubMenuCard>
            </v-col>
        </v-row>
    </v-container>
</template>

<style scoped>
.title {
    color: #000;
    text-align: center;
    font-family: Roboto;
    font-size: 17px;
    font-style: normal;
    font-weight: 600;
    line-height: 20px;
    letter-spacing: 0.25px;
}
</style>