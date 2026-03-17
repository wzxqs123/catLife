<template>
  <view class="container">
    <picker :value="index" :range="range" @change="bindPickerChange">
      <view class="uni-input" v-if="!isState">{{ state ? (certificateList.includes(range[index]) ? title : range[index]) : title || range[index] }}</view>
      <view class="box" v-if="isState" :style="{ height: boxHeight + 'px' }"></view>
    </picker>
  </view>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
const props = defineProps<{
  isState?: boolean
  boxHeight: string
  title: string
  certificateList: string
}>()
const emit = defineEmits<{ (e: 'bindPickerChange', value: string, isState?: boolean) }>()
const index = ref<number>(0)
const state = ref<boolean>(false)
const range = ['身份证', '护照', '驾照', '军人证', '回乡证', '台胞证', '港澳通行证', '台湾通行证', '国际海员证', '港澳居民居住证', '其他']
const bindPickerChange = (event) => {
  state.value = true
  index.value = event.detail.value
  emit('bindPickerChange', range[event.detail.value], props.isState)
}
</script>
<style lang="scss" scoped>
.container {
  position: relative;

  .box {
    position: absolute;
    width: 100%;
  }
}
</style>
