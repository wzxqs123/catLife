<template>
	<view class="screen-wrap">
		<view class="screen-list">
			<scroll-view scroll-y="true" class="screen-list-left">
				<view
					v-for="(item, index) in data.hotelNearbyList"
					:key="'list-left' + index"
					:id="'list-left' + index"
					class="left-item"
					:class="selLeftItem == index ? 'left-item-sel' : ''"
					@tap="scrollCon(index)"
				>
					<view v-if="isShowDrop(item)" class="left-item-drop"></view>
					<view>{{ item.nameCn }}</view>
				</view>
			</scroll-view>
			<view class="screen-list-right">
				<scroll-view v-if="selRightCon?.parentTypeNameArr.length > 1" scroll-y="true" class="parent-name-list">
					<view
						v-for="(nameItem, nameIndex) in selRightCon?.parentTypeNameArr"
						:key="'parentTypeName' + nameIndex"
						class="parent-name-list-item"
						:class="selRightCon.selParentTypeNameIndex == nameIndex ? 'parent-name-list-item-sel' : ''"
						@tap="tapParentType(nameIndex)"
					>
						{{ nameItem }}
					</view>
				</scroll-view>
				<scroll-view scroll-y="true" class="list-right-item">
					<template v-for="(nameItem, nameIndex) in selRightCon?.subHotelFilterInfos">
						<view
							v-if="nameItem.parentTypeName == selRightCon.parentTypeNameArr[selRightCon.selParentTypeNameIndex]"
							:key="'list-right-item' + nameIndex"
							class="item-con"
							@tap="selectRightItem(nameItem)"
						>
							<view class="name-word" :class="nameItem.id == filterList[0]?.filterId ? 'name-word-sel' : ''">{{ nameItem.nameCn }}</view>
							<view v-if="nameItem.id == filterList[0]?.filterId" class="item-con-icon"></view>
						</view>
					</template>
				</scroll-view>
			</view>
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
import { HotelListQuery, FilterList, HotelFilterList } from '@/api/hotel/type';

const props = defineProps<{
	regionInitList: FilterList[];
}>();
const form = ref<Partial<HotelListQuery>>(getApp().globalData.searchHotelForm);
const { data, hotelNearby } = useHotel();
const emit = defineEmits(['closePopup']);
const selLeftItem = ref(0);
const selRightCon = computed(() => {
	return data.hotelNearbyList[selLeftItem.value];
});
const filterList = ref<FilterList[]>([]);
const scrollCon = (item: number) => {
	selLeftItem.value = item;
	selRightCon.value.selParentTypeNameIndex = 0
	selRightCon.value?.subHotelFilterInfos.forEach((nameItem, nameIndex) => {
		if (nameItem.id == filterList.value[0]?.filterId) {
			selRightCon.value.selParentTypeNameIndex = selRightCon.value?.parentTypeNameArr.indexOf(nameItem.parentTypeName)
		}
	})
};
const clearSelection = () => {
	filterList.value = [];
};
const selectRightItem = (item: HotelFilterList) => {
	const { id, typeId, nameCn } = item;
	filterList.value = [
		{
			filterType: typeId,
			filterId: id,
			nameCn: nameCn
		}
	];
};
const subSelection = () => {
	emit('closePopup', filterList.value);
};

const filterInit = () => {
	filterList.value = props.regionInitList;
	data.hotelNearbyList.forEach((item, index: number) => {
		item.subHotelFilterInfos.forEach(childItem => {
			if (childItem.id == filterList.value[0]?.filterId) {
				scrollCon(index);
			}
		});
	});
};
const tapParentType = (index: number) => {
	selRightCon.value.selParentTypeNameIndex = index;
};
const isShowDrop = (item: HotelFilterList) => {
	const ids = item.subHotelFilterInfos.map(item => {
		return item.id;
	});
	if (ids.includes(filterList.value[0]?.filterId)) {
		return true;
	} else {
		return false;
	}
};
onLoad(() => {
	// 页面每次出现在屏幕上都触发
	hotelNearby({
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
			display: flex;
			height: 100%;
			.parent-name-list {
				width: 186rpx;
				background: #fafbfd;
				height: 100%;
				.parent-name-list-item {
					box-sizing: border-box;
					display: flex;
					justify-content: center;
					align-items: center;
					width: 100%;
					height: 90rpx;
					padding: 0 20rpx;
					font-size: 28rpx;
				}
				.parent-name-list-item-sel {
					color: $main-color-green;
					background-color: #fff;
				}
			}
			.list-right-item {
				flex: 1;
				height: 100%;
				.item-con {
					box-sizing: border-box;
					display: flex;
					justify-content: space-between;
					align-items: center;
					width: 100%;
					height: 90rpx;
					padding: 0 25rpx;
					font-size: 28rpx;
					.name-word {
						flex: 1;
						overflow: hidden;
						text-overflow: ellipsis;
						display: -webkit-box;
						-webkit-line-clamp: 2;
						-webkit-box-orient: vertical;
					}
					.name-word-sel {
						color: $main-color-green;
					}
					.item-con-icon {
						width: 32rpx;
						height: 32rpx;
						margin-left: 20rpx;
						background: url('../../../../static/selected-green.png') center center no-repeat;
						background-size: contain;
					}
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
