<template>
	<view class="container">
		<view class="head-search">
			<uni-search-bar
				v-model="listQuery.keyword"
				placeholder="地址/品牌/酒店名称"
				:focus="focus"
				:radius="5"
				cancelText="搜索"
				bgColor="#f2f3f8"
				@confirm="search"
				@input="search"
			></uni-search-bar>
			<view class="search-but" @tap="confirmSearch">搜索</view>
		</view>
		<view v-if="data.keywordList.length == 0" class="search-history">
			<view class="search-history-tit">历史记录</view>
			<view class="history-list">
				<view v-for="(hisItem, hisIndex) in data.keywordHistoryList" :key="'his' + hisIndex" class="history-item" @click="itemclick(hisItem)">
					<view class="name-cn">{{ hisItem.name }}</view>
				</view>
			</view>
		</view>
		<view v-if="data.keywordList.length > 0" class="search-cons">
			<view class="tips">当前城市查询结果</view>
			<view class="list">
				<view v-for="(item, index) in data.keywordList" :key="index" class="item" @tap="goHotelList(item)">
					<view class="icon-type" :class="item.type == 0 ? 'icon-adric4' : 'icon-adric2'"></view>
					<view class="item-main">
						<view class="name">
							{{ item.name }}
							<text v-if="item.type == 3 && item.groupName" class="groupName">{{ item.groupName }}</text>
						</view>
						<view v-if="item.address" class="info">
							<text v-if="item.score" class="score">{{ item.score }}</text>
							<text class="address">{{ item.address }}</text>
							<text v-if="item.mallName">|</text>
							<text v-if="item.mallName" class="mall-name">{{ item.mallName }}</text>
						</view>
					</view>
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
import { KeywordList } from '@/api/city-search/type';
const { data, keywordHistory, getKeywordList } = useCitySearch();
const focus = ref(true);
const form = ref<Partial<HotelListQuery>>(getApp().globalData.searchHotelForm);
const listQuery = ref({
	keyword: ''
});

const search = () => {
	getKeywordList(listQuery.value);
};
const confirmSearch = () => {
	form.value.queryText = listQuery.value.keyword;
	uni.navigateBack();
};
const itemclick = (hisItem: { name: string }) => {
	form.value.queryText = hisItem.name;
	uni.navigateBack();
};
const goHotelList = (item: KeywordList) => {
	form.value.queryText = item.name;
	if (item.type == 0) {
		uni.redirectTo({
			url: '/pages/hotelQuery/index'
		});
	} else {
		uni.navigateBack();
	}
};
onShow(() => {
	// 页面每次出现在屏幕上都触发
	listQuery.value.keyword = form.value.queryText;
	keywordHistory();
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
		border-bottom: 1px solid #eee;
		background-color: #fff;
		:deep(.uni-searchbar__cancel) {
			visibility: hidden;
		}
		.search-but {
			z-index: 2;
			position: absolute;
			top: 10px;
			right: 10px;
			line-height: 36px;
			padding-left: 10px;
			font-size: 14px;
			color: #333333;
		}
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
		}
	}
	.search-cons {
		.tips {
			padding: 15rpx 20rpx;
			background-color: #fffdf9;
			border-bottom: 1px solid #eee;
			font-size: 14px;
			color: #5b461e;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
		.list {
			padding: 0 30rpx;
			.item {
				display: flex;
				flex-flow: row nowrap;
				align-items: center;
				box-sizing: border-box;
				padding: 30rpx 0rpx 30rpx 0rpx;
				.icon-type {
					width: 36rpx;
					height: 36rpx;
					margin-right: 28rpx;
				}
				.item-main {
					flex: 1;
					display: flex;
					flex-flow: column wrap;
					justify-content: center;
					border-bottom: 1px solid #eee;
					&:last-child {
						border-bottom: none;
					}
					.name {
						overflow: hidden;
						font-size: 28rpx;
						text-overflow: ellipsis;
						white-space: nowrap;
						.groupName {
							padding: 0 5rpx;
							color: #988664;
							background-color: #f5f3e2;
							line-height: 28rpx;
						}
					}
					.info {
						display: flex;
						flex-flow: row wrap;
						margin-top: 16rpx;
						font-size: 24rpx;
						color: #a7acb7;
						.score {
							margin-right: 10rpx;
							color: #0bc071;
						}
						.address,
						.mall-name {
							overflow: hidden;
							text-overflow: ellipsis;
							white-space: nowrap;
						}
						.address {
							max-width: 240rpx;
							margin-right: 8rpx;
						}
						.mall-name {
							max-width: 200rpx;
							margin-left: 8rpx;
						}
					}
				}
			}
		}
	}
}
</style>
