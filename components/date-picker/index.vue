<template>
  <view class="container">
    <picker mode="date" :value="value" @change="bindDateChange">
      <view>{{ state ? value : date || name }}</view>
    </picker>
  </view>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
const props = defineProps<{ name: string; type: string; date: string }>()
const emit = defineEmits<{ (e: 'bindDateChange', value: string, name: string) }>()
const value = ref<string>()
const state = ref<boolean>(false)
const bindDateChange = (event) => {
  value.value = event.detail.value
  state.value = true
  emit('bindDateChange', event.detail.value, props.type)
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
