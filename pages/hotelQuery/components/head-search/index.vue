<template>
	<view class="head-search">
		<view class="time" @tap="goSelectDate">
			<view class="arrival-departure">
				<view>{{ parseTime(form.arrivalDate, '{m}-{d}') }}</view>
				<view>{{ parseTime(form.departureDate, '{m}-{d}') }}</view>
			</view>
			<view class="dayCount">
				{{ form.dayCount }}晚
				<view class="down-icon"></view>
			</view>
		</view>
		<view class="searchs">
			<uni-search-bar
				v-model="form.queryText"
				placeholder="地址/品牌/酒店名称"
				:focus="focus"
				cancelButton="none"
				bgColor="#f2f3f8"
				class="input-cons"
				:disabled="true"
				@tap="keyWordSearch"
			></uni-search-bar>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { HotelListQuery } from '@/api/hotel/type';
import { parseTime } from '@/utils/index';
const form = ref<Partial<HotelListQuery>>(getApp().globalData.searchHotelForm);
const focus = ref(true);

// 点击选择时间
const goSelectDate = () => {
	uni.navigateTo({
		url: '/pages/selectDate/index'
	});
};
// 前往关键字搜索
const keyWordSearch = () => {
	uni.navigateTo({
		url: '/pages/keyWord/index'
	});
};
</script>
<style lang="scss" scoped>
.head-search {
	box-sizing: border-box;
	display: flex;
	flex-flow: row nowrap;
	width: 700rpx;
	height: 80rpx;
	padding: 16rpx 35rpx;
	margin: 0 auto;
	background-color: #f2f3f8;
	border-radius: 45rpx;

	.time {
		display: flex;
		flex-flow: row nowrap;
		justify-content: space-between;
		align-items: center;
		width: 155rpx;
		padding: 0 12rpx 0 0;
		border-right: 1rpx solid #e0e0e0;

		.arrival-departure {
			font-size: 20rpx;
		}

		.dayCount {
			display: flex;
			flex-flow: row wrap;
			align-items: center;
			height: 48rpx;
			line-height: 48rpx;
			color: $main-color-green;
			font-size: 22rpx;
		}
	}

	.searchs {
		position: relative;
		flex: 1;
	}
}
</style>
