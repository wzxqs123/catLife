<template>
	<view class="container">
		<view class="head-bar">
			<uni-nav-bar left-icon="left" :statusBar="true" :border="false" :fixed="true" color="#fff" backgroundColor="rgba(255, 255, 255, 0)" @clickLeft="leftReturn" />
		</view>

		<view class="banner">
			<swiper class="banner-swiper" circular :autoplay="true" :interval="5000" :duration="500">
				<swiper-item v-for="(item, index) in bannerList" :key="index" class="swiper-item"><image :src="item" class="item-img" mode="aspectFill" /></swiper-item>
			</swiper>
			<view class="banner-num">
				<view class="image"></view>
				<view class="image-total">88张</view>
			</view>
		</view>
		<!-- <view>
      <view class="addr">
        <view class="hotel-basic-info">
          <text class="name">{{ hotelDet.Detail?.HotelName }}</text>
          <text class="category">{{
            categoryName(hotelDet.Detail?.Category)
          }}</text>
        </view>
        <view
          class="addr_detail"
          @tap="seeMap"
        >
          <view class="addrInfo">
            <view class="addrInfo-top">
              <text>{{ hotelDet.Detail?.CityName }}</text>
              <text v-if="hotelDet.Detail?.DistrictName">{{
                hotelDet.Detail?.DistrictName
              }}</text>
              <text v-if="hotelDet.Detail?.Address">{{
                "&nbsp | &nbsp" + hotelDet.Detail?.Address
              }}</text>
            </view>
            <view
              v-if="hotelDet.Detail?.Traffic"
              class="addrInfo-bottom"
            >
              <view class="location-icon"></view>
              <view class="location-cons">{{ hotelDet.Detail?.Traffic }}</view>
            </view>
          </view>
          <view class="map">
            <view class="pic"></view>
            <text class="cons">地图</text>
          </view>
        </view>
      </view>
    </view> -->
	</view>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
const bannerList = ref(['https://pavo.elongstatic.com/i/Hotel350_350/nw_134c6S56iAw.jpg']);

const leftReturn = () => {
	uni.navigateBack();
};
</script>
<style lang="scss" scoped>
.container {
	padding-bottom: 140rpx;
	.head-bar {
		z-index: 99;
		position: fixed;
		top: 0;
		width: 100vw;
	}
	.banner {
		position: relative;
		width: 750rpx;
		height: 450rpx;
		.banner-swiper,
		.swiper-item,
		.item-img {
			display: block;
			width: 750rpx;
			height: 100%;
		}
		.banner-num {
			z-index: 2;
			display: flex;
			align-items: center;
			position: absolute;
			left: 30rpx;
			bottom: 20rpx;
			padding: 5rpx 10rpx;
			background-color: rgba(0, 0, 0, 0.5);
			color: #ddd5dc;
			font-size: 24rpx;
			line-height: 30rpx;
			border-radius: 18rpx;
			.image {
				width: 25rpx;
				height: 25rpx;
				margin-right: 5rpx;
				background: url('https://mpres.hoimore.com/elong/image.png') center center no-repeat;
				background-size: contain;
			}
		}
	}
	.addr {
		z-index: 3;
		position: relative;
		width: 695rpx;
		// height: 342rpx;
		padding: 0 0 0 30rpx;
		margin: -36rpx auto 12rpx;
		background-color: #fff;
		box-shadow: 0 3rpx 8rpx #e2e2e2;
		border-radius: 16rpx;
		.hotel-basic-info {
			display: flex;
			flex-flow: row wrap;
			align-items: flex-end;
			padding: 30rpx 70rpx 20rpx 0;
			.name {
				margin-right: 10rpx;
				line-height: 45rpx;
				font-size: 36rpx;
				font-weight: 600;
			}
			.category {
				margin-right: 10rpx;
				line-height: 35rpx;
				font-size: 24rpx;
				color: #797c8d;
			}
		}
		.addr_detail {
			display: flex;
			flex-flow: row nowrap;
			justify-content: space-between;
			align-items: center;
			min-height: 80rpx;
			padding: 17rpx 24rpx 17rpx 0;
			border-top: 1rpx solid #ececec;
			background: url('https://mpres.hoimore.com/elong/mapbg.png') right center no-repeat;
			background-size: contain;
			.addrInfo {
				width: 607rpx;
				margin-right: 20rpx;
				.addrInfo-top,
				.location-cons {
					overflow: hidden;
					text-overflow: ellipsis;
					display: -webkit-box;
					-webkit-line-clamp: 2;
					-webkit-box-orient: vertical;
				}
				.addrInfo-top {
					margin-bottom: 6rpx;
					font-size: 24rpx;
					font-weight: 700;
				}
				.addrInfo-bottom {
					display: flex;
					flex-flow: row nowrap;
					align-items: center;
					.location-icon {
						width: 22rpx;
						height: 24rpx;
						background: url('https://mpres.hoimore.com/elong/location.png') right center no-repeat;
						background-size: contain;
					}
					.location-cons {
						width: 573rpx;
						margin-left: 12rpx;
						color: #797c8d;
						font-size: 22rpx;
					}
				}
			}
			.map {
				display: flex;
				flex-flow: column nowrap;
				align-items: center;
				justify-content: center;
				.pic {
					width: 32rpx;
					height: 32rpx;
					background: url('https://mpres.hoimore.com/elong/map.png') center center no-repeat;
					background-size: contain;
				}
				.cons {
					margin-top: 5rpx;
					color: #576b95;
					font-size: 22rpx;
					text-align: center;
				}
			}
		}
	}
}
</style>
