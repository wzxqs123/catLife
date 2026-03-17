<template>
	<view class="container">
		<Calendar :is-show="true" :start-date="form.arrivalDate" :end-date="form.departureDate" mode="2" @callback="getDate" title="入住离店时间为北京时间" theme-color="#0bc071" />
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import Calendar from '@/components/mobile-calendar-simple/Calendar.vue';
import { HotelListQuery } from '@/api/hotel/type';

const form = ref<Partial<HotelListQuery>>(getApp().globalData.searchHotelForm);
const getDate = (date: any) => {
	form.value.arrivalDate = date.startStr.dateStr; // 入住日期
	form.value.departureDate = date.endStr.dateStr; // 离店日期
	form.value.dayCount = date.dayCount; // 共几碗
	form.value.arrivalDateRecent = date.startStr.recent || date.startStr.week; // 入住-周几
	form.value.departureDateRecent = date.endStr.recent || date.endStr.week; // 离店-周几
	uni.navigateBack();
};
</script>

<style lang="scss" scoped>
.container {
}
</style>
