<template>
  <view class="container">
    <view class="nav-list">
      <text v-for="(item, index) in navList" :key="'nav' + index" class="nav-item" :class="navSel == index ? 'nav-item-sel' : ''" @tap="tapNav(index)">{{ item }}</text>
    </view>
    <view class="box">
      <StayApply v-if="navSel === 0" :list="list" />
      <YetApply v-if="navSel === 1" :list="list" />
      <YetMakeInvoice v-if="navSel === 2" :list="list" />
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import StayApply from './stay-apply/index.vue'
import YetApply from './yet-apply/index.vue'
import YetMakeInvoice from './yet-make-invoice/index.vue'
import { useMyInvoice } from '@/api/my/my-invoice'
import { InvoicePage } from '@/api/my/type'
import { PageQuery } from '@/types/fetch'
const navList = ['待申请', '已申请', '已开票']
const { invoicePage } = useMyInvoice()
const list = ref<InvoicePage[]>([])
const query = ref<PageQuery>({ pageNum: 1, pageSize: 10 })
const navSel = ref<number>(0)
const load = () => {
  invoicePage(query.value).then(({ rows }) => {
    list.value = rows
  })
}
const tapNav = (index: number) => {
  navSel.value = index
  load()
}
onShow(() => {
  load()
})
</script>
<style lang="scss" scoped>
$main-color-green: #0bc071;
.container {
  background-color: #f2f4f5;
  height: 100vh;

  .box {
    padding: 20rpx 20rpx;
  }

  .nav-list {
    position: relative;
    display: flex;
    flex-flow: row nowrap;
    background-color: white;
    .nav-item {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 33%;
      height: 80rpx;
      font-size: 28rpx;
      line-height: 80rpx;
    }
    .nav-item-sel {
      color: $main-color-green;
      position: relative;
    }
    .nav-item-sel ::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 50%;
      transform: translateX(-50%);
      border-bottom: 1rpx solid $main-color-green;
    }
  }
}
</style>
