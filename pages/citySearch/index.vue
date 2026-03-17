<template>
	<view class="container">
		<view class="head-search">
			<uni-search-bar
				v-model="listQuery.keyword"
				placeholder="国内（含港澳台）城市/区域/景点"
				:focus="focus"
				:radius="5"
				bgColor="#f2f3f8"
				@confirm="search"
				@input="search"
			></uni-search-bar>
		</view>

		<next-indexed-xlist v-if="data.destinationList.length == 0" :dataList="data.cityList" :showAvatar="false" @itemclick="itemclick">
			<view class="search-history">
				<view class="search-history-tit">搜索历史</view>
				<view class="history-list">
					<view
						v-for="(hisItem, hisIndex) in data.historyList"
						:key="'his' + hisIndex"
						class="history-item"
						:class="selItem == hisIndex ? 'history-item-sel' : ''"
						@click="itemclick(hisItem)"
					>
						<view class="name-cn">{{ hisItem.name }}</view>
					</view>
				</view>
			</view>
		</next-indexed-xlist>
		<view v-if="data.destinationList.length > 0" class="list">
			<view v-for="(item, index) in data.destinationList" :key="index" class="item" @tap="goHotelList(item)">
				<view class="item-box">
					<view class="icon-type" :class="'icon-adric' + item.regionType"></view>
					<view class="item-main">
						<view class="name">{{ item.regionNameCn }}</view>
						<view class="info">
							<text v-if="item.regionType == 4 && item.baseAttr.score" class="score">{{ item.baseAttr.score }}</text>
							<text v-if="item.regionType == 4 && item.baseAttr.score" class="line">|</text>
							<text class="parent-name">{{ item.parentNameCn }}</text>
							<!-- <text v-if="item.parentNameCn && item.address" class="line">|</text>
							<text v-if="item.address" class="address">{{ item.address }}</text> -->
						</view>
					</view>
					<view class="region-type">{{ regionType(item.regionType) }}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { HotelListQuery } from '@/api/hotel/type';
import { useCitySearch } from '@/api/city-search/city-search';
import { onShow } from '@dcloudio/uni-app';
import { useDictArr } from '@/utils/dict/dict';
import { DestinationList } from '@/api/city-search/type';

const { data, getCityList, cityHistory, destination } = useCitySearch();
const focus = ref(false);
const regionTypeList = useDictArr('APP_REGION_TYPE');
const form = ref<Partial<HotelListQuery>>(getApp().globalData.searchHotelForm);
const listQuery = ref({
	keyword: ''
});
const selItem = ref(-1);

const search = () => {
	destination(listQuery.value);
};
const cityList = () => {
	getCityList();
};
const searchHistory = () => {
	cityHistory().then(() => {
		data.historyList.forEach((item, index: number) => {
			if (item.id == form.value.cityId) {
				selItem.value = index;
			}
		});
	});
};
const itemclick = (e: { id: string; name: string }) => {
	form.value.cityId = e.id;
	form.value.cityName = e.name;
	uni.navigateBack();
};
const regionType = (type: number) => {
	let resName = '';
	regionTypeList.value.forEach(item => {
		if (parseInt(item.value) == type) {
			resName = item.label;
		}
	});
	return resName;
};
const goHotelList = (item: DestinationList) => {
	if (item.regionType == 0) {
		// 城市
		form.value.cityId = item.regionId;
		form.value.cityName = item.regionNameCn;
		form.value.queryText = '';
	} else {
		form.value.cityId = item.parentId;
		form.value.cityName = item.parentNameCn;
		form.value.queryText = item.regionNameCn;
		if (item.regionType == 1 || item.regionType == 6 || item.regionType == 9 || item.regionType == 10) {
			// 行政区、医院、地铁站、机场/车站
			console.log('行政区、医院、地铁站、机场/车站');
		}
	}
	if (item.regionType == 4) {
		uni.redirectTo({
			url: '/pages/hotelQuery/index'
		});
	} else {
		uni.navigateBack();
	}
};
onShow(() => {
	// 页面每次出现在屏幕上都触发
	cityList();
	searchHistory();
});
</script>
<style>
page {
	background-color: #fff;
}
</style>
<style lang="scss" scoped>
.container {
	padding: 57px 0 0 0;
	.head-search {
		position: fixed;
		top: 0;
		left: 0;
		width: 750rpx;
		border-bottom: 1rpx solid #eee;
		background-color: #fff;
	}
	.search-history {
		padding-left: 30rpx;
		padding-bottom: 20rpx;
		.search-history-tit {
			padding: 40rpx 0;
			font-size: 28rpx;
			font-weight: bold;
		}
		.history-list {
			display: flex;
			flex-flow: row wrap;
			.history-item {
				box-sizing: border-box;
				display: flex;
				justify-content: center;
				align-items: center;
				width: 145rpx;
				height: 70rpx;
				padding: 10rpx;
				margin: 0 24rpx 24rpx 0;
				background-color: #f6f7fb;
				border-radius: 8rpx;
				.name-cn {
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
					font-size: 24rpx;
				}
			}
			.history-item-sel {
				color: $main-color-green;
				background-color: #f3fcf9;
			}
		}
	}
	.list {
		.item {
			width: 702rpx;
			padding: 30rpx 0;
			margin: 0 auto;
			border-bottom: 1rpx solid #ececec;
			.item-box {
				display: flex;
				flex-flow: row nowrap;
				align-items: center;
				box-sizing: border-box;
				.icon-type {
					width: 36rpx;
					height: 36rpx;
					margin-right: 28rpx;
				}
				.item-main {
					flex-grow: 1;
					.name {
						overflow: hidden;
						width: 515rpx;
						padding-right: 16rpx;
						font-size: 28rpx;
						white-space: nowrap;
						text-overflow: ellipsis;
					}
					.info {
						overflow: hidden;
						display: flex;
						width: 515rpx;
						padding-right: 16rpx;
						margin-top: 10rpx;
						font-size: 24rpx;
						color: #a7acb7;
						white-space: nowrap;
						.line {
							margin: 0 10rpx;
						}
						.address {
							overflow: hidden;
							white-space: nowrap;
							text-overflow: ellipsis;
						}
					}
				}
				.region-type {
					color: #a7acb7;
					font-size: 24rpx;
					text-align: right;
				}
			}
		}
	}
	:deep(.next-list) {
		background-color: #fff;
		.next-search {
			display: none;
		}
		.next-scroll-left {
			padding-top: 0;
			.left-item-title {
				background-color: #f4f4f4;
			}
		}
	}
}
</style>
