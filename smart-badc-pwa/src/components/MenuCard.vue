<script setup lang="ts">
import { ref } from 'vue';
import ReusableMenuCard from './reusable/ReusableMenuCard.vue'
import ToggleLanguage from './ToggleLanguage.vue'
import {useMenu} from '../composables/menu'

//import Mission from '../../src/json/Mission.json'

//To load content from JSON file and update menus array
// const loadContent = async () => {
//   try {
//     const response = await fetch('../../src/json/Mission.json');
//     const data = await response.json();

//     menus.value.forEach(menu => {
//       if (data[menu.id]) {
//         menu.subMenus.forEach((subMenu, index) => {
//           if (data[menu.id].subMenus[index]) {
//             subMenu.content = data[menu.id].subMenus[index].content;
//           }
//         });
//       }
//     });
//   } catch (error) {
//     console.error('Error loading content:', error);
//   }
// };

const {menu: menus} = useMenu();
</script>

<template>
    <v-container class="w-100 pa-0 mb-8">
        <v-row :style="{position: 'fixed', background: 'white', zIndex: '999'}" class="w-100" justify="center">
            <v-sheet class="w-100 border-bottom">
                <v-img src="/images/banner.png" height="142" cover>
                    <div class="d-flex flex-column h-100 pb-5">
                        <ToggleLanguage class="d-flex justify-end pt-5 pr-5"></ToggleLanguage>
                        <v-row class="d-flex align-center justify-center">
                            <v-img class="flex-grow-0" src="/images/logo.png" height="38" width="52"></v-img>
                            <v-card-title class="banner-title">SMART BADC</v-card-title>
                        </v-row>
                    </div>
                </v-img>
            </v-sheet>
        </v-row>
        <v-row :style="{marginTop: '150px', marginBottom: '100px'}" class="px-2" justify="center">
            <v-col cols="6" v-for="item in menus" :key="item.id" class="pa-2">
                <ReusableMenuCard :title="item.title" :iconPath="item.iconPath" :route="item.route"
                    :subMenus="item.subMenus"></ReusableMenuCard>
            </v-col>
        </v-row>
    </v-container>
</template>

<style scoped>
.banner-title {
    color: var(--Colors-Neutral-White, #FFF);
    text-align: center;
    font-family: Inter;
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 32px;
}

.border-bottom {
    border-bottom: 4px solid #BB9632;
}
</style>