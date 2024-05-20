<script setup lang="ts">
</script>

<template>
    <v-container>
        <v-row class="d-flex flex-column align-center pa-5">
            <v-col cols="auto">
                <v-img src="../../public/congratulation.png" height="91" width="160" class="icon"></v-img>
            </v-col>
            <v-col>
                <div class="title">অভিনন্দন 🙌</div>
            </v-col>
            <v-col>
                <div class="title">আপনার মতামতের জন্য ধন্যবাদ</div>
            </v-col>
            <v-col>
                <v-btn class="done-btn align-self-center">Done</v-btn>
            </v-col>
        </v-row>
    </v-container>
</template>

<style scoped>
.done-btn {
    width: 111px;
    height: 40px;
    padding: 8px 24px;
    border-radius: 100px;
    background: #00693B;

    color: #FFF;
    text-align: center;
    font-family: Manrope;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 160%;
}
</style>