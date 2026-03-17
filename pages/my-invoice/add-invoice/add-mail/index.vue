<template>
  <view class="invoice-title-popup">
    <view class="invoice-title-popup-head">
      <view class="invoice-title-popup-head-icon" @click="onBack">
        <uni-icons type="back" size="24" />
      </view>
      <view>新增邮箱</view>
      <view class="invoice-title-popup-head-save" @click="onSave">保存</view>
    </view>
    <view class="input-cn">
      <view class="label-text">邮箱</view>
      <input class="con" type="text" placeholder-style="color:#999" placeholder="与证件保持一致" v-model="query.mailBox" />
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { useMail } from '@/api/my/mail'
import { MailParams } from '@/api/my/type'
import { validEmail } from '@/utils/common'
const emit = defineEmits<{ (e: 'onBack'): void }>()
const { addMail } = useMail()
const query = ref<MailParams>({
  mailBox: '',
  isDefault: false,
})
const onBack = () => {
  emit('onBack')
}
const onSave = () => {
  if (query.value.isDefault) {
    query.value.isDefault = 1
  } else {
    query.value.isDefault = 0
  }
  if (validEmail(query.value.mailBox)) {
    addMail(query.value).finally(() => {
      uni.showToast({
        title: '保存成功',
        duration: 2000,
      })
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
</script>
<style scoped lang="scss">
.invoice-title-popup {
  &-head {
    display: flex;
    justify-content: center;
    margin: 20rpx 20rpx;
    position: relative;

    &-icon {
      position: absolute;
      left: 0;
    }
    &-save {
      position: absolute;
      right: 0;
    }
  }
  &-button {
    margin: 20rpx 20rpx;
  }
  .input-cn {
    position: relative;
    display: flex;
    align-items: center;
    border-bottom: 1rpx solid #e1e1e1;
    font-size: 28rpx;
    &:last-child {
      border-bottom: none;
    }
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
}
</style>
