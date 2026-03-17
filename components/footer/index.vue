<template>
	<view class="foot-serve">
		<view class="tit">
			<view class="line"></view>
			<view class="word-con">服务保障</view>
			<view class="line"></view>
		</view>
		<view class="main">
			<view v-for="(item, index) in list" :key="'foot' + index" class="main-item">
				<image :src="item.iconUrl" class="main-item-icon" mode="aspectFill" />
				<view class="main-item-con">{{ item.name }}</view>
			</view>
		</view>
		<view class="company">
			<view class="company-icon"></view>
			<view class="company-name">嗨行旅游</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const list = ref([
	{
		name: '一键全网比价',
		iconUrl: '../../static/price-parity.png'
	},
	{
		name: '安心入驻',
		iconUrl: '../../static/settle-in.png'
	},
	{
		name: '专业客服',
		iconUrl: '../../static/customer.png'
	}
]);
</script>

<style lang="scss" scoped>
$foot-color-main: #c2c6cf;
.foot-serve {
	display: flex;
	flex-flow: column wrap;
	align-items: center;
	padding: 28rpx 0;
	.tit {
		display: flex;
		align-items: center;
		margin-bottom: 32rpx;
		.line {
			width: 20rpx;
			height: 2rpx;
			background-color: $foot-color-main;
		}
		.word-con {
			padding: 0 10rpx;
			font-size: 28rpx;
			color: $foot-color-main;
		}
	}
	.main {
		display: flex;
		flex-flow: row wrap;
		justify-content: center;
		margin-bottom: 15rpx;
		.main-item {
			display: flex;
			align-items: center;
			padding: 0 30rpx 15rpx;
			.main-item-icon {
				width: 32rpx;
				height: 32rpx;
				margin-right: 10rpx;
			}
			.main-item-con {
				font-size: 28rpx;
				font-weight: bold;
				color: $foot-color-main;
			}
		}
	}
	.company {
		display: flex;
		flex-flow: row wrap;
		justify-content: center;
		align-items: center;
		.company-icon {
			width: 44rpx;
			height: 44rpx;
			margin-right: 8rpx;
			background: url('../../static/logo.png') center center no-repeat;
			background-size: contain;
		}
		.company-name {
			font-size: 36rpx;
			font-weight: bold;
			color: $foot-color-main;
		}
	}
}
</style>
