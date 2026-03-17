<template>
	<view class="container">
		<view class="list">
			<view v-for="(item, index) in list" :key="'invoice' + index" class="item">
				<view class="name">单位名称：{{item.name}}</view>
				<view class="identifier">纳税人识别号：{{item.identifier}}</view>
				<view class="foot-info">
					<view class="set">
						<view class="icon-default" :class="item.isDefault? 'check':'uncheck'"></view>
						<text class="con">设为默认</text>
					</view>
					<view class="but">
						<text class="del">删除</text>
						<text class="edit">编辑</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
	import { ref, reactive, toRefs, computed } from 'vue'
	import store from '@/store'
	import { onShow } from '@dcloudio/uni-app'
	
	const list = ref([
		{
			name: '14444444444',
			identifier: '11111111111111',
			isDefault: true
		},
		{
			name: '14444444444',
			identifier: '11111111111111',
			isDefault: false
		}
	])
	onShow(() => { // 页面每次出现在屏幕上都触发
	})
</script>
<style>
	page {
	    background-color: #EDF1F4;
	}
</style>
<style lang="scss" scoped>
	$main-color-green: #0bc071;
	.container {
		padding: 30rpx 30rpx 120rpx;
		.list {
			.item {
				padding: 30rpx 30rpx 0;
				margin-bottom: 28rpx;
				border-radius: 8rpx;
				background: #FFFFFF;
				box-shadow: 0rpx 0rpx 12rpx 0rpx rgba(165, 177, 211, 0.3);
				.name, .identifier {
					margin-bottom: 24rpx;
					line-height: 40rpx;
					font-size: 28rpx;
				}
				.foot-info {
					display: flex;
					justify-content: space-between;
					align-items: center;
					height: 88rpx;
					border-top: 1rpx solid #E1E1E1;
					.set {
						display: flex;
						align-items: center;
						.icon-default {
							width: 24rpx;
							height: 24rpx;
						}
						.con {
							margin-left: 14rpx;
							font-size: 20rpx;
							color: #999999;
						}
					}
					.but {
						.del, .edit {
							font-size: 20rpx;
						}
						.del {
							color: #FF0000;
						}
						.edit {
							margin-left: 20rpx;
							color: #6ECA77;
						}
					}
				}
			}
		}
	}
</style>
