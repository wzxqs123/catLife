<template>
	<view class="container">
		<view class="empty-view"></view>
		<view class="head-search">
			<uni-search-bar v-model="form.keyword" placeholder="搜索" :focus="focus" :radius="30" cancelText="搜索" bgColor="#f2f3f8" @confirm="confirmSearch"></uni-search-bar>
			<view class="search-but" @tap="confirmSearch">搜索</view>
		</view>
		<view v-if="data.searchList.length > 0" class="search-cons">
			<view class="list">
				<view v-for="(item, index) in data.searchList" :key="index" class="item" @click="goHotelDet(item)">
					<view class="pic"><image :src="item.type == 'HOTEL' ? '../../static/hotel.png' : '../../static/landscape.png'" class="hotel-pic" mode="aspectFill" /></view>
					<view class="left-con">
						<view class="con-top">
							<view class="name">{{ item.name }}</view>
							<view class="price">
								<view class="price-cn">￥{{ item.price }}</view>
								起
							</view>
						</view>
						<view class="con-bottom">
							<view class="score">{{ item.score }}分</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useIndex, SearchList } from '@/api/index';

const { data, search } = useIndex();
const form = ref({
	keyword: ''
});
const focus = ref(true);
const confirmSearch = () => {
	search(form.value);
};
const goHotelDet = (item: SearchList) => {
	if (item.type == 'HOTEL') {
		uni.navigateTo({
			url: '/pages/hotelDetails/index?hotelId=' + item.id
		});
	} else {
		uni.navigateTo({
			url: '/pages/scenic-details/index?scenicId=' + item.id
		});
	}
};
</script>

<style>
page {
	background-color: #fff;
}
</style>
<style lang="scss" scoped>
@import '@/uni.scss';
.container {
	.empty-view {
		height: 57px;
	}
	.head-search {
		position: fixed;
		top: 0;
		left: 0;
		width: 750rpx;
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
			color: $main-color-green;
		}
	}
	.search-cons {
		.list {
			padding: 10rpx 30rpx 0;
			.item {
				display: flex;
				flex-flow: row wrap;
				padding: 28rpx 0;
				border-bottom: 1px solid #e2e2e2;
				&:last-child {
					border-bottom: none;
				}
				.pic {
					display: flex;
					justify-content: center;
					align-items: center;
					width: 40rpx;
					height: 40rpx;
					margin-top: 5rpx;
					margin-right: 20rpx;
					background-color: #ed7658;
					border-radius: 50%;
					.hotel-pic {
						display: block;
						width: 22rpx;
						height: 22rpx;
					}
				}
				.left-con {
					flex: 1;
					display: flex;
					flex-flow: column wrap;
					.con-top {
						display: flex;
						justify-content: space-between;
						align-items: center;
						.name {
							font-size: 30rpx;
						}
						.price {
							display: flex;
							font-size: 22rpx;
							color: #999;
							.price-cn {
								font-size: 24rpx;
								font-weight: bold;
								color: #ec6150;
							}
						}
					}
					.con-bottom {
						margin-top: 5rpx;
						.score {
							font-size: 22rpx;
							color: #999;
						}
					}
				}
			}
		}
	}
}
</style>
