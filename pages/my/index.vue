<template>
  <view class="container">
    <ProfileAvatar :src="data.myInfo.img" :size="100">{{ data.myInfo.nickName }}</ProfileAvatar>
    <MyList @onCell="onCell"></MyList>
  </view>
</template>
<script lang="ts" setup>
import { onShow } from '@dcloudio/uni-app'
import ProfileAvatar from '@/components/profile-photo/index.vue'
import MyList from '@/components/my-list/index.vue'
import { useIndex } from '@/api/my/my'
const { getInfo, data } = useIndex()
const onCell = (item: string) => {
  // if (item === '设置') {
  // 	uni.navigateTo({
  // 		url: '/pages/my-set/index',
  // 	})
  // }
  switch (item) {
    case '设置':
      uni.navigateTo({
        url: '/pages/my-set/index',
      })
      break
    case '常用信息':
      uni.navigateTo({
        url: '/pages/commonInfo/index',
      })
      break
    case '我的发票':
      uni.navigateTo({ url: '/pages/my-invoice/index' })
  }
}
onShow(() => {
  getInfo()
})
</script>
<style lang="scss" scoped>
.container {
  background-color: #f2f4f5;
  height: 100vh;
}
</style>
