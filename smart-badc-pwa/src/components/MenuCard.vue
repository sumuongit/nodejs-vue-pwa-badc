<script setup lang="ts">
import { ref } from 'vue';
import ReusableMenuCard from './reusable/ReusableMenuCard.vue'
import ToggleLanguage from './ToggleLanguage.vue'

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

const menus = ref([
    {
        id: 1, title: 'menu-1', iconPath: 'images/home/icon-1.png', route: '/mission-vision',
        subMenus: [
            { title: 'বিএডিসি\'র পটভূমি', iconPath: 'images/menus/icon-1.png', route: '', content: 'কর্পোরেশন (বিএডিসি), তদানিন্তন পূর্বপাকিস্তান কৃষি উন্নয়ন কর্পোরেশন নামে কৃষি উন্নয়ন কর্পোরেশন অধ্যাদেশ, ১৯৬১ (ই.পি. অধ্যাদেশ XXXVII,১৯৬১) এর মাধ্যমে প্রতিষ্ঠিত হয়। সরকারের কৃষি খাতের অন্যান্য উন্নয়ন প্রতিষ্ঠান হতে কার্যক্রমের দিক থেকে ভিন্নতর বিবেচিত হওয়ায় ১৯৭৫ সালে বিএডিসি’কে বাংলাদেশ কৃষি উপকরণ সরবরাহ এবং সেবা কর্পোরেশন (বিএআইএসএসসি) হিসেবে পুনঃনামকরণ করা হয়। কিন্তু ১৯৭৬ সালে বিএআইএসএসসি এর নাম পুনঃ পরিবর্তন করে বিএডিসি নাম পুনর্বহাল করা হয়। কৃষি মন্ত্রণালয়ের আওতাধীন একটি স্বায়ত্ব শাসিত প্রতিষ্ঠান হিসেবে বিএডিসি’র ভিত্তি ঢাকা শহর কেন্দ্রিক হলেও এর সেবার পরিধি সমগ্র বাংলাদেশে বিস্তৃত। মাঠপর্যায়ের অফিসসমূহ উপজেলা পর্যায় পর্যন্ত, এমনকি কোন কোন ক্ষেত্রে আরো পরত্যন্ত এলাকায় অফিসের সুবিস্তৃত নেটওয়ার্ক রয়েছে।' },
            { title: 'ভিশন', iconPath: 'images/menus/icon-2.png', route: '', content: 'মানসম্পন্ন কৃষি উপকরণ যোগান ও দক্ষ সেচ ব্যবস্থাপনা' },
            { title: 'মিশন', iconPath: 'images/menus/icon-3.png', route: '', content: 'উচ্চ ফলনশীল বিভিন্ন ফসলের বীজ উৎপাদন, সংরক্ষণ ও সরবরাহ বৃদ্ধি করা, সেচ প্রযুক্তি উন্নয়ন, ভূ-পরিস্থ পানির সর্বোত্তম ব্যবহার, জলাবদ্ধতা দূরীকরণের মাধ্যমে সেচ দক্ষতা ও সেচকৃত এলাকা বৃদ্ধি এবং কৃষক পর্যায়ে মানসম্পন্ন সার সারবরাহ করা।' }
        ]
    },
    {
        id: 2, title: 'menu-2', iconPath: 'images/home/icon-2.png', route: '/services',
        subMenus: [
            { title: 'সেবার তালিকা', iconPath: 'images/menus/icon-4.png', route: '', content: '' },
            { title: 'সেবার বিস্তারিত', iconPath: 'images/menus/icon-5.png', route: '', content: '' },
            { title: 'সেবা পাওয়ার নিয়মাবলী', iconPath: 'images/menus/icon-6.png', route: '', content: '' },
            { title: 'সেবা প্রাপ্তির স্থান', iconPath: 'images/menus/icon-7.png', route: '', content: '' },
            { title: 'সেবা প্রাপ্তির লিংক সমূহ', iconPath: 'images/menus/icon-8.png', route: '', content: '' }
        ]
    },
    {
        id: 3, title: 'menu-3', iconPath: 'images/home/icon-3.png', route: '/offices',
        subMenus: [
            { title: 'মাঠ পর্যায়ের বিভিন্ন অফিস ও স্থাপনাসমূহের জিও লোকেশনসহ ঠিকানা', iconPath: 'images/menus/icon-9.png', route: '', content: '' },
            { title: 'অফিস প্রধানসহ কর্মরত জনবলের তথ্য', iconPath: 'images/menus/icon-10.png', route: '', content: '' },
            { title: 'অফিসের কার্যক্রমসহ বিস্তারিত তথ্য', iconPath: 'images/menus/icon-11.png', route: '', content: '' }
        ]
    },
    {
        id: 4, title: 'menu-4', iconPath: 'images/home/icon-4.png', route: '/research',
        subMenus: [
            { title: 'বিএডিসি’র গবেষণার বিষয় সমূহ', iconPath: 'images/menus/icon-12.png', route: '', content: '' },
            { title: 'বিএডিসি কর্তৃক উদ্ভাবিত জাতসমূহ', iconPath: 'images/menus/icon-13.png', route: '', content: '' },
            { title: 'বিএডিসি’র গবেষণা সংক্রান্ত অন্যান্য তথ্য', iconPath: 'images/menus/icon-14.png', route: '', content: '' }
        ]
    },
    {
        id: 5, title: 'menu-5', iconPath: 'images/home/icon-5.png', route: '/innovation',
        subMenus: [
            { title: 'বিভিন্ন ইনোভেটিভ কার্যক্রম', iconPath: 'images/menus/icon-15.png', route: '', content: '' },
            { title: 'বিএডিসি’র সহজিকৃত/ডিজিটালাইজ্‌ড সেবাসমূহ', iconPath: 'images/menus/icon-16.png', route: '', content: '' }
        ]
    },
    {
        id: 6, title: 'menu-6', iconPath: 'images/home/icon-6.png', route: '/materials',
        subMenus: [
            { title: 'বিএডিসি’র মাধ্যমে প্রদত্ত কৃষি উপকরণসমূহ', iconPath: 'images/menus/icon-17.png', route: '', content: '' },
            { title: 'উপকরণ প্রাপ্তির পদ্ধতিসহ অন্যান্য তথ্য', iconPath: 'images/menus/icon-18.png', route: '', content: '' }
        ]
    },
    {
        id: 7, title: 'menu-7', iconPath: 'images/home/icon-7.png', route: '/crops',
        subMenus: [
            { title: 'বিএডিসি যেসব ফসলের জাত নিয়ে কাজ করে ও তার বৈশিষ্ট্য', iconPath: 'images/menus/icon-19.png', route: '', content: '' },
            { title: 'বিভিন্ন জাতের ফসল প্রাপ্তির স্থান ও প্রাপ্তির পদ্ধতি', iconPath: 'images/menus/icon-20.png', route: '', content: '' },
            { title: 'মূল্যসহ বিস্তারিত অন্যান্য তথ্য', iconPath: 'images/menus/icon-21.png', route: '', content: '' }
        ]
    },
    {
        id: 8, title: 'menu-8', iconPath: 'images/home/icon-8.png', route: '/seeds-fertilizer',
        subMenus: [
            { title: 'বিএডিসি’র বীজ, সার ও সেচ সংক্রান্ত তথ্য', iconPath: 'images/menus/icon-22.png', route: '', content: '' },
            { title: 'প্রাপ্তির স্থান ও পদ্ধতি, মূল্য, সেচস্কীমের তথ্য', iconPath: 'images/menus/icon-23.png', route: '', content: '' }
        ]
    },
    {
        id: 9, title: 'menu-9', iconPath: 'images/home/icon-9.png', route: '/achievements',
        subMenus: [
            { title: 'কৃষিক্ষেত্রে বিএডিসি’র অর্জনসমূহ', iconPath: 'images/menus/icon-24.png', route: '', content: '' }
        ]
    },
    {
        id: 10, title: 'menu-10', iconPath: 'images/home/icon-10.png', route: '/dealers',
        subMenus: [
            { title: 'বিএডিসি’র চুক্তিবদ্ধ চাষীর তথ্য', iconPath: 'images/menus/icon-25.png', route: '', content: '' },
            { title: 'বিএডিসি’র সার ও বীজ ডিলারের তথ্য', iconPath: 'images/menus/icon-26.png', route: '', content: '' },
            { title: 'চুক্তিবদ্ধ জোন, সেচস্কীম ও সেচপাম্প সংক্রান্ত তথ্য', iconPath: 'images/menus/icon-27.png', route: '', content: '' },
            { title: 'ডিলারশিপ প্রাপ্তির পদ্ধতি', iconPath: 'images/menus/icon-28.png', route: '', content: '' },
            { title: 'নবায়ন পদ্ধতিসহ অন্যান্য তথ্য', iconPath: 'images/menus/icon-29.png', route: '', content: '' }
        ]
    },
    {
        id: 11, title: 'menu-11', iconPath: 'images/home/icon-11.png', route: '/crop-pattern',
        subMenus: [
            { title: 'এলাকাভিত্তিক শস্য/ফসল বিন্যাস তথ্য', iconPath: 'images/menus/icon-30.png', route: '', content: '' },
            { title: 'মৌসুমভিত্তিক ফসল উৎপাদনের তথ্য ও ম্যাপ', iconPath: 'images/menus/icon-31.png', route: '', content: '' },
            { title: 'ফসল/শস্যের ধরণ অনুযায়ী প্রয়োজনীয় কৃষি উপকরণের ক্যালকুলেশন', iconPath: 'images/menus/icon-32.png', route: '', content: '' },
            { title: 'অন্যান্য তথ্য', iconPath: 'images/menus/icon-33.png', route: '', content: '' }
        ]
    },
    {
        id: 12, title: 'menu-12', iconPath: 'images/home/icon-12.png', route: '/contact',
        subMenus: [
            { title: 'বিএডিসি’র কর্মরত কর্মকর্তাদের সাথে যোগাযোগ সংক্রান্ত ‘টেলিফোন ডিরেক্টরি’ এ্যাপস্ থাকবে।', iconPath: 'images/menus/icon-34.png', route: '', content: '' }
        ]
    },
    {
        id: 13, title: 'menu-13', iconPath: 'images/home/icon-13.png', route: '/feedback',
        subMenus: [
            { title: 'বিভিন্ন পরামর্শ', iconPath: 'images/menus/icon-35.png', route: '', content: '' },
            { title: 'উপদেশ', iconPath: 'images/menus/icon-36.png', route: '', content: '' },
            { title: 'জিজ্ঞাসার জন্য এটি একটি প্লাটফর্ম', iconPath: 'images/menus/icon-37.png', route: '', content: '' }
        ]
    }
]);
</script>

<template>
    <v-container class="d-flex flex-column ma-0 pa-0">
        <v-sheet class="border-bottom">
            <v-img src="/images/banner.png" height="142" cover>
                <v-div class="d-flex flex-column h-100 pb-5">
                    <ToggleLanguage class="d-flex justify-end pt-5 pr-5"></ToggleLanguage>
                    <v-row class="d-flex align-center justify-center">
                        <v-img class="flex-grow-0" src="/images/logo.png" height="38" width="52"></v-img>
                        <v-card-title class="banner-title">SMART BADC</v-card-title>
                    </v-row>
                </v-div>
            </v-img>
        </v-sheet>
        <v-row class="px-5 py-5">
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