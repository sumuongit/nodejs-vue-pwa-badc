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
  content: string;
}

defineProps<{
  title: String,
  subMenus: SubMenu[];
}>();

const routeParts = computed(() => route.path.split('/').filter(part => part));

const goBack = () => {
    router.back();
};
</script>

<template>
    <v-container class="d-flex flex-column ma-0 pa-0">
        <v-sheet>
            <v-row class="d-flex flex-row align-center pa-6">
                <v-col class="flex-grow-0" @click="goBack">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path
                            d="M18.1251 10C18.1251 10.345 17.8451 10.625 17.5001 10.625H4.00929L8.77593 15.3917C9.0201 15.6358 9.0201 16.0317 8.77593 16.2759C8.65427 16.3975 8.49424 16.4592 8.33424 16.4592C8.17424 16.4592 8.01422 16.3984 7.89255 16.2759L2.05922 10.4425C2.00172 10.385 1.956 10.3159 1.92433 10.2393C1.861 10.0868 1.861 9.91428 1.92433 9.76178C1.956 9.68511 2.00172 9.61583 2.05922 9.55833L7.89255 3.725C8.13672 3.48083 8.53258 3.48083 8.77675 3.725C9.02091 3.96916 9.02091 4.36502 8.77675 4.60919L4.01011 9.37583H17.5001C17.8451 9.375 18.1251 9.65502 18.1251 10Z"
                            fill="#25314C" />
                    </svg>
                </v-col>
                <v-col class="flex-grow-1">
                    <!-- <div class="title">{{ routeParts.join(' / ') }}</div> -->
                    <div class="title">{{ t(title as string) }}</div>
                </v-col>
            </v-row>
        </v-sheet>
        <v-row class="px-5 py-5">
            <v-col cols="12" v-for="(item, index) in subMenus" :key="index" class="pa-2">
                <ReusableSubMenuCard :title="item.title" :iconPath="item.iconPath" :route="item.route" :content="item.content">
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