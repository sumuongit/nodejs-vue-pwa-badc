<script setup lang="ts">
defineProps({
    title: {
        type: String,
        required: true,
    },
    iconPath: {
        type: String,
        required: true,
    },
    route: {
        type: String,
        required: true
    }
    // content: {
    //     type: String,
    //     required: true
    // }
});
</script>

<template>
    <router-link :to="route">
        <v-card>
            <v-row class="d-flex flex-row align-center pa-5">
                <v-col class="flex-grow-0">
                    <v-img :src="iconPath" class="icon"></v-img>
                </v-col>
                <v-col class="flex-grow-1">
                    <div class="title">{{ title }}</div>
                </v-col>
                <v-col class="flex-grow-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M9.00002 19.75C8.80802 19.75 8.61599 19.6771 8.46999 19.5301C8.17699 19.2371 8.17699 18.762 8.46999 18.469L14.94 11.999L8.46999 5.52908C8.17699 5.23608 8.17699 4.76104 8.46999 4.46804C8.76299 4.17504 9.23803 4.17504 9.53103 4.46804L16.531 11.468C16.824 11.761 16.824 12.2361 16.531 12.5291L9.53103 19.5291C9.38403 19.6771 9.19202 19.75 9.00002 19.75Z"
                            fill="#25314C" />
                    </svg>
                </v-col>
            </v-row>
        </v-card>
    </router-link>
</template>

<style scoped>
.icon {
    width: 36px;
    height: 36px;
}

.v-card {
    border-radius: 8px;
    border: 1px solid rgba(21, 29, 72, 0.10);
    background: #FFF;
    box-shadow: 0px 0px 5.5px 0px #ECECEC;
}

.title {
    color: #000;
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 16px;
    text-align: left;
}
</style>