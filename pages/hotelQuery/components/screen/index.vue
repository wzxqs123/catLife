<template>
	<view class="screen-wrap">
		<view class="screen-list">
			<scroll-view scroll-y="true" class="screen-list-left">
				<view
					v-for="(item, index) in data.hotelFilterList"
					:key="'list-left' + index"
					:id="'list-left' + index"
					class="left-item"
					:class="selLeftItem == index ? 'left-item-sel' : ''"
					@tap="scrollCon(index)"
				>
					<view v-if="item.selFilterList.length" class="left-item-drop"></view>
					<view>{{ item.nameCn }}</view>
				</view>
			</scroll-view>
			<scroll-view scroll-y="true" class="screen-list-right" scroll-with-animation :scroll-into-view="rightConId">
				<view v-for="(item, index) in data.hotelFilterList" :key="'list-right' + index" :id="'list-right' + index" class="right-item">
					<view class="right-item-tit">
						<view class="tit-name" :class="selLeftItem == index ? 'tit-name-sel' : ''">{{ item.nameCn }}</view>
						<view v-if="item.subHotelFilterInfos.length > 6" class="tit-operate" @tap="expandList(item)">
							<view class="tit-operate-word">{{ item.isExpand ? '收起' : '更多' }}</view>
							<view class="tit-operate-icon" :class="item.isExpand ? 'tit-operate-retract' : 'tit-operate-more'"></view>
						</view>
					</view>
					<view class="right-item-list" :class="item.isExpand ? '' : 'right-item-list-retract'">
						<uni-data-checkbox
							mode="tag"
							multiple
							v-model="item.selFilterList"
							:localdata="item.subHotelFilterInfos"
							selectedTextColor="#0bc071"
							textColor="#333333"
							selectedColor="#eafff8"
							backgroundColor="#F6F7FB"
							:map="{ text: 'nameCn', value: 'id' }"
							@change="selFilterListChange(item)"
						></uni-data-checkbox>
					</view>
				</view>
			</scroll-view>
		</view>
		<view class="drop-button">
			<view class="empty" @tap="clearSelection">清空选择</view>
			<button type="default" class="determine" @tap="subSelection">确定</button>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { onLoad } from '@dcloudio/uni-app';
import { useHotel } from '@/api/hotel/hotel';
import { HotelListQuery, HotelFilterList, FilterList } from '@/api/hotel/type';

const props = defineProps<{
	screenInitList: FilterList[];
}>();
const form = ref<Partial<HotelListQuery>>(getApp().globalData.searchHotelForm);
const { data, hotelFilter } = useHotel();
const emit = defineEmits(['closePopup']);
const rightConId = ref('');
const selLeftItem = ref(0);
const filterList = computed(() => {
	let list = [];
	data.hotelFilterList.forEach(item => {
		item.subHotelFilterInfos.forEach(childItem => {
			item.selFilterList.forEach(selFilterItem => {
				if (childItem.id == selFilterItem) {
					list.push({
						filterType: childItem.typeId,
						filterId: childItem.id,
						nameCn: childItem.nameCn
					});
				}
			});
		});
	});
	return list;
});
const scrollCon = (item: number) => {
	selLeftItem.value = item;
	rightConId.value = 'list-right' + item;
};
const clearSelection = () => {
	data.hotelFilterList.forEach(item => {
		item.selFilterList = [];
	});
};
const subSelection = () => {
	emit('closePopup', filterList.value);
};
const expandList = (item: HotelFilterList) => {
	item.isExpand = !item.isExpand;
};
const selFilterListChange = (item: HotelFilterList) => {
	if (!item.selectMode) {
		if (item.selFilterList.length > 1) {
			const oldSelFilterIndex = item.selFilterList.indexOf(item.lastSelFilterList[0]);
			item.selFilterList.splice(oldSelFilterIndex, 1);
		}
		item.lastSelFilterList = item.selFilterList;
	}
};
const filterInit = () => {
	const initIdList = props.screenInitList.map(item => {
		return item.filterId;
	});
	let isAssignment = true;
	data.hotelFilterList.forEach((item, index: number) => {
		item.selFilterList = [];
		item.subHotelFilterInfos.forEach(childItem => {
			if (initIdList.indexOf(childItem.id) != -1) {
				item.selFilterList.push(childItem.id);
				if (isAssignment) {
					scrollCon(index);
					isAssignment = false;
				}
			}
		});
	});
};
onLoad(() => {
	// 页面每次出现在屏幕上都触发
	hotelFilter({
		cityId: form.value.cityId
	});
});
defineExpose({
	filterInit
});
</script>

<style lang="scss" scoped>
.screen-wrap {
	.screen-list {
		display: flex;
		height: 700rpx;
		.screen-list-left {
			width: 186rpx;
			background: #f2f3f8;
			height: 100%;
			.left-item {
				box-sizing: border-box;
				display: flex;
				justify-content: center;
				align-items: center;
				width: 100%;
				height: 90rpx;
				padding: 0 20rpx;
				font-size: 28rpx;
				.left-item-drop {
					width: 10rpx;
					height: 10rpx;
					margin-right: 10rpx;
					background-color: $main-color-green;
					border-radius: 50%;
				}
			}
			.left-item-sel {
				color: $main-color-green;
				background-color: #fff;
			}
		}
		.screen-list-right {
			flex: 1;
			overflow: scroll;
			margin-left: 20rpx;
			.right-item {
				padding-bottom: 30rpx;
				.right-item-tit {
					display: flex;
					justify-content: space-between;
					align-items: flex-end;
					padding-top: 30rpx;
					margin-bottom: 20rpx;
					.tit-name {
						font-size: 34rpx;
						font-weight: bold;
					}
					.tit-name-sel {
						color: $main-color-green;
					}
					.tit-operate {
						display: flex;
						justify-content: center;
						align-items: center;
						padding-right: 30rpx;
						.tit-operate-word {
							font-size: 26rpx;
							color: #435984;
						}
						.tit-operate-icon {
							margin-left: 8rpx;
							width: 32rpx;
							height: 32rpx;
						}
						.tit-operate-retract {
							background: url('https://mpres.hoimore.com/elong/up.png') center center no-repeat;
							background-size: contain;
						}
						.tit-operate-more {
							background: url('https://mpres.hoimore.com/elong/down.png') center center no-repeat;
							background-size: contain;
						}
					}
				}
				.right-item-list-retract {
					overflow: hidden;
					height: 182rpx;
				}
			}
		}
	}
	.drop-button {
		display: flex;
		flex-flow: row nowrap;
		justify-content: space-between;
		align-items: center;
		padding: 20rpx 0 20rpx;
		.empty {
			height: 72rpx;
			padding: 0 28rpx;
			font-size: 28rpx;
			line-height: 72rpx;
			color: #797c8d;
		}
		.determine {
			width: 500rpx;
			height: 72rpx;
			background-color: $main-color-green;
			color: #fff;
			font-size: 38rpx;
			line-height: 72rpx;
			border-radius: 45rpx;
			&::after {
				border: none;
			}
		}
	}
}
</style>
