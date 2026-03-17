<template>
  <view class="container">
    <view class="input-cn">
      <view class="label-text">邮箱</view>
      <input class="con" type="text" placeholder-style="color:#999" placeholder="请输入邮箱" v-model="query.mailBox" />
    </view>
    <view class="set">
      <text>设置默认邮箱</text>
      <switch :checked="query.isDefault" color="#0bc071" style="transform: scale(0.7)" @change="onChange" />
    </view>
    <view class="add-mail-button"> <button @click="onSave">保存</button> </view>
  </view>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useMail } from '@/api/my/mail'
import { MailParams } from '@/api/my/type'
import { validEmail } from '@/utils/common'
import { onLoad } from '@dcloudio/uni-app'
const query = ref<MailParams>({
  mailBox: '',
  isDefault: false,
})
const { updateMail } = useMail()

const onSave = () => {
  if (query.value.isDefault) {
    query.value.isDefault = 1
  } else {
    query.value.isDefault = 0
  }
  if (validEmail(query.value.mailBox)) {
    updateMail(query.value).finally(() => {
      uni.navigateBack()
    })
  } else if (!query.value.mailBox) {
    uni.showToast({
      icon: 'none',
      title: '邮箱不能为空',
      duration: 2000,
    })
  } else {
    uni.showToast({
      icon: 'none',
      title: '邮箱错误',
      duration: 2000,
    })
  }
}
const onChange = (event) => {
  query.value.isDefault = event.detail.value
}

onLoad((data) => {
  console.log(data)
  query.value.mailBox = data.mailBox
})
</script>
<style lang="scss" scoped>
.container {
  background-color: #f2f4f5;
  height: 100vh;
  padding-top: 10rpx;

  .input-cn {
    position: relative;
    display: flex;
    align-items: center;
    border-bottom: 1rpx solid #e1e1e1;
    background-color: #ffffff;
    font-size: 28rpx;

    .label-text {
      width: 140rpx;
      margin-right: 80rpx;
      line-height: 40rpx;
      margin-left: 20rpx;

      text {
        color: #999999;
      }
    }

    .con {
      width: 370rpx;
      height: 102rpx;
      line-height: 102rpx;
    }
  }

  .set {
    margin-top: 10rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 88rpx;
    padding: 0 42rpx 0 20rpx;
    border-radius: 8rpx;
    background: #ffffff;
    line-height: 88rpx;
    font-size: 28rpx;
    border-bottom: 1rpx solid #e1e1e1;
  }

  .add-mail-button {
    padding: 20rpx;
  }
}
</style>
