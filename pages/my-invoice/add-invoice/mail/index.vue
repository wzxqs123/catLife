<template>
  <view class="invoice-title-popup">
    <view class="invoice-title-popup-head">
      <view class="invoice-title-popup-head-icon" @click="onMailClose">
        <uni-icons type="closeempty" size="24" />
      </view>
      <view>选择邮箱</view>
    </view>
    <view class="invoice-title-popup-button"><button @click="onAddMail">添加新邮箱地址</button> </view>
    <radio-group @change="onMailRadioChange">
      <view>
        <label class="uni-list-cell uni-list-cell-pd" v-for="(item, index) in list" :key="item">
          <view>
            <radio :value="item" @change="onChange" />
          </view>
          <view>{{ item }}</view>
          <view>
            <uni-icons type="forward" size="24" />
          </view>
        </label>
      </view>
    </radio-group>
  </view>
</template>
<script lang="ts" setup>
import { ref, computed } from 'vue'
import { PageQuery } from '@/types/fetch'

const props = defineProps<{
  mailList: string[]
}>()
const emit = defineEmits<{ (e: 'onAddMail'): void; (e: 'onMailRadioChange', value: string): void; (e: 'onMailClose'): void }>()
const list = computed(() => {
  return props.mailList
})
const onMailRadioChange = (evt) => {
  emit('onMailRadioChange', evt.detail.value)
}
const onAddMail = () => {
  emit('onAddMail')
}
const onMailClose = () => {
  emit('onMailClose')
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
  }
}
</style>
