<template>
	<view class="intellect-sort">
		<view v-for="(item, index) in sortList" :key="'sort' + index" class="item" :class="data.form.sort == item.value ? 'sel-item' : ''" @tap="choiceSort(item.value)">
			<text class="name">{{ item.label }}</text>
			<icon v-if="data.form.sort == item.value" type="success_no_circle" size="22" class="sel-icon" />
		</view>
	</view>
</template>

<script lang="ts" setup>
import { reactive, defineEmits } from 'vue';
import { useDictArr } from '@/utils/dict/dict';

const sortList = useDictArr('APP_SORT_LIST');
const emit = defineEmits(['closePopup']);
const data = reactive({
	form: getApp().globalData.searchHotelForm
});

// Ñ¡ÔñÅÅÐò
const choiceSort = (value: string) => {
	data.form.sort = value;
	emit('closePopup');
};
</script>

<style lang="scss" scoped>
$main-color-green: #0bc071;
.intellect-sort {
	.item {
		display: flex;
		flex-flow: row nowrap;
		justify-content: space-between;
		align-items: center;
		width: 710rpx;
		height: 60rpx;
		padding: 20rpx;
		line-height: 60rpx;
		.sel-icon {
			display: flex;
			flex-flow: row nowrap;
			justify-content: center;
			align-items: center;
		}
	}
	.sel-item {
		.name {
			color: $main-color-green;
		}
	}
}
</style>
