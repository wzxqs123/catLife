<template>
  <view class="invoice-title-popup">
    <view class="invoice-title-popup-head">
      <view class="invoice-title-popup-head-icon" @click="onClose">
        <uni-icons type="closeempty" size="24" />
      </view>
      <view>选择发票</view>
    </view>
    <view class="invoice-title-popup-button"><button @click="onAddInvoiceTitle">添加新发票抬头</button> </view>
    <view class="uni-list">
      <radio-group @change="onTitleRadioChange">
        <view class="uni-list-cell uni-list-cell-pd" v-for="(item, index) in data?.rows" :key="item.id">
          <label class="uni-list-cell-box">
            <view>
              <radio :value="item.id" />
            </view>
            <view>{{ item.title }}</view>
          </label>
          <view @click="onEditInvoiceTitle(item)">
            <uni-icons type="compose" size="24" />
          </view>
        </view>
      </radio-group>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { computed, ref } from 'vue'
import { PageQuery } from '@/types/fetch'
const query = ref<PageQuery>({
  pageNum: 1,
  pageSize: 10,
})

const props = defineProps<{
  data: any
}>()
const emit = defineEmits<{
  (e: 'onClose'): void
  (e: 'onTitleRadioChange'): void
  (e: 'onAddInvoiceTitle'): void
  (e: 'onEditInvoiceTitle', item): void
}>()
const data = computed(() => {
  return props.data
})
const onAddInvoiceTitle = () => {
  emit('onAddInvoiceTitle')
}
const onTitleRadioChange = (evt) => {
  const invoiceItem = props.data.rows.find((item) => item.id === evt.detail.value)
  emit('onTitleRadioChange', invoiceItem)
}
const onEditInvoiceTitle = (item) => {
  emit('onEditInvoiceTitle', item)
}
const onClose = () => {
  emit('onClose')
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
  }

  &-button {
    margin: 20rpx 20rpx;
  }

  .uni-list-cell {
    position: relative;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 10rpx 20rpx;
    &-box {
      display: flex;
    }
  }
}
</style>
