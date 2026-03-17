<template>
  <view class="container">
    <view class="invoice-title-popup-head">
      <view class="invoice-title-popup-head-icon" @click="onEditInvoiceBack">
        <uni-icons type="back" size="24" />
      </view>
      <view>编辑抬头</view>
      <view class="invoice-title-popup-head-save" @click="onSave">保存</view>
    </view>
    <view class="edit-invoicetitle">
      <view class="input-cn">
        <view class="label-text">类型</view>
        <view class="nav-list">
          <text v-for="(item, index) in navList" :key="'nav' + index" class="nav-item" :class="navSel == index ? 'nav-item-active' : ''" @tap="tapNav(index)"> {{ item }}</text>
        </view>
      </view>
      <view class="input-cn">
        <view class="label-text">抬头</view>
        <input class="con" type="text" placeholder-style="color:#999" placeholder="必填，公司全称" v-model="from.title" />
      </view>
      <view class="input-cn" v-if="navList[navSel] !== '个人'">
        <view class="label-text">税号</view>
        <input class="con" type="text" placeholder-style="color:#999" :placeholder="navList[navSel] === '非企业性单位' ? '选填，单位有则必须填写' : '必填，纳税人识别号'" v-model="from.taxNumber" />
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ref, watch } from 'vue'
import { InvoiceTitleParams } from '@/api/my/type'
import { useInvoiceTitle } from '@/api/my/invoicetitle'
import { onLoad } from '@dcloudio/uni-app'
const navList = ref(['企业', '个人', '非企业性单位'])
const navSel = ref(0)
const { addInvoiceTitle } = useInvoiceTitle()
const props = defineProps<{ editInvoiceEdit }>()
const emit = defineEmits<{ (e: 'onEditInvoiceBack'): void }>()
const from = ref<InvoiceTitleParams>({
  id: '',
  type: '',
  title: '',
  taxNumber: '',
})
const tapNav = (index) => {
  if (navSel.value != index) {
    navSel.value = index
  }
}
const onSave = () => {
  addInvoiceTitle(from.value)
}
const onEditInvoiceBack = () => {
  emit('onEditInvoiceBack')
}

watch(
  () => props.editInvoiceEdit,
  () => {
    from.value = props.editInvoiceEdit
    console.log(from.value)
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
$main-color-green: #0bc071;

.container {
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
  }

  .edit-invoicetitle {
    padding-top: 20rpx;

    .input-cn {
      position: relative;
      display: flex;
      align-items: center;
      border-bottom: 1rpx solid #e1e1e1;
      background-color: white;
      font-size: 28rpx;

      .nav-list {
        position: relative;
        display: flex;
        flex-flow: row nowrap;
        background-color: white;
        justify-content: space-between;
        flex: 1;

        .nav-item {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 80rpx;
          flex: 1;
          font-size: 28rpx;
          line-height: 80rpx;
        }
        .nav-item-active {
          color: $main-color-green;
          position: relative;
        }

        .nav-item-active::after {
          content: ' ';
          position: absolute;
          left: 0rpx;
          bottom: 0;
          width: 100%;
          height: 1rpx;
          background-color: $main-color-green;
          border-radius: 10rpx;
          transition: 0.2s all linear;
        }

        .line {
          position: absolute;
          left: 48rpx;
          bottom: -4rpx;
          height: 4rpx;
          background-color: $main-color-green;
          border-radius: 10rpx;
          transition: 0.2s all linear;
        }
      }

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

    &-button {
      padding: 20rpx 20rpx;
    }
  }
}
</style>
