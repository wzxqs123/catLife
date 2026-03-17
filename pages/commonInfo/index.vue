<template>
  <view class="container">
    <view class="nav-list">
      <text v-for="(item, index) in navList" :key="'nav' + index" class="nav-item" :class="navSel == index ? 'nav-item-sel' : ''" @tap="tapNav(index)">{{ item }}</text>
      <view class="line" :style="{ left: 48 + navSel * 187.5 + 'rpx' }"></view>
    </view>
    <view class="box">
      <Pedestrian v-if="navSel === 0"></Pedestrian>
      <Mail v-if="navSel === 1"></Mail>
      <MailAddress v-if="navSel === 2"></MailAddress>
      <InvoiceTitle v-if="navSel === 3"></InvoiceTitle>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import Pedestrian from './pedestrian/index.vue'
import MailAddress from './mailAddress/index.vue'
import InvoiceTitle from './invoiceTitle/index.vue'
import Mail from './mail/index.vue'

const navList = ref(['出行', '电子邮箱', '邮寄地址', '发票抬头'])
const navSel = ref(0)
const tapNav = (index) => {
  if (navSel.value != index) {
    navSel.value = index
  }
}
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
      width: 25%;
      height: 80rpx;
      font-size: 28rpx;
      line-height: 80rpx;
    }

    .nav-item-sel {
      color: $main-color-green;
    }

    .line {
      position: absolute;
      left: 48rpx;
      bottom: -4rpx;
      width: 96rpx;
      height: 4rpx;
      background-color: $main-color-green;
      border-radius: 10rpx;
      transition: 0.2s all linear;
    }
  }
}
</style>
