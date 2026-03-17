<template>
  <view class="my-list">
    <view v-for="(item, index) in contentArr" :key="index">
      <view class="my-list-cell" @click="() => onCell(item)">
        <cell>{{ item }}</cell>
        <uni-icons type="right" size="16"></uni-icons>
      </view>
    </view>
    <view style="margin-top: 20rpx">
      <view v-for="(item, index) in setArr" :key="index">
        <view class="my-list-cell" @click="() => onCell(item)">
          <cell>{{ item }}</cell>
          <uni-icons type="right" size="16"></uni-icons>
        </view>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
const contentArr = ['全部订单', '待付款', '待出行']
const setArr = ['常用信息', '我的发票', '设置']
const emit = defineEmits<{
  (e: 'onCell', value: string): void
}>()
const onCell = (item: string) => {
  emit('onCell', item)
}
</script>
