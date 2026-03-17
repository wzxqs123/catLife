<template>
	<view class="container">
		<uni-nav-bar :statusBar="true" leftWidth="500rpx" :border="false">
			<template v-slot:left>
				<div class="head-left"><view class="head-search" @click="goSearch">搜索</view></div>
			</template>
		</uni-nav-bar>
		<HomeBanner></HomeBanner>
		<view class="hotel-search">
			<view class="nav">
				<view v-for="(item, index) in navList" :key="'nav' + index" class="nav-item" :class="selNavIndex == index ? 'nav-item-sel' : ''" @click="tapNav(index)">
					<view class="pic"><image :src="item.logoUrl" class="logo" mode="aspectFill" /></view>
					<view class="nav-name">{{ item.name }}</view>
				</view>
			</view>
			<view class="search-main">
				<view class="search-item">
					<view class="left-con">
						<view class="name" @tap="goCitySearch">
							<text>{{ form.cityName || '城市' }}</text>
							<view class="arrow-down"></view>
						</view>
						<view class="key-word">
							<input placeholder="关键字/酒店/地址" v-model="form.queryText" disabled class="key-word-input" @tap="keyWordSearch" />
							<view v-if="showkeyWordClearIcon" class="uni-icon" @tap.stop="clearkeyWord"></view>
						</view>
					</view>
					<view class="myIocation">
						<view class="icon-iocation"></view>
						<text>附近</text>
					</view>
				</view>
				<view class="search-item" @tap="goSelectDate">
					<view class="date">
						{{ parseTime(form.arrivalDate, '{m}月{d}日') }}
						<text>{{ form.arrivalDateRecent }}</text>
						- {{ parseTime(form.departureDate, '{m}月{d}日') }}
						<text>{{ form.departureDateRecent }}</text>
					</view>
					<text class="many-nights">共{{ form.dayCount }}晚</text>
				</view>
				<view class="search-item" @tap="openPopup">
					<input placeholder="价格不限/星级不限" v-model="priceStar" class="search-item-input" disabled />
					<view v-if="showClearIcon" class="uni-icon" @tap.stop="clearIcon"></view>
				</view>
				<button type="default" class="hotel-query" @tap="hotelQuery">酒店查询</button>
			</view>
		</view>
		<view class="footer"><Footer></Footer></view>

		<!-- 价格不限/星级不限弹窗 -->
		<uni-popup ref="popupRef" background-color="#fff">
			<view class="popup-title">
				价格星级
				<view class="but_close" @tap="closePopup(form)"><icon /></view>
			</view>
			<PriceStarLevel ref="priceStarLevelRef" @closePopup="closePopup"></PriceStarLevel>
		</uni-popup>
	</view>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import { parseTime } from "@/utils/index";
import { onShow, onShareAppMessage } from "@dcloudio/uni-app";
import PriceStarLevel from "@/components/price-starLevel/index";
import HomeBanner from "./components/banner.vue";
import { HotelListQuery } from "@/api/hotel/type";
import { useHotel } from "@/api/hotel/hotel";
import { useDictArr } from "@/utils/dict/dict";
import Footer from "@/components/footer/index.vue";

const starList = useDictArr("APP_TRAVEL_HOTEL_STAR");
const { data, priceRange } = useHotel();
const priceStarLevelRef = ref();
const navList = ref([
  {
    name: "酒店",
    logoUrl: "../../static/hotel.png",
  },
  {
    name: "门票",
    logoUrl: "../../static/landscape.png",
  },
]);
const popupRef = ref();
const selNavIndex = ref(0);
const form = ref<Partial<HotelListQuery>>(
  getApp().globalData.searchHotelForm
);
const getStarRateShow = () => {
  let resName = "";
  if (form.value.starRate) {
    const starRateArr = form.value.starRate?.split(",");
    const nameArr = [];
    starList.value.forEach((item) => {
      if (starRateArr.includes(item.value)) {
        nameArr.push(item.label);
      }
    });
    resName = nameArr.join(",");
  } else {
    resName = "星级不限";
  }
  return resName;
};
const getPriceShow = () => {
  if (!form.value.lowRate && !form.value.highRate) {
    return "价格不限";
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
  } else {
    return `￥${form.value.lowRate} - ${form.value.highRate}`;
  }
};
const priceStar = ref("");
const priceStarFun = () => {
  let resName = "";
  const showPrice = getPriceShow();
  const showStarRate = getStarRateShow();
  if (showPrice == "价格不限" && showStarRate == "星级不限") {
    resName = "";
  } else {
    resName = `${showPrice}, ${showStarRate}`;
  }
  priceStar.value = resName;
};

const showClearIcon = ref(false); // 是否显示价格、星级的清空图标
const showkeyWordClearIcon = ref(false); // 是否显示关键字的清空图标

onShow(() => {
  // 页面每次出现在屏幕上都触发
  priceRange()
});
const tapNav = (index: number) => {
  if (index) {
    uni.navigateTo({
      url: "/pages/scenic-query/index",
    });
  } else {
    selNavIndex.value = 0;
  }
};
// 前往公共搜索页面
const goSearch = () => {
  uni.navigateTo({
    url: "/pages/universal-search/index",
  });
};
// 判断是否显示清空图标-价格星级
const clearInput = () => {
  if (priceStar.value) {
    showClearIcon.value = true;
  } else {
    showClearIcon.value = false;
  }
};
// 判断是否显示清空图标-关键字
const keyWordInput = () => {
  if (form.value.queryText) {
	  showkeyWordClearIcon.value = true;
  } else {
	  showkeyWordClearIcon.value = false;
  }
};
watch(priceStar, () => {
  clearInput();
});
watch(() => form.value.queryText, () => {
  keyWordInput()
});

// 点击清空内容按钮
const clearIcon = () => {
	priceStarLevelRef.value.clearSelection()
	form.value.lowRate = undefined;
	form.value.highRate = undefined;
	form.value.starRate = "";
	priceStarFun();
};
const clearkeyWord = () => {
	form.value.queryText = ""
}
const hotelQuery = () => {
  if (form.value.cityId&&form.value.cityName) {
  	uni.navigateTo({
  		url: '/pages/hotelQuery/index'
  	});
  } else {
	  goCitySearch()
  }
};
// 前往城市选择
const goCitySearch = () => {
	uni.navigateTo({
		url: '/pages/citySearch/index'
	});
};
// 我的附近
// const myNearby = () => {
// 	getSetting().then(res => {
// 		uni.navigateTo({
// 			url: '/pages/hotelQuery/index'
// 		});
// 	});
// };
// 点击选择时间
const goSelectDate = () => {
  uni.navigateTo({
    url: "/pages/selectDate/index",
  });
};
// 前往关键字搜索
const keyWordSearch = () => {
  if (form.value.cityId && form.value.cityName) {
  	uni.navigateTo({
  	  url: '/pages/keyWord/index'
  	});
  } else {
  	goCitySearch()
  }
};

// 打开价格星级弹窗
const openPopup = () => {
	priceStarLevelRef.value.initStarLevel()
	popupRef.value.open("bottom");
};
const closePopup = (val: HotelListQuery) => {
  popupRef.value.close();
  const {lowRate, highRate, starRate} = val
  form.value.lowRate = lowRate
  form.value.highRate = highRate
  form.value.starRate = starRate
  console.log(val)
  console.log(data)
  priceStarFun();
};
onShareAppMessage(() => {
  // 分享给好友
  return {
    title: "嗨猫生活",
    path: "/pages/index/index",
  };
});
</script>

<style lang="scss" scoped>
$main-color-green: #0bc071;

.container {
	position: relative;
	padding-bottom: 240rpx;
	.head-left {
		box-sizing: border-box;
		width: 100%;
		height: 100%;
		padding-top: 4px;
		.head-search {
			box-sizing: border-box;
			display: flex;
			align-items: center;
			width: 100%;
			height: 32px;
			padding: 0 45rpx;
			border: 1rpx solid #cecece;
			font-size: 28rpx;
			color: #999;
			border-radius: 45rpx;
		}
	}

	:deep(.hotel-search) {
		position: relative;
		z-index: 2;
		width: 700rpx;
		padding-bottom: 50rpx;
		margin: -60rpx auto 0;
		background-color: #fff;
		border-radius: 42rpx;
		box-shadow: 0 0 10rpx 1rpx #eee;
		.nav {
			display: flex;
			border-bottom: 1rpx solid #ebebeb;
			.nav-item {
				display: flex;
				justify-content: center;
				align-items: center;
				width: 50%;
				height: 104rpx;
				.pic {
					display: flex;
					justify-content: center;
					align-items: center;
					width: 60rpx;
					height: 60rpx;
					margin-right: 20rpx;
					background-color: $main-color-green;
					border-radius: 50%;
					.logo {
						display: block;
						width: 36rpx;
						height: 36rpx;
					}
				}

				.nav-name {
					font-size: 40rpx;
				}
			}
			.nav-item-sel {
				box-shadow: inset 0 -5rpx 0 0 $main-color-green;
			}
		}
		.search-main {
			padding: 0 30rpx;
			.search-item {
				display: flex;
				flex-flow: row nowrap;
				justify-content: space-between;
				align-items: center;
				height: 108rpx;
				border-bottom: 1rpx solid #ebebeb;
				.left-con {
					flex: 1;
					display: flex;
					align-items: center;
					.name {
						position: relative;
						box-sizing: border-box;
						overflow: hidden;
						min-width: 160rpx;
						max-width: 200rpx;
						height: 54rpx;
						padding-right: 55rpx;
						font-size: 36rpx;
						line-height: 54rpx;
						border-right: 1rpx solid #ebebeb;
						font-weight: bold;
						white-space: nowrap;
						text-overflow: ellipsis;
						.arrow-down {
							position: absolute;
							right: 20rpx;
							top: 0;
							bottom: 0;
							margin: auto;
							width: 15rpx;
							height: 10rpx;
							background: url('../../static/arrow-down.png') center center no-repeat;
							background-size: contain;
						}
					}
					.key-word {
						flex: 1;
						display: flex;
						align-items: center;
						padding-right: 25rpx;
						.key-word-input {
							overflow: hidden;
							flex: 1;
							height: 54rpx;
							padding: 0 25rpx;
							line-height: 54rpx;
							text-overflow: ellipsis;
							white-space: nowrap;
						}
					}
				}
				.myIocation {
					display: flex;
					flex-flow: column nowrap;
					justify-content: center;
					align-items: center;

					.icon-iocation {
						width: 32rpx;
						height: 32rpx;
						margin-bottom: 5rpx;
						background: url('https://mpres.hoimore.com/elong/myIocation.png') center center no-repeat;
						background-size: contain;
					}

					text {
						font-size: 24rpx;
						text-align: center;
					}
				}

				.date {
					font-size: 38rpx;
					font-weight: bold;

					text {
						font-size: 24rpx;
						font-weight: normal;
					}
				}

				.many-nights {
					font-size: 24rpx;
					font-weight: normal;
				}

				.uni-icon {
					width: 52rpx;
					height: 52rpx;
					background: url('https://mpres.hoimore.com/elong/clearInput.png') center center no-repeat;
					background-size: contain;
				}

				.search-item-input {
					width: 100%;
				}
			}
		}

		.hotel-query {
			height: 90rpx;
			margin-top: 80rpx;
			background-color: $main-color-green;
			color: #fff;
			font-size: 38rpx;
			line-height: 90rpx;
			font-weight: bold;
			border-radius: 45rpx;

			&::after {
				border: none;
			}
		}
	}

	.popup-title {
		position: relative;
		height: 104rpx;
		margin-bottom: 40rpx;
		line-height: 104rpx;
		border-bottom: 1rpx solid #efeff4;
		text-align: center;
		font-size: 36rpx;

		.but_close {
			position: absolute;
			top: 4rpx;
			right: 0;
			width: 36rpx;
			height: 96rpx;
			padding: 0 24rpx 0 48rpx;

			icon {
				width: 36rpx;
				height: 36rpx;
				background: url('https://mpres.hoimore.com/elong/but_close.png') center center no-repeat;
				background-size: contain;
			}
		}
	}
	.footer {
		position: fixed;
		bottom: 0;
		width: 100%;
	}
}
</style>
