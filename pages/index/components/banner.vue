<template>
	<view class="uni-margin-wrap">
		<swiper class="swiper" circular :autoplay="autoplay" :interval="interval" :duration="duration" @change="swiperItemChange">
			<swiper-item v-for="(item, index) in data.bannerList" :key="index"><image :src="item.url" class="swiper-item" mode="aspectFill" /></swiper-item>
		</swiper>
		<view class="banner-num" v-if="data.bannerList.length">{{ bannerCurrent + 1 + '/' + data.bannerList.length }}</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { useIndex } from '@/api/index';

const { getBanner, data } = useIndex();
const autoplay = ref(true);
const interval = ref(5000);
const duration = ref(500);
const bannerCurrent = ref(0);

const swiperItemChange = (e: any) => {
	bannerCurrent.value = e.detail.current;
};
onLoad(() => {
	// 页面每次出现在屏幕上都触发
	getBanner();
});
</script>

<style lang="scss" scoped>
.uni-margin-wrap {
	position: relative;
	width: 750rpx;
	.swiper {
		height: 360rpx;
		.swiper-item {
			display: block;
			width: 100%;
			height: 360rpx;
		}
	}
	.banner-num {
		position: absolute;
		right: 16rpx;
		bottom: 80rpx;
		padding: 10rpx 30rpx;
		background-color: #fff;
		color: #000;
		font-size: 22rpx;
		text-align: center;
		border-radius: 54rpx;
		opacity: 0.75;
	}
}
</style>
