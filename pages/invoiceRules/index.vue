<template>
	<view class="container">
		<view class="list">
			<view v-for="(item, index) in list" :key="'item' + index" class="item">
				<text class="big-tit">{{item.tit}}</text>
				<view v-for="(ite, inde) in item.cons" class="cons">
					<text v-if="ite.tit" class="small-tit">{{ite.tit}}</text>
					<view class="paragraph">
						<text v-for="(paragraphCon, paragraphIndex) in ite.cons" :key="'paragraph' + paragraphIndex" class="paragraph-con">{{paragraphCon}}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
	import { ref } from 'vue'
	const list = [
		{
			tit: '一、发票开具',
			cons: [
				{
					tit: '',
					cons: [
						'1、所有商品发票(增值税普通发票和增值税电子普通发票)均由我公司(厦门嗨行旅游有限公司)负责开具，且所有开具的发票均为合法有效。',
						'2、顾客在出游归来后可以选择是否开具发票，我公司 会按照顾客的选择为顾客开具发票。',
						'3、所有商品仅按顾客实付现金金额开具发票，不包括抵用券、返利等金额部分。'
					]
				}
			]
		},
		{
			tit: '二、增值税普通发票及增值税电子普通发票',
			cons: [
				{
					tit: '1、发票抬头:',
					cons: [
						'(1)发票抬头及税号不能为空。',
						'(2)您可填写:"个人"、您的姓名、或您的单位名称。',
						'(3)三证合一的公司请填写统一社会信用代码即可请仔细核对后输入。',
						'(4)开具电子发票，需提供正确的邮箱接收电子发票。',
						'(5)我们根据您输入的信息开具增值税普通发票及增值税电子普通发票，如因信息错误，发票不能报销，我们不会受理重新开具发票的要求，请务必认真校对所填开票信息。'
					]
				},
				{
					tit: '2、发票内容:',
					cons: [
						'(1)我司开具的发票，常见抬头为:旅游费、团费、代订门票、代订车费、代订餐费。',
						'(2)赠票和通过抵用券全额支付的订单都无法开具发票。',
						'(3)发票寄回重新开具的，都需要顾客在包裹中附上说明，需提供内容如下:发票代码xxx，发票号码xxx，退回原因，重新开具的要求，发票寄回信息:收件人姓名、电话、地址、邮编、公司全称、邮编、;如果您未填写此项，我们将以收货地址作为发票的邮寄地址，同时为了及时与您联系请提供直线联系方式。联系电话:XXXXXXX'
					]
				},
				{
					tit: '温馨提醒：',
					cons: [
						'1、开具增值税普通发票的客户，开票金额需大于2000元，低于2000元且大于100元的订单，建议开具增值税电子普通发票。',
						'2、纸质发票(增值税普通发票)邮费须由客户自行承担。',
						'3、一个订单仅限开一张发票。'
					]
				}
			]
		}
	]
</script>
<style lang="scss" scoped>
	$main-color-green: #0bc071;
	.container {
		.list {
			padding: 30rpx 30rpx;
			.item {
				margin-bottom: 55rpx;
				.big-tit {
					display: block;
					margin-bottom: 38rpx;
					font-size: 36rpx;
					font-weight: bold;
				}
				.cons {
					margin-bottom: 35rpx;
					font-size: 28rpx;
					&:last-child {
						margin-bottom: 0;
					}
					.small-tit {
						font-weight: bold;
						margin-bottom: 10rpx;
					}
					.paragraph {
						.paragraph-con {
							display: block;
							line-height: 54rpx;
						}
					}
				}
			}
		}
	}
</style>
