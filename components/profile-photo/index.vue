<template>
  <view class="profile">
    <uni-row>
      <uni-col :span="16" :offset="1">
        <view class="profile-box">
          <image :src="src" mode="widthFix" :style="getStyle" :class="class"></image>
          <view class="profile-box-title">
            <slot></slot>
          </view>
        </view>
      </uni-col>
      <uni-col :span="2" :push="5">
        <view>
          <uni-icons type="right" size="16" />
        </view>
      </uni-col>
    </uni-row>
  </view>
</template>
<script lang="ts" setup>
import { defineProps, computed } from 'vue'
const props = defineProps<{
  size: string
  src: any
  style: string
}>()
const getStyle = computed(() => {
  return `width:${props.size}rpx;height:${props.size}rpx;border-radius:50%`
})
</script>
