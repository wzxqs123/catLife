<template>
	<view class="container">
		<view class="list">
			<view v-for="(item, index) in listData" :key="'browse' + index" class="browse-history-item" @tap="goHotelDet">
				<view class="item-left">
					<image v-if="item.detail.thumbNailUrl" :src="imagehandle(item.detail.thumbNailUrl)" class="hotel-pic" mode="aspectFill" />
					<text v-else class="np-hotel-pic">嗨猫生活</text>
				</view>
				<view class="item-right">
					<view class="name">
						<text class="name-cons">{{ item.detail.hotelName }}</text>
						<text class="category">高档</text>
					</view>
					<view class="evaluate">
						<view class="summary-score">4.8</view>
						<view class="comment-des">临湖而居的惬意时光</view>
					</view>
					<view class="seat">
						<text>{{ `距离您直线距1.2公里 ` }}</text>
						<text v-if="item.detail?.businessZoneName">{{ ` · ${item.detail?.businessZoneName} ` }}</text>
					</view>
					<view class="facilities">
						<text class="facilitiesp-cons">买贵就陪</text>
						<text class="facilitiesp-cons">酒店套餐</text>
					</view>
					<view class="price">
						<view class="original-price">¥492</view>
						<view class="lowest-price">
							<text class="money-sym">¥</text>
							<text class="low-rate">397</text>
							起
						</view>
					</view>
					<!-- <view class="full-room">满房</view> -->
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref, defineProps, defineEmits, watch } from 'vue';
import { imagehandle } from '@/utils/index';
import { HotelList } from '@/api/hotel/type';
const props = defineProps<{
	list: HotelList[];
}>();

const listData = ref([]);
watch([() => props.list], () => {
	listData.value = props.list;
});

// 点击子项
const goHotelDet = (item: HotelList) => {
	uni.navigateTo({
		url: '/pages/hotelDetails/index?hotelId=' + item.hotelId
	});
};
</script>

<style lang="scss" scoped>
.list {
	.browse-history-item {
		display: flex;
		flex-flow: row nowrap;
		padding: 20rpx;

		.item-left {
			flex-shrink: 0;
			position: relative;
			width: 210rpx;
			min-height: 220rpx;
			margin-right: 24rpx;
			background: #e8edf2;
			border-radius: 10rpx;

			.hotel-pic {
				display: block;
				width: 100%;
				height: 100%;
				border-radius: 10rpx;
			}

			.np-hotel-pic {
				display: flex;
				justify-content: center;
				align-items: center;
				width: 100%;
				height: 100%;
				color: #fff;
				font-weight: bold;
				font-size: 34rpx;
				letter-spacing: 5rpx;
			}
		}

		.item-right {
			flex: 1;

			.name {
				margin-bottom: 20rpx;
				.name-cons {
					font-size: 32rpx;
					font-weight: bold;
					line-height: 44rpx;
				}

				.category {
					padding: 7rpx 10rpx;
					margin-left: 10rpx;
					font-size: 20rpx;
					color: #646464;
					background-color: #f8f8f8;
				}
			}

			.evaluate {
				position: relative;
				display: flex;
				flex-flow: row nowrap;
				align-items: center;
				margin-bottom: 10rpx;

				.summary-score {
					height: 38rpx;
					padding: 0 10rpx;
					margin-right: 10rpx;
					line-height: 38rpx;
					color: #fff;
					font-size: 28rpx;
					font-weight: bold;
					background-color: $main-color-green;
					border-radius: 10rpx 10rpx 0 10rpx;
				}

				.comment-des {
					overflow: hidden;
					width: 402rpx;
					font-size: 28rpx;
					font-weight: bold;
					white-space: nowrap;
					text-overflow: ellipsis;
				}
			}

			.seat {
				overflow: hidden;
				width: 475rpx;
				margin-bottom: 12rpx;
				color: #646464;
				font-size: 28rpx;
				white-space: nowrap;
				text-overflow: ellipsis;
			}

			.facilities {
				display: flex;
				flex-flow: row wrap;

				.facilitiesp-cons {
					height: 32rpx;
					padding: 0 10rpx;
					margin: 0 10rpx 8rpx 0;
					font-size: 20rpx;
					color: #646464;
					line-height: 32rpx;
					text-align: center;
					background-color: #f8f8f8;
					border-radius: 5rpx;
				}
			}

			.price {
				display: flex;
				flex-flow: row wrap;
				justify-content: flex-end;
				align-items: flex-end;
				color: #797c8d;
				font-size: 24rpx;

				.original-price {
					margin-right: 10rpx;
					font-size: 28rpx;
					text-decoration: line-through;
				}

				.lowest-price {
					display: flex;
					flex-flow: row wrap;
					justify-content: flex-end;
					align-items: flex-end;

					.money-sym {
						font-weight: bold;
						font-size: 28rpx;
						color: #e44c4c;
					}

					.low-rate {
						margin-right: 3rpx;
						line-height: 42rpx;
						font-size: 44rpx;
						font-weight: bold;
						color: #e44c4c;
					}
				}
			}

			.full-room {
				display: flex;
				flex-flow: row wrap;
				justify-content: flex-end;
				align-items: flex-end;
				padding-top: 20rpx;
				color: #a7acb7;
				font-size: 32rpx;
				line-height: 48rpx;
			}
		}
	}
}
</style>
