<template>
	<view class="container">
		<view v-for="(item, index) in list" :key="index" class="pic-list">
			<view class="tit">
				{{ `${item.picType.name}(${item.itemInfo.length})` }}
			</view>
			<view class="list-cons">
				<view v-for="(picItem, picIndex) in item.itemInfo.slice(0,item.showItemNum)" :key="'pic' + picIndex" class="pic-item" @tap="lookPic(picItem.url)">
					<image :src="picItem.url" class="item-pic" mode="aspectFill" />
					<view class="gradient">{{picItem.roomsType || item.picType.name}}</view>
					<view v-if="item.isShowMore && picIndex == 5" class="more" @tap.stop="openMore(index)">
						<text>展开更多</text>
						<text class="surplus">(剩余{{item.itemInfo.length - 5}}张)</text>
					</view>
				</view>
			</view>
		</view>
		<view class="bottom-tips">图片仅供参考，具体情况，请以酒店实际为准</view>
		<view class="bottom-but">
			<view class="look-money" @tap="returnDet">查看房型报价</view>
		</view>
	</view>
</template>
<script>
	import { hotelList } from '@/api/index'
	import { mapGetters } from 'vuex'
	export default {
		data() {
			return {
				form: getApp().globalData.searchHotelForm, // 酒店搜索条件表单
				hotelIds: '', // 酒店id
				list: [], // 展示的图片列表
				picList: [],
				rooms: [], // 房型编号
				navList: [], // 头部导航列表
				// 图片类型
				picType: [
					{
						value: 1,
						name: '餐厅'
					},
					{
						value: 2,
						name: '休闲'
					},
					{
						value: 3,
						name: '会议室'
					},
					{
						value: 5,
						name: '外观'
					},
					{
						value: 6,
						name: '大堂/接待台'
					},
					{
						value: 8,
						name: '客房'
					},
					{
						value: 10,
						name: '其他'
					},
					{
						value: 11,
						name: '公共区域'
					},
					{
						value: 12,
						name: '周边景点'
					}
				]
			}
		},
		onLoad(option) {
			this.hotelIds = option.hotelIds
			this.fetchData()
		},
		computed: {
			...mapGetters([
			  't'
			])
		},
		methods: {
			fetchData() {
				hotelList({
					context: {
						method: "hotel.detail",
					},
					data: {
						arrivalDate: this.form.arrivalDate,
						departureDate: this.form.departureDate,
						hotelIds: this.hotelIds,
						options: '1,2,3,4'
					},
				}).then(res => {
					this.picList = res.Hotels[0].Images
					this.rooms = res.Hotels[0].Rooms
					this.navList = this.picList.map(item => {
						return item.Type
					})
					this.navList = Array.from(new Set(this.navList)) // 去重
					this.listHandle()
				})
			},
			listHandle() {
				const _that = this
				this.list = this.navList.map(item => {
					let itemInfo = []
					_that.picList.forEach(picListItem => {
						if (item == picListItem.Type) {
							let roomsType
							if (_that.rooms.length && picListItem.RoomId) {
								roomsType = _that.rooms.find(roomsItem => {
									if (roomsItem.RoomId == picListItem.RoomId) {
										return roomsItem
									} else {
										return {
											Name: ''
										}
									}
								}).Name
							} else {
								roomsType = ''
							}
							itemInfo.push({
								url: picListItem.Locations.find(locationsItem => locationsItem.SizeType == 1).Url,
								roomsType
							})
						}
					})
					let picType
					picType = this.picType.find(picTypeIitem => {
						if (picTypeIitem.value == item) {
							return picTypeIitem
						}
					})
					return {
						picType,
						itemInfo,
						isShowMore: itemInfo.length > 6? true:false,
						showItemNum: 6
					}
				})
			},
			// 展开更多
			openMore(index) {
				this.list[index].isShowMore = false
				this.list[index].showItemNum = this.list[index].itemInfo.length
			},
			// 查看图片
			lookPic(url) {
				let picAllList = []
				this.list.forEach(item => {
					item.itemInfo.forEach(locationsItem => {
						picAllList.push(locationsItem.url.replace(/Hotel350_350/g, 'Hotel960_640'))
					})
				})
				const arrPicUrl = url.replace(/Hotel350_350/g, 'Hotel960_640')
				let current = picAllList.indexOf(arrPicUrl)
				uni.previewImage({
					current,
					urls: picAllList
				})
			},
			// 查看房型报价
			returnDet() {
				uni.navigateBack()
			}
		}
	}
</script>
<style lang="scss" scoped>
	$main-color-green: #0bc071;
	.container {
		.pic-list {
			padding: 32rpx 16rpx 0rpx;
			margin-bottom: 56rpx;
			.tit {
				padding-left: 8rpx;
				margin-bottom: 32rpx;
				font-weight: bold;
				font-size: 32rpx;
			}
			.list-cons {
				display: flex;
				flex-flow: row wrap;
				justify-content: space-between;
				.pic-item {
					position: relative;
					margin-bottom: 16rpx;
					.item-pic {
						display: block;
						width: 350rpx;
						height: 350rpx;
					}
					.gradient {
						position: absolute;
						bottom: 0;
						width: 326rpx;
						height: 56rpx;
						padding: 36rpx 0 0 24rpx;
						font-size: 28rpx;
						color: #fff;
						background-image: -webkit-gradient(linear,left top,left bottom,from(rgba(0,0,0,0)),to(rgba(0,0,0,.5)));
						background-image: -webkit-linear-gradient(top,rgba(0,0,0,0),rgba(0,0,0,.5));
						background-image: -o-linear-gradient(top,rgba(0,0,0,0) 0,rgba(0,0,0,.5) 100%);
						background-image: linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.5));
					}
					.more {
						z-index: 2;
						position: absolute;
						top: 0;
						left: 0;
						display: flex;
						flex-flow: column wrap;
						justify-content: center;
						align-items: center;
						width: 100%;
						height: 100%;
						background: hsla(0,0%,100%,.85);
						font-size: 28rpx;
						color: #797c8d;
						.surplus {
							font-size: 24rpx;
						}
					}
				}
			}
		}
		.bottom-tips {
			padding: 50rpx 50rpx 186rpx;
			text-align: center;
			color: #a7acb7;
			font-size: 24rpx;
		}
		.bottom-but {
			position: fixed;
			bottom: 0;
			left: 0;
			display: flex;
			justify-content: center;
			align-items: center;
			width: 100%;
			height: 135rpx;
			background-color: #fff;
			border-top: 1rpx solid #ececec;
			.look-money {
				width: 510rpx;
				height: 88rpx;
				text-align: center;
				line-height: 88rpx;
				font-weight: bold;
				font-size: 34rpx;
				color: #fff;
				background-color: $main-color-green;
				border-radius: 45rpx;
			}
		}
	}
</style>
