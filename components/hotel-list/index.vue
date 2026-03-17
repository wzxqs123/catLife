<template>
	<view class="container">
		<view class="list">
			<view v-for="(item, index) in listData" :key="'browse' + index" class="browse-history-item" @tap="goHotelDet(item, index)">
				<view v-if="props.isEdit" class="choice"><view class="icon" :class="item.isSel ? 'check' : 'uncheck'"></view></view>
				<view class="item-left">
					<view v-if="item.OtaHotelOther.HotelOwnType" :class="'brand-corner' + item.OtaHotelOther.HotelOwnType"></view>
					<image
						v-if="item.OtaHotelOther?.picUrl || (item.Images && item.Images.length)"
						:src="item.OtaHotelOther?.picUrl || item.Images[0].Locations[0].Url"
						class="hotel-pic"
						mode="aspectFill"
					/>
					<text v-else class="np-hotel-pic">嗨猫生活</text>
				</view>
				<view class="item-right" :class="item.OtaHotelOther.HotelPrice?.lowestPrice ? '' : 'grey-typeface'">
					<view class="name">
						<text class="name-cons">{{ item.Detail.HotelName }}</text>
						<text class="category">{{ categoryName(item.Detail.Category) }}</text>
					</view>
					<view v-if="item.OtaHotelOther.commentDes" class="evaluate">
						<view class="summary-score">
							<text>{{ item.Detail.ServiceRank.SummaryScore }}</text>
						</view>
						<view class="comment-des">{{ item.OtaHotelOther.commentDes }}</view>
						<text v-if="item.OtaHotelOther.commentMainTag" class="comment-maintag">-{{ item.OtaHotelOther.commentMainTag }}</text>
						<text class="consume-count">{{ item.OtaHotelOther.consumeCount || item.OtaHotelOther.commentCount }}</text>
					</view>
					<view class="seat">
						<view v-if="item.Distance" class="seat-distance">
							距离您直线距
							<text class="distance-num">{{ item.Distance >= 1000 ? (item.Distance / 1000).toFixed(1) + '公里' : Number(item.Distance).toFixed(1) + '米' }}</text>
						</view>
					</view>
					<view class="seat">{{ item.OtaHotelOther.newReasonText || `${item.Detail.Address} | ${item.Detail.BusinessZoneName}` }}</view>
					<view class="facilities">
						<template v-if="item.Facilities">
							<text v-for="(facilitiesItem, facilitiesIndex) in item.Facilities.split(',')" :key="'facilities' + facilitiesIndex" class="facilitiesp-cons">
								{{ facilitiesList[facilitiesItem - 1] }}
							</text>
						</template>
						<template v-else>
							<template v-if="item.OtaHotelOther.Tags">
								<text v-for="(tagsItem, tagsIndex) in item.OtaHotelOther.Tags" :key="'tags' + tagsIndex" class="facilitiesp-cons">{{ tagsItem }}</text>
							</template>
						</template>
					</view>
					<view v-if="item.OtaHotelOther.HotelPrice?.lowestPrice" class="price">
						<view v-if="item.OtaHotelOther.HotelPrice?.minPriceSubCouponPromotionBefore" class="original-price">
							¥{{ item.OtaHotelOther.HotelPrice?.minPriceSubCouponPromotionBefore }}
						</view>
						<view class="lowest-price">
							<text class="money-sym">¥</text>
							<text class="low-rate">{{ Math.ceil(item.OtaHotelOther.HotelPrice?.lowestPrice) }}</text>
							起
						</view>
					</view>
					<view v-else class="full-room">满房</view>
				</view>
			</view>
		</view>
		<view v-if="props.isEdit" class="list-bottom">
			<view class="all-check" @tap="allCheckHandle">
				<view class="icon" :class="isAllCheck ? 'check' : 'uncheck'"></view>
				<text class="icon-con">全选</text>
			</view>
			<view class="del" @tap="delItem">删除</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
import {
	ref,
	defineProps,
	defineEmits,
	watch
} from 'vue'
const emit = defineEmits(['goHotelDet', 'delItem'])
const props = defineProps({
	list: {
		type: Array,
		default: []
	},
	isEdit: {
		type: Boolean,
		default: false
	},
	isLoading: {
		type: Boolean,
		default: false
	}
})

const listData = ref([])
const isAllCheck = ref(false) // 是否全选
watch([() => props.list], (newVal, oldVal) => {
	listData.value = props.list
})
const facilitiesList = ref(getApp().globalData.facilitiesList)

// 推荐级别返回名称
const categoryName = (value) => {
	return getApp().globalData.categoryList.find(item => item.value == value)?.typeName
}
// 点击子项
const goHotelDet = (item, index) => {
	if (props.isEdit) {
		// 选中
		listData.value[index].isSel = !item.isSel

		let allCheckState = []
		listData.value.forEach(item => {
			if (item.isSel) {
				allCheckState.push(item)
			}
		})
		if (allCheckState.length == listData.value.length) {
			isAllCheck.value = true
		} else {
			isAllCheck.value = false
		}
	} else {
		emit('goHotelDet', item)
	}
}
// 点击全选
const allCheckHandle = () => {
	isAllCheck.value = !isAllCheck.value
	listData.value.forEach(item => {
		item.isSel = isAllCheck.value
	})
}
// 删除
const delItem = () => {
	let hotelIds = []
	listData.value.forEach(item => {
		if (item.isSel) {
			hotelIds.push(item.HotelId)
		}
	})
	emit('delItem', hotelIds)
}
</script>

<style lang="scss" scoped>
$main-color-green: #0bc071;

.grey-typeface {
	color: #a7acb7 !important;

	.summary-score {
		&::before {
			background-color: rgba(167, 172, 183, 0.5) !important;
		}
	}
}

.list {
	.browse-history-item {
		display: flex;
		flex-flow: row nowrap;
		padding: 20rpx;

		.choice {
			display: flex;
			align-items: center;
			flex-shrink: 0;
			width: 66rpx;

			.icon {
				width: 44rpx;
				height: 44rpx;
			}
		}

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
			flex-grow: 1;

			.name {
				.name-cons {
					font-size: 32rpx;
					font-weight: bold;
					line-height: 44rpx;
				}

				.category {
					margin-left: 10rpx;
					font-size: 20rpx;
					color: #797c8d;
				}
			}

			.evaluate {
				position: relative;
				overflow: hidden;
				white-space: nowrap;
				max-width: 475rpx;
				display: flex;
				flex-flow: row nowrap;
				align-items: flex-end;

				&::after {
					position: absolute;
					top: 0;
					right: 0;
					content: '';
					width: 25rpx;
					height: 100%;
					background: -webkit-linear-gradient(right, #fff, hsla(0, 0%, 100%, 0.1)) !important;
				}

				.summary-score {
					position: relative;
					font-size: 36rpx;
					margin-right: 10rpx;
					font-weight: bold;

					&::before {
						content: '';
						position: absolute;
						bottom: 4rpx;
						width: 100%;
						height: 12rpx;
						background-color: #37ebb4;
						left: 0;
						z-index: 1;
					}

					text {
						position: relative;
						z-index: 2;
					}
				}

				.comment-des {
					font-size: 30rpx;
					font-weight: bold;
				}

				.comment-maintag,
				.consume-count {
					margin-right: 10rpx;
					font-size: 24rpx;
				}

				.consume-count {
					color: #717886;
				}
			}

			.seat {
				margin-top: 14rpx;
				color: #717886;
				font-size: 24rpx;

				// .seat-distance {
				// 	.distance-num {
				// 		color: #FF1744;
				// 	}
				// }
				.line {
					margin: 0 10rpx;
				}
			}

			.facilities {
				margin-top: 14rpx;
				display: flex;
				flex-flow: row wrap;

				.facilitiesp-cons {
					height: 32rpx;
					padding: 0 6rpx;
					margin: 0 8rpx 6rpx 0;
					font-size: 20rpx;
					color: rgb(232, 132, 88);
					line-height: 32rpx;
					text-align: center;
					border: 1px solid rgb(255, 222, 208);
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

.list-bottom {
	position: fixed;
	bottom: 0;
	display: flex;
	flex-flow: row nowrap;
	justify-content: space-between;
	align-items: center;
	width: 710rpx;
	background: #fff;
	padding: 20rpx;
	border-top: 2rpx solid #ececec;

	.all-check {
		display: flex;
		flex-flow: row nowrap;
		align-items: center;

		.icon {
			width: 44rpx;
			height: 44rpx;
			margin-right: 22rpx;
		}

		.icon-con {
			font-weight: 700;
			font-size: 32rpx;
		}
	}

	.del {
		width: 546rpx;
		height: 72rpx;
		background-color: $main-color-green;
		text-align: center;
		line-height: 72rpx;
		color: #fff;
		font-weight: 700;
		border-radius: 36rpx;
	}
}
</style>
