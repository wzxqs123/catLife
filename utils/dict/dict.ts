import { computed } from "vue";
import { DictStore } from "./type";
import { ref, watch, Ref } from "vue";
import request from "@/utils/request";
// import { useFetch, useApps } from 'fetch'

const dictStore = ref<DictStore<any>>(
  JSON.parse(uni.getStorageSync("dict") || "{}")
);

watch(dictStore, (value) => {
  uni.setStorageSync("dict", JSON.stringify(value));
});

const dictLoading = ref<{ [key: string]: boolean }>({});

export const useDict = <T = string>(...args: string[]): Ref<DictStore<T>> => {
  const getDicts = (dictType: string) => {
    const requestName = getApp().globalData.requestName || "/app/b2b-travel";
    return request(
      `${requestName}/dict/data/type/${dictType}`,
      {},
      "GET",
      false,
      "http://172.22.0.249:8082"
    );
  };
  args.forEach((dictType) => {
    if (!dictStore.value[dictType] && !dictLoading.value[dictType]) {
      dictStore.value[dictType] = [];
      dictLoading.value[dictType] = true;
      getDicts(dictType)
        .then((result: any) => {
          dictStore.value = {
            ...dictStore.value,
            [dictType]: result.rows.map((item) => {
              let business: any = item.business;
              if (typeof item.business === "string") {
                try {
                  business = JSON.parse(item.business);
                } catch (error) {}
              }
              return {
                ...item,
                label: item.dictLabel,
                value: item.dictValue,
                type: item.type,
                business,
              };
            }),
          };
        })
        .finally(() => {
          dictLoading.value[dictType] = false;
        });
    }
  });
  return dictStore;
};

export const useDictArr = (...args: string[]) => {
  const type = Array.isArray(args) ? args : [args];
  const dict = useDict(...type);
  const dictOption = computed(() => {
    return type.flatMap((t) => {
      return dict.value[t] || [];
    });
  });
  return dictOption;
};
