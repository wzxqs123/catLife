<template>
	<view class="container">
		<view class="list-head">
			<text v-for="(item, index) in listHead" :key="'head' + index" class="list-head-item">{{item}}</text>
		</view>
		<view class="list-con">
			<view v-for="(item, index) in list" :key="'item' + index" class="item">
				<text class="item-con">{{item.time}}</text>
				<text class="item-con">{{item.type}}</text>
				<text class="item-con">{{item.money}}</text>
				<text class="item-con">{{item.state}}</text>
				<text class="item-con">{{item.operate}}</text>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
	import { ref } from 'vue'
	const listHead = ref(['提交时间', '开票方式', '发票金额', '发票状态', '操作'])
	const list = ref([
		{
			time: '2022-06-01 12:58',
			type: '开票方式',
			money: '￥256',
			state: '开票失败',
			operate: '操作'
		}
	])
</script>
<style lang="scss" scoped>
	$main-color-green: #0bc071;
	.container {
		.list-head {
			display: flex;
			flex-flow: row nowrap;
			border-bottom: 1rpx solid #E1E1E1;
			&-item {
				width: 20%;
				height: 80rpx;
				text-align: center;
				line-height: 80rpx;
				font-size: 24rpx;
			}
		}
		.list-con {
			.item {
				display: flex;
				border-bottom: 1rpx solid #E1E1E1;
				&:last-child {
					border-bottom: none;
				}
				.item-con {
					display: flex;
					justify-content: center;
					align-items: center;
					width: 20%;
					height: 80rpx;
					text-align: center;
					font-size: 24rpx;
				}
			}
		}
	}
</style>
