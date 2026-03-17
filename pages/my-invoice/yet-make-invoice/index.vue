<template>
  <view>
    <view v-for="(item, index) in props.list">
      <view v-for="(itemChild, indexChild) in item" class="yet-make-invoice-box">
        <view class="yet-make-invoice-box-flex">
          <view>{{ '开票时间  ' + itemChild.billingTime }}</view>
          <view class="right-title">{{ '票据总 ' + '¥' + itemChild.bill }}</view>
        </view>
        <view class="box-gray">
          <view class="yet-make-invoice-box-flex start">
            <view class="yet-make-invoice-box-flex-head-title">抬头</view>
            <view class="right-title">{{ itemChild.title }}</view>
          </view>
          <view class="yet-make-invoice-box-flex between">
            <view style="margin-left: 5rpx">电子发票</view>
            <view style="margin-right: 5rpx">已发送</view>
          </view>
        </view>
        <view class="yet-make-invoice-box-footer">
          <view class="yet-make-invoice-box-flex between">
            <view class="yet-make-invoice-box-flex-footer-title">酒店</view>
            <view class="right-title">{{ itemChild.name }}</view>
          </view>
          <view>
            <button @click="onDetail(itemChild)">查看详情</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { InvoicePage } from '@/api/my/type'
const props = defineProps<{
  list: InvoicePage
}>()
const onDetail = (item: InvoicePage) => {
  uni.navigateTo({
    url: `/pages/my-invoice/invoice-detail/index?item=${JSON.stringify(item)}`,
  })
}
</script>
<style lang="scss" scoped>
.yet-make-invoice-box {
  font-size: 28rpx;
  background-color: white;
  padding: 20rpx 20rpx;
  margin-bottom: 20rpx;
  .right-title {
    padding-left: 20rpx;
  }
  .box-gray {
    background-color: #f0f0f0;
    margin: 20rpx 0;
  }
  &-footer {
    display: flex;
    justify-content: space-between;

    button {
      font-size: 26rpx;
    }
  }
  &-flex {
    display: flex;
    padding-top: 20rpx;
    &-head-title {
      border: 1rpx solid #f59a23;
      color: #f59a23;
      margin-left: 5rpx;
    }
  }
  .yet-make-invoice-box-flex-footer-title {
    border: 1rpx solid #eecbd0;
    color: #eecbd0;
    margin-left: 5rpx;
  }
  .start {
    justify-content: start;
  }
  .between {
    justify-content: space-between;
  }
}
</style>
