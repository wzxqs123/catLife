<template>
	<view class="price-starLevel">
		<view class="popup-con">
			<view class="popup-price">
				<view class="tit">
					<view class="name">价格区间</view>
					<view class="price">{{ showSliderRange() }}</view>
				</view>
				<view class="popup-slider-range">
					<SliderRange
						:value="rangeValue"
						:min="data.priceInfo.min"
						:max="data.priceInfo.max + sliderObj.step"
						:step="sliderObj.step"
						:bar-height="3"
						:tipVisible="false"
						background-color="#EEEEF6"
						active-color="#0bc071"
						:decorationVisible="true"
						@change="handleRangeChange"
					></SliderRange>
					<view class="range-min">{{ data.priceInfo.min }}</view>
					<view class="range-max">{{ `${data.priceInfo.max}以上` }}</view>
				</view>
				<view class="list">
					<view
						v-for="(item, index) in data.priceInfo.tags"
						:key="'price' + index"
						class="item"
						:class="item.lowRate == form.lowRate && item.highRate == form.highRate ? 'sel-item' : ''"
						@tap="selPriceItem(item, index)"
					>
						{{ item.value }}
					</view>
				</view>
			</view>
			<view class="popup-star-level">
				<view class="tit"><view class="name">星级（可多选）</view></view>
				<view class="list">
					<uni-data-checkbox
						mode="tag"
						multiple
						v-model="selstarRate"
						:localdata="starList"
						selectedTextColor="#0bc071"
						selectedColor="#eafff8"
						:map="{ text: 'label', value: 'value' }"
					></uni-data-checkbox>
				</view>
			</view>
			<view class="operation-but">
				<view class="empty" @tap="clearSelection">清空选择</view>
				<button type="default" class="determine" @tap="substartPrice">确定</button>
			</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { ref, defineEmits, computed } from 'vue';
import { onShow } from "@dcloudio/uni-app";
import { useDictArr } from '@/utils/dict/dict';
import { useHotel } from '@/api/hotel/hotel';
import { HotelListQuery, Tag } from '@/api/hotel/type';
import SliderRange from '@/components/primewind-sliderrange/components/primewind-sliderrange/index.vue';

const selstarRate = ref<string[]>([]);
const { data, priceRange } = useHotel();
const form = ref<Partial<HotelListQuery>>({});
const emit = defineEmits(['closePopup']);
const sliderObj = ref({
	step: 50
});
const starList = useDictArr('APP_TRAVEL_HOTEL_STAR');
const rangeValue = computed(() => {
	const min = form.value.lowRate ?? 0
	const max = form.value.highRate || (data.priceInfo.max + sliderObj.value.step)
	return [min, max];
});

const initStarLevel = () => {
	form.value = JSON.parse(JSON.stringify(getApp().globalData.searchHotelForm))
	selstarRate.value = form.value.starRate.split(',');
	priceRange()
}
// 选择价格子项
const selPriceItem = (item: Tag, index: number) => {
	if (item.lowRate == form.value.lowRate && item.highRate == form.value.highRate) {
		form.value.lowRate = undefined;
		form.value.highRate = undefined;
	} else {
		form.value.lowRate = item.lowRate;
		form.value.highRate = item.highRate;
	}
};
// 价格星级-确定
const substartPrice = () => {
	form.value.starRate = selstarRate.value.join(',');
	if (form.value.highRate == (data.priceInfo.max + sliderObj.value.step)) {
		form.value.highRate = undefined
	}
	if (form.value.lowRate == data.priceInfo.min) {
		form.value.lowRate = undefined
	}
	emit('closePopup', form.value);
};
// 清空选择
const clearSelection = () => {
	// 清空价格
	form.value.lowRate = undefined;
	form.value.highRate = undefined;
	// 清空星级
	selstarRate.value = [];
};
const handleRangeChange = (e: number[]) => {
	form.value.lowRate = e[0]
	form.value.highRate = e[1]
};
const showSliderRange = () => {
	if ((form.value.lowRate == data.priceInfo.min && form.value.highRate == (data.priceInfo.max + sliderObj.value.step)) || (!form.value.lowRate && !form.value.highRate)) {
		return ''
	} else if ((form.value.lowRate == data.priceInfo.min || !form.value.lowRate) && form.value.highRate != (data.priceInfo.max + sliderObj.value.step)) {
		return `￥${form.value.highRate}以下`
	} else if (form.value.lowRate != data.priceInfo.min && (form.value.highRate == (data.priceInfo.max + sliderObj.value.step) || !form.value.highRate)) {
		return `￥${form.value.lowRate}以上`
	} else {
		return `￥${form.value.lowRate} - ${form.value.highRate}`
	}
}
onShow(() => {
  // 页面每次出现在屏幕上都触发

});
defineExpose({
	clearSelection,
	initStarLevel
})
</script>

<style lang="scss" scoped>
.price-starLevel {
	.popup-con {
		padding: 0 14rpx 0 24rpx;
		.popup-price {
			margin-bottom: 24rpx;
			.popup-slider-range {
				position: relative;
				.range-min {
					position: absolute;
					left: 10rpx;
					top: 15rpx;
					font-size: 26rpx;
				}
				.range-max {
					position: absolute;
					right: 0rpx;
					top: 15rpx;
					font-size: 26rpx;
				}
			}
		}
		.popup-price,
		.popup-star-level {
			.list {
				display: flex;
				flex-flow: row wrap;
				.item,
				:deep(.checklist-box) {
					width: 168rpx;
					height: 80rpx;
					padding: 0;
					margin-top: 0;
					margin-right: 10rpx;
					margin-bottom: 10rpx;
					background-color: #f5f5f5;
					border: none;
					font-size: 24rpx;
					color: #666;
					text-align: center;
					line-height: 80rpx;
					border-radius: 5rpx;
					.checklist-content {
						justify-content: center;
					}
				}
				.sel-item {
					color: #0bc071;
					background-color: #eafff8;
				}
			}
		}
		.tit {
			display: flex;
			margin-bottom: 30rpx;
			font-size: 28rpx;
			.name {
				font-weight: bold;
			}
			.price {
				margin-left: 15rpx;
				color: #0bc071;
			}
		}
		.operation-but {
			display: flex;
			flex-flow: row nowrap;
			justify-content: space-between;
			align-items: center;
			padding: 40rpx 0 20rpx;
			.empty {
				padding: 0 28rpx;
				font-size: 28rpx;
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
}
</style>
