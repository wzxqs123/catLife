<template>
  <view class="container">
    <view class="nav-list">
      <text v-for="(item, index) in navList" :key="'nav' + index" class="nav-item" :class="navSel == index ? 'nav-item-sel' : ''" @tap="tapNav(index)">{{ item }}</text>
      <view class="line" :style="{ left: 48 + navSel * 187.5 + 'rpx' }"></view>
    </view>
    <view v-if="!list.length" class="list">
      <view class="item-date">
        <text class="item-date-con">预订日期：5月31日 星期二</text>
      </view>
      <view class="item">
        <view class="item-left">
          <image src="https://mpres.hoimore.com/elong/order-hotel.png" class="order-hotel" mode="aspectFill" />
        </view>
        <view class="item-right">
          <view class="item-right-head">
            <text class="name">北京朝阳北路长天街躲亚酒店</text>
            <text class="money">￥247</text>
          </view>
          <view class="item-right-middle">
            <text class="bed-type">雅致大床房</text>
            <text class="state">已经取消</text>
          </view>
          <view class="item-right-info">5月31日(入住)-6月1日(离店）1晚/1间</view>
          <view class="item-right-but">
            <view class="del">删除订单</view>
            <view class="again-make">再次预约</view>
          </view>
        </view>
      </view>
    </view>
    <view v-else class="no-data">
      <image src="https://mpres.hoimore.com/elong/no-order.png" class="no-order" mode="aspectFill" />
      <text class="tips-word">您暂时没有相关订单</text>
    </view>

    <!-- 弹窗 -->
    <view v-if="isShowDelPopup" class="popup-bg" @tap="closePopup">
      <view @tap.stop class="popup-con">
        <view @tap="closePopup" class="but-close"></view>
        <view class="tit">删除订单记录不等于取消预订</view>
        <view class="content">删除后订单记录无法还原和查询，确定删除吗？</view>
        <view class="bottom-but">
          <view class="but-del">删除订单</view>
          <view @tap="closePopup" class="but-wrong">点错了</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
const navList = ref(['全部', '待支付', '待出发', '已完成'])
const navSel = ref(0)
const list = ref([])
const isShowDelPopup = ref(false) // 是否显示删除弹窗

// 切换nav
const tapNav = (index) => {
  if (navSel.value != index) {
    navSel.value = index
  }
}

const closePopup = () => {
  isShowDelPopup.value = false
}
</script>

<style lang="scss" scoped>
$main-color-green: #0bc071;
.container {
  .nav-list {
    position: relative;
    display: flex;
    flex-flow: row nowrap;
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
  .list {
    padding: 40rpx 30rpx 128rpx;
    .item-date {
      display: flex;
      margin-bottom: 30rpx;
      .item-date-con {
        height: 60rpx;
        padding: 0 30rpx;
        line-height: 60rpx;
        border-radius: 30rpx;
        background: #ffffff;
        box-shadow: 0rpx 0rpx 12rpx 0rpx rgba(165, 177, 211, 0.3);
      }
    }
    .item {
      display: flex;
      padding: 30rpx 20rpx 30rpx 30rpx;
      border-radius: 8rpx;
      box-shadow: 0rpx 0rpx 12rpx 0rpx rgba(165, 177, 211, 0.3);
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
      .item-right {
        flex-grow: 1;
        .item-right-head {
          display: flex;
          flex-flow: row wrap;
          justify-content: space-between;
          align-items: center;
          font-size: 32rpx;
          font-weight: bold;
          .name {
            max-width: 416rpx;
            line-height: 44rpx;
          }
          .money {
            color: #ff1744;
          }
        }
        .item-right-middle {
          display: flex;
          flex-flow: row wrap;
          justify-content: space-between;
          align-items: center;
          margin-top: 22rpx;
          color: #666666;
          .bed-type {
            line-height: 40rpx;
            font-size: 28rpx;
          }
          .state {
            line-height: 34rpx;
            font-size: 24rpx;
          }
        }
        .item-right-info {
          margin-top: 15rpx;
          line-height: 40rpx;
          font-size: 28rpx;
          color: #666666;
        }
        .item-right-but {
          display: flex;
          flex-flow: row wrap;
          justify-content: flex-end;
          margin-top: 35rpx;
          .del,
          .again-make {
            width: 170rpx;
            height: 64rpx;
            margin-left: 30rpx;
            border-radius: 32rpx;
            text-align: center;
            line-height: 64rpx;
            border: 2rpx solid #333333;
          }
        }
      }
    }
  }
  .no-data {
    display: flex;
    flex-flow: column wrap;
    align-items: center;
    padding: 155rpx;
    .no-order {
      display: block;
      width: 334rpx;
      height: 334rpx;
    }
    .tips-word {
      margin-top: 40rpx;
      line-height: 40rpx;
      font-size: 28rpx;
    }
  }
  .popup-bg {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    margin: auto;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(51, 51, 51, 0.52);
    .popup-con {
      position: relative;
      width: 600rpx;
      padding: 40rpx;
      border-radius: 8rpx;
      background: #ffffff;
      .but-close {
        position: absolute;
        top: 50rpx;
        right: 32rpx;
        width: 24rpx;
        height: 24rpx;
        background: url('https://mpres.hoimore.com/elong/popup-close.png') center center no-repeat;
        background-size: contain;
      }
      .tit {
        line-height: 42rpx;
        font-size: 32rpx;
      }
      .content {
        padding: 0 10rpx;
        margin-top: 64rpx;
        line-height: 42rpx;
        font-size: 28rpx;
        text-align: center;
      }
      .bottom-but {
        display: flex;
        flex-flow: row nowrap;
        justify-content: space-between;
        align-items: center;
        padding: 0 10rpx;
        margin-top: 100rpx;
        .but-del,
        .but-wrong {
          width: 242rpx;
          height: 64rpx;
          text-align: center;
          line-height: 64rpx;
          border-radius: 6rpx;
          box-sizing: border-box;
          font-size: 28rpx;
        }
        .but-del {
          color: #ffffff;
          background-color: $main-color-green;
          border: 2rpx solid $main-color-green;
        }
        .but-wrong {
          color: $main-color-green;
          border: 2rpx solid #e1e1e1;
        }
      }
    }
  }
}
</style>
