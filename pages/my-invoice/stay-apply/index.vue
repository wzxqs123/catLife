<template>
  <view>
    <view v-for="(item, index) in props.list">
      <view v-for="(itemChild, indexChild) in item" class="stay-apply-box">
        <view class="item-left">
          <image src="https://mpres.hoimore.com/elong/order-hotel.png" class="order-hotel" mode="aspectFill" />
        </view>
        <view class="stay-apply-box-item">
          <view> {{ itemChild.name }}</view>
          <view>{{ itemChild.basicInfo }}</view>
          <view>{{ itemChild.checkInDate + '(入住)' + '-' + itemChild.leaveDate + '(离店)' }}</view>
          <view>{{ '总额  ¥ ' + itemChild.amount }}</view>
        </view>
        <view class="stay-apply-box-button"><button @click="onClick(itemChild)">可开票</button> </view>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { InvoicePage } from '@/api/my/type'
const props = defineProps<{
  list: InvoicePage
}>()
const onClick = (item: InvoicePage) => {
  uni.navigateTo({
    url: `/pages/my-invoice/add-invoice/index?item=${JSON.stringify(item)}`,
  })
}
</script>
<style lang="scss" scoped>
.stay-apply-box {
  display: flex;
  justify-content: space-between;
  font-size: 28rpx;
  background-color: white;
  padding: 20rpx 20rpx;
  margin-bottom: 20rpx;
  .item-left {
    flex-shrink: 0;
    width: 44rpx;
    height: 44rpx;
    margin-right: 28rpx;
    .order-hotel {
      display: block;
      width: 100%;
      height: 100%;
    }
  }
  &-item {
    flex: 0 0 60%;
  }
  &-button {
    flex: 0 0 20%;

    display: flex;
    align-items: flex-end;
    button {
      width: 100%;
      font-size: 28rpx;
      padding-left: 0;
      padding-right: 0;
    }
  }
}
</style>
