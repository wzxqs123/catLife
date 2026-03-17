<template>
  <view class="container">
    <view class="input-cn">
      <view class="input-cn">
        <view class="label-text">姓名</view>
        <input class="con" type="text" placeholder-style="color:#999" placeholder="请输入姓名" v-model="query.name" />
      </view>
    </view>
    <view class="input-cn">
      <view class="input-cn">
        <view class="label-text">手机号码</view>
        <input class="con" type="text" placeholder-style="color:#999" placeholder="请输入手机号码" v-model="query.phone" />
      </view>
    </view>
    <view class="input-cn">
      <view class="input-cn">
        <view class="label-text">所在地址</view>
        <view class="con">
          <CityPicker @onSubmit="onSubmit"></CityPicker>
        </view>
      </view>
    </view>
    <view class="input-cn">
      <view class="input-cn">
        <view class="label-text">详细地址</view>
        <input class="con" type="text" placeholder-style="color:#999" placeholder="请输入街道等详细地址" v-model="query.adress" />
      </view>
    </view>
    <view class="set">
      <text>设置为本人</text>
      <switch :checked="query.isDefault" color="#0bc071" style="transform: scale(0.7)" @change="onCheck" />
    </view>
    <view class="add-addMailaddress-button">
      <button @click="onAddAddMailSave">保存</button>
    </view>
  </view>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import CityPicker from '@/components/city-picker/index'
import { useMailAddress } from '@/api/my/mailaddress.ts'
import AddMailAddressParams from '@/api/my/type'
import { isMobile } from '@/utils/common'
const query = ref<AddMailAddressParams>({})
const { addMailAddress } = useMailAddress()
const onAddAddMailSave = () => {
  if (!isMobile(query.value.phone)) {
    uni.showToast({
      title: `${query.value.phone ? '手机号错误' : '手机号为空'}`,
      icon: 'error',
      mask: true,
    })
  } else {
    addMailAddress({
      ...query.value,
      isDefault: query.isDefault === true ? 1 : 0,
    })
      .then(() => {
        uni.navigateBack()
      })
      .catch(() => {
        uni.showToast({
          title: '保存失败',
          icon: 'error',
          mask: true,
        })
      })
  }
}
const onCheck = (event) => {
  query.value.isDefault = event.detail.value
}
const onSubmit = (province: string, city: string, area: string) => {
  query.value.province = province
  query.value.city = city
  query.value.area = area
}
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
    background-color: white;
    font-size: 28rpx;

    &:last-child {
      border-bottom: none;
    }

    .label-text {
      width: 140rpx;
      margin-right: 80rpx;
      margin-left: 20rpx;
      line-height: 40rpx;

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
    margin-top: 52rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 88rpx;
    padding: 0 42rpx 0 20rpx;
    border-radius: 8rpx;
    background: #ffffff;
    line-height: 88rpx;
    font-size: 28rpx;
  }

  .add-addMailaddress-button {
    padding: 20rpx;
  }
}
</style>
