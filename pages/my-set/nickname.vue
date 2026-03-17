<template>
  <view class="container">
    <input class="container-input" type="text" v-model="nickName" />
    <button class="container-btn" style="color: #fff; background-color: #000" @click="linkToIndex">保存</button>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { useIndex } from '@/api/my/my'
const { centerUpdate } = useIndex()
const nickName = ref<string>('')

const linkToIndex = () => {
  if (nickName.value != '') {
    centerUpdate({
      nickName: nickName.value,
    }).then(() => {
      uni.navigateBack()
      uni.showToast({
        title: '昵称修改成功',
      })
    })
  }
}

onLoad((data) => {
  nickName.value = data.name
})
</script>

<style lang="scss" scoped>
page {
  background-color: #fff;
}
.container {
  margin: 0 20rpx;

  &-input {
    height: 60rpx;
    padding: 10rpx;
    margin-bottom: 40rpx;
    border-bottom: 1rpx solid #e9e9e9;
  }

  &-btn {
    width: 40%;
  }
}
</style>
