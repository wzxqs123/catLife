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
        <view class="stay-apply-box-button">开票申请中...</view>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { InvoicePage } from '@/api/my/type'
const props = defineProps<{
  list: InvoicePage
}>()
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
    flex: 0 0 55%;
  }
  &-button {
    flex: 0 0 30%;
    display: flex;
    align-items: flex-end;
    color: #f59a23;
  }
}
</style>
