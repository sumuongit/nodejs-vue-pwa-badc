<script setup lang="ts">
defineProps({
    title: {
        type: String,
        required: true,
    },
    // content: {
    //     type: String,
    //     required: true,
    // }
});
</script>

<template>
    <v-card>
        <v-row class="d-flex flex-column pa-5">
            <v-col class="d-flex">
                <div class="title">{{ title }}</div>
            </v-col>
            <!-- <v-col class="d-flex">
                <div class="content">{{ content }}</div>
            </v-col> -->
        </v-row>
    </v-card>
</template>

<style scoped>
.icon {
    width: 62px;
    height: 62px;
}

.v-card {
    border-radius: 16px;
    border: 1px solid rgba(21, 29, 72, 0.10);
    background: #FFF;
    box-shadow: 0px 0px 5.5px 0px #ECECEC;
    height: 100%;
}

.title {
    color: #000;
    font-family: Roboto;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 16px;
}

.content {
    color: #000;
    font-family: Roboto;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 24px;
    text-align: left;
}
</style>