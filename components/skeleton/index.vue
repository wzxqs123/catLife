<template>
  <view :class="[`skeleton, skeleton-${variant}, ${animationCss}`]" :style="[mergeStyle(style, { width: type === 'number' ? `${props.width}rpx` : props.width, height: `${props.height}rpx` })]"></view>
</template>
<script lang="ts" setup>
import { defineProps } from 'vue'
import { mergeStyle } from '@/utils/index'
import './index.scss'
const props = defineProps<{
  variant: 'text' | 'circle' | 'rect'
  animation?: 'pulse' | 'wave'
  height?: number | string
  width?: number | string
  style?: any
}>()

const animationCss = props?.animation ? `skeleton-animation-${props.animation}` : 'skeleton-animation-pulse'
const type = typeof props?.width
</script>
