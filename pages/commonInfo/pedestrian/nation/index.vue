<template>
  <NationIndexList @bindClick="bindClick"></NationIndexList>
</template>
<script lang="ts" setup>
import NationIndexList from '@/components/nation-index-list/index.vue'
const pages = getCurrentPages()
const bindClick = (name: string) => {
  const prevPage = pages[pages.length - 2]
  prevPage.onShow({ name: name })
  uni.navigateBack()
}
</script>
<style lang="scss" scoped></style>
