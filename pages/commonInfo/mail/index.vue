<template>
	<view class="container">
		<view class="mail-head">
			<button @click="onAdd">添加邮箱</button>
		</view>
		<view v-for="(item, index) in data.rows" class="mail-content" @click="() => onClick(item)">
			<view>{{ item }}</view>
			<uni-icons type="right" size="16"></uni-icons>
		</view>
	</view>
</template>
<script lang="ts" setup>
	import {
		ref,
		onMounted
	} from 'vue'
	import {
		useMail
	} from '@/api/my/mail'
	const {
		data,
		mailPage
	} = useMail()
	import {
		MailParams
	} from '@/api/my/type'

	const query = ref < PageQuery > ({
		pageNum: 1,
		pageSize: 10,
	})
	const onAdd = () => {
		uni.navigateTo({
			url: '/pages/commonInfo/mail/addMail/index',
		})
	}
	const onClick = (item: MailParams) => {
		uni.navigateTo({
			url: `/pages/commonInfo/mail/editMail/index?mailBox=${item}`,
		})
	}
	onMounted(() => {
		mailPage(query.value)
	})
</script>
<style lang="scss" scoped>
	.container {
		.mail-head {
			margin-bottom: 10rpx;
		}

		.mail-content {
			display: flex;
			align-items: center;
			justify-content: space-between;
			background-color: white;
			padding: 20rpx;
			margin-bottom: 10rpx;
		}
	}
</style>
