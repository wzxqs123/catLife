<template>
  <uni-indexed-list :options="list" :showSelect="false" @click="bindClick"></uni-indexed-list>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import nation from './nation.json'
const emit = defineEmits<{ (e: 'bindClick', value: string): void }>()
const list = nation.map((item) => {
  return {
    letter: item.name.toLocaleUpperCase(),
    data: item.countrys.map((itemCountrys) => {
      return itemCountrys.name
    }),
  }
})
const bindClick = ({ item }) => {
  emit('bindClick', item.name)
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
