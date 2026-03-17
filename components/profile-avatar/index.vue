<template>
  <view>
    <uni-row>
      <uni-col span="18">
        <view className="profile-box">
          <image :src="src" mode="widthFix" :style="getStyle" :class="class"></image>
        </view>
      </uni-col>
      <uni-col span="1">
        <uni-icons type="right" size="14" />
      </uni-col>
    </uni-row>
  </view>
</template>
<script lang="ts" setup>
import { computed, defineProps } from 'vue'
const props = defineProps<{
  size: string
  src: string
  style: string
}>()

const getStyle = computed(() => {
  return `width:${props.size}rpx;height:${props.size}rpx`
})
</script>
