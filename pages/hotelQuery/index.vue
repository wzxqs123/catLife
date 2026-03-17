<template>
	<view class="hotel-query-container">
		<uni-nav-bar left-icon="left" :statusBar="true" :border="false" :fixed="true" @clickLeft="leftReturn">
			<template>
				<view class="city-name" @click="goCitySearch">
					<view>{{ form.cityName }}</view>
					<view class="city-name-icon"></view>
				</view>
			</template>
		</uni-nav-bar>
		<view :style="{ top: titleBarHeight + 44 + 'px' }" class="fixed-header">
			<view class="header-layer">
				<HeadSearch></HeadSearch>
				<view class="filter">
					<view
						v-for="(item, index) in filterList"
						:key="'filter' + index"
						class="filter-item"
						:class="[item.class, selFilter == index ? 'filter-selitem' : '']"
						@tap="tapFilter(index)"
					>
						<text>{{ item.name }}</text>
						<!-- 图标 -->
						<view :class="selFilter == index ? 'up-icon' : 'down-icon'"></view>
					</view>
				</view>
				<!-- <view class="vice-filter"></view> -->
			</view>
			<view v-show="selFilter != -1" class="filter-cons" :style="{ height: shadowHeight + 'px' }" @tap="closeFilter">
				<view class="float-layout_container" @tap.stop>
					<view v-show="selFilter == 0" class="layout-body"><Screen ref="screenRef" :screenInitList="screenFilterList" @closePopup="closeScreen"></Screen></view>
					<view v-show="selFilter == 1" class="layout-body"><Region ref="regionRef" :regionInitList="regionFilterList" @closePopup="closeRegion"></Region></view>
					<view v-show="selFilter == 2" class="filter-star-level"><PriceStarLevel ref="priceStarLevelRef" @closePopup="closeStarLevel"></PriceStarLevel></view>
					<view v-show="selFilter == 3"><IntellectSort ref="intellectSort" @closePopup="closeFilter"></IntellectSort></view>
				</view>
			</view>
		</view>
		<view class="list-top-content">
			<HotelLists :list="data.hotelList"></HotelLists>
			<view v-show="!data.hotelList.length" class="no-hotel-info">抱歉，暂无相关酒店</view>
			<view v-if="showLoadMore && data.hotelList.length" class="uni-loadmore">{{ loadMoreText }}</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import { HotelListQuery, FilterList } from '@/api/hotel/type';
import { useHotel } from '@/api/hotel/hotel';
import { onLoad, onReachBottom, onUnload } from '@dcloudio/uni-app';
import { useDictArr } from "@/utils/dict/dict";
import HeadSearch from './components/head-search/index.vue';
import Screen from "./components/screen/index.vue";
import Region from "./components/region/index.vue";
import PriceStarLevel from '@/components/price-starLevel/index';
import IntellectSort from "./components/intellect-sort/index.vue";
import HotelLists from "./components/hotel-list/index";

// 阴影高度
const shadowHeight = uni.getSystemInfoSync()['screenHeight'];
const form = ref<Partial<HotelListQuery>>(getApp().globalData.searchHotelForm);
const starList = useDictArr("APP_TRAVEL_HOTEL_STAR");
const sortList = useDictArr('APP_SORT_LIST');
const { data, getHotelList } = useHotel();
const titleBarHeight = ref(getApp().globalData.TitleBar_Height);
const priceStarLevelRef = ref();
const screenRef = ref()
const regionRef = ref()
const selFilter = ref(-1); // 当前选中的筛选项信息
const screenFilterList = ref<FilterList[]>([])
const regionFilterList = ref<FilterList[]>([])
const showLoadMore = ref<boolean>(false); // 是否显示加载更多
const loadMoreText = ref("加载中...");
const isResetpageNum = ref(true)
const filterList = computed(() => {
	return [
		{
			name: screenFilterShow(),
			class: screenFilterShow() == '筛选'? '':'filter-selitem'
		},
		{
			name: screenRegionShow(),
			class: screenRegionShow() == '区域位置'? '':'filter-selitem'
		},
		{
			name: getPriceShow(),
			class: getPriceShow() == '价格星级'? '':'filter-selitem'
		},
		{
			name: sortShow(),
			class: sortShow() == '智能排序'? '':'filter-selitem'
		}
	];
});


// 重新搜索
const againSearch = () => {
	if (isResetpageNum.value && form.value.pageNum != 1) {
		return form.value.pageNum = 1;
	}
	getHotelList(form.value).then(() => {
		isResetpageNum.value = true
		if (data.hotelList.length != data.hotelListTotal) {
			loadMoreText.value = '加载更多';
		}
	}) // 请求酒店列表
};
const goCitySearch = () => {
	uni.navigateTo({
		url: '/pages/citySearch/index'
	});
};
const leftReturn = () => {
	uni.navigateBack();
};
const tapFilter = (index: number) => {
	if (selFilter.value == index) {
		selFilter.value = -1;
	} else {
		selFilter.value = index;
		if (selFilter.value == 0) {
			screenRef.value.filterInit();
		} else if (selFilter.value == 1) {
			regionRef.value.filterInit();
		} else if (selFilter.value == 2) {
			priceStarLevelRef.value.initStarLevel();
		}
	}
};
const closeScreen = (val: FilterList[]) => {
	screenFilterList.value = val
	closeFilter()
}
const screenFilterShow = () => {
	const resNameArr = screenFilterList.value.map((item) => {
		return item.nameCn
	})
	return resNameArr.join(',') || '筛选'
}
const closeRegion = (val: FilterList[]) => {
	regionFilterList.value = val
	closeFilter()
}
const screenRegionShow = () => {
	const resNameArr = regionFilterList.value.map((item) => {
		return item.nameCn
	})
	return resNameArr.join(',') || '区域位置'
}
const closeFilter = () => {
	selFilter.value = -1;
}
const getPriceShow = () => {
  if (!form.value.lowRate && !form.value.highRate && !form.value.starRate) {
    return "价格星级";
  } else if (
    !form.value.lowRate &&
    form.value.highRate
  ) {
    return `￥${form.value.highRate}以下`;
  } else if (
    form.value.lowRate &&
    !form.value.highRate
  ) {
    return `￥${form.value.lowRate}以上`;
  } else if (form.value.lowRate && form.value.highRate) {
    return `￥${form.value.lowRate} - ${form.value.highRate}`;
  } else if (!form.value.lowRate && !form.value.highRate && form.value.starRate) {
	  const starRateArr = form.value.starRate?.split(",");
	  const nameArr = [];
	  starList.value.forEach((item) => {
	    if (starRateArr.includes(item.value)) {
	      nameArr.push(item.label);
	    }
	  });
	  return nameArr.join(",");
  }
};
const sortShow = () => {
	let resName = ''
	sortList.value.forEach((item) => {
		if (item.value == form.value.sort) {
			resName = item.label
		}
	})
	return resName
}
const closeStarLevel = (val: HotelListQuery) => {
	const { lowRate, highRate, starRate } = val;
	form.value.lowRate = lowRate;
	form.value.highRate = highRate;
	form.value.starRate = starRate;
	closeFilter()
};
const cleanFilter = () => {
	screenFilterList.value = []
	regionFilterList.value = []
}
onLoad(() => {
	cleanFilter()
})
onReachBottom(() => {
  showLoadMore.value = true;
  if (data.hotelList.length >= data.hotelListTotal) {
    loadMoreText.value = '我是有底线的!';
    return;
  }

  setTimeout(() => {

	isResetpageNum.value = false
    form.value.pageNum += 1;
    // getHotelList(form.value); // 请求酒店列表
  }, 300);
});
onUnload(() => {
  form.value.pageNum = 1;
  loadMoreText.value = '加载更多';
  showLoadMore.value = false;
  isResetpageNum.value = true
});
watch(form.value, () => {
	againSearch();
});
watch([screenFilterList, regionFilterList], () => {
	form.value.filterList = [...screenFilterList.value, ...regionFilterList.value]
})
</script>

<style lang="scss">
page {
	background-color: #fff;
}
.hotel-query-container {
	.down-icon,
	.up-icon {
		width: 15rpx;
		height: 10rpx;
		margin-left: 8rpx;
	}
	.down-icon {
		background: url('../../static/arrow-down.png') center center no-repeat;
		background-size: contain;
	}

	.sel-down-icon {
		background: url('https://mpres.hoimore.com/elong/down-white.png') center center no-repeat;
		background-size: contain;
	}

	.up-icon {
		background: url('../../static/arrow-up-green.png') center center no-repeat;
		background-size: contain;
	}
	.input-cons {
		:deep(.uni-searchbar) {
			padding: 0;

			.uni-searchbar__box {
				height: 48rpx;
				padding-top: 0;
				padding-bottom: 0;
			}
		}
	}
	.city-name {
		display: flex;
		justify-content: center;
		align-items: center;
		width: 100%;
		height: 100%;
		font-size: 32rpx;
		font-weight: bold;
	}
	.city-name-icon {
		width: 15rpx;
		height: 10rpx;
		margin-left: 5rpx;
		background: url('../../static/arrow-down.png') center center no-repeat;
		background-size: contain;
	}

	.fixed-header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 999;

		.header-layer {
			position: relative;
			background-color: #fff;
		}

		.filter {
			display: flex;
			flex-flow: row nowrap;
			position: relative;
			height: 95rpx;
			border-bottom: 1rpx solid #ececec;

			.filter-item {
				display: flex;
				flex-flow: row nowrap;
				justify-content: center;
				align-items: center;
				width: 25%;
				font-size: 26rpx;

				text {
					overflow: hidden;
					max-width: 162rpx;
					white-space: nowrap;
				}
			}

			.filter-selitem {
				text {
					color: $main-color-green;
				}

				.down-icon {
					background: url('../../static/arrow-down-green.png') center center no-repeat;
					background-size: contain;
				}
			}
		}

		.filter-cons,
		.vice-filter-cons {
			z-index: 99;
			position: absolute;
			left: 0;
			right: 0;
			background-color: rgba(0, 0, 0, 0.4);
			transition-duration: 0.3s;

			.float-layout_container {
				position: absolute;
				top: 0;
				width: 100%;
				background-color: #fff;
				transition: transform 300ms cubic-bezier(0.36, 0.66, 0.04, 1), -webkit-transform 300ms cubic-bezier(0.36, 0.66, 0.04, 1);
				transform: translate3d(0, 0, 0);

				.filter-star-level {
					padding-top: 40rpx;
				}
			}
		}

		.filter-cons {
			top: 173rpx;
		}

		.vice-filter-cons {
			top: 268rpx;
		}

		.vice-filter {
			display: flex;
			align-items: center;
			height: 95rpx;
			padding: 0 25rpx;
			border-bottom: 1rpx solid #e1e1e1;

			// .vice-filter-item {
			// 	display: flex;
			// 	align-items: center;
			// 	height: 52rpx;
			// 	padding: 0 20rpx;
			// 	margin-right: 20rpx;
			// 	border-radius: 8rpx;
			// 	background: #f5f6fa;
			// 	line-height: 52rpx;
			// 	font-size: 24rpx;
			// }

			// .vice-filter-item-sel {
			// 	background: $main-color-green;
			// 	color: #fff;

			// 	.up-icon {
			// 		background: url('https://mpres.hoimore.com/elong/up-white.png') center center no-repeat;
			// 		background-size: contain;
			// 	}
			// }
		}
	}
	.screen-list-right {
		.right-item {
			.right-item-list {
				:deep(.checklist-box) {
					box-sizing: border-box;
					width: 165rpx;
					height: 82rpx;
					margin: 5rpx 10rpx 5rpx 0;
					.checklist-content {
						display: flex;
						justify-content: center;
						align-items: center;
						height: 100%;
						.checklist-text {
							font-size: 28rpx;
						}
					}
				}
			}
		}
	}

	.list-top-content {
		padding: 176rpx 0 80rpx;
	}
	.no-hotel-info {
		padding-top: 450rpx;
		text-align: center;
		font-size: 32rpx;
		color: #b4bccc;
	}
}
</style>
