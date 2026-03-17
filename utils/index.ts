/**
 * 通用js方法封装处理
 * Copyright (c) 2019 ruoyi
 */

// 日期格式化
export function parseTime(time: string | number | Date, pattern = '') {
  if (arguments?.length === 0 || !time) {
    return null
  }
  const format = pattern || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (typeof time === 'string' && /^[0-9]+$/.test(time)) {
      time = parseInt(time)
    } else if (typeof time === 'string') {
      time = time
        .replace(new RegExp(/-/gm), '/')
        .replace('T', ' ')
        .replace(new RegExp(/\.[\d]{3}/gm), '')
    }
    if (typeof time === 'number' && time.toString().length === 10) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj: any = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  }
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result: string | any[], key: string) => {
    let value = formatObj[key]
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value]
    }
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return time_str
}

// 日期处理
export function dateFormat (originalTimes: any) {
	const times = resetTime(originalTimes)
	const today = resetTime(parseTime(new Date(), '{y}-{m}-{d}'));
	const weekList = ["日", "一", "二", "三", "四", "五", "六"]
	let date: any = new Date(times);
	let recent = "";
	if (times == today) {
		recent = "今天";
	} else if (times - today === 24 * 3600 * 1000) {
		recent = "明天";
	} else if (times - today === 2 * 24 * 3600 * 1000) {
		recent = "后天";
	}
	var year = date.getFullYear()
	var month = parseInt(date.getMonth() + 1) > 9 ? parseInt(date.getMonth() + 1) : '0' + parseInt(date.getMonth() + 1)
	var day =  date.getDate() > 9 ? date.getDate() : '0' + date.getDate()
	return {
		dateStr: year + "-" + month + "-" + day,
		week: "周" + weekList[date.getDay()],
		recent
	};
}

//清除时间 时 分 秒 毫秒
export function resetTime (dateStr: string) {
	var date: any = new Date(dateStr.replace(/-/g, "/"));
	date.setHours(0);
	date.setMinutes(0);
	date.setSeconds(0);
	date.setMilliseconds(0);
	return date * 1;
}

// 转换字符串，undefined,null等转化为""
export function parseStrEmpty(str: string) {
  if (!str || str == 'undefined' || str == 'null') {
    return ''
  }
  return str
}

// 验证是否为blob格式
export async function blobValidate(data: { text: () => any }) {
  try {
    const text = await data.text()
    JSON.parse(text)
    return false
  } catch (error) {
    return true
  }
}

export const objectToString = (style: object | string): string => {
  if (style && typeof style === 'object') {
    let styleStr = ''
    Object.keys(style).forEach((key) => {
      const lowerCaseKey = key.replace(/([A-Z])/g, '-$1').toLowerCase()
      styleStr += `${lowerCaseKey}:${style[key]};`
    })
    return styleStr
  } else if (style && typeof style === 'string') {
    return style
  }
  return ''
}

export const mergeStyle = (style1?: object | string, style2?: object | string): object | string => {
  if (style1 && typeof style1 === 'object' && style2 && typeof style2 === 'object') {
    return Object.assign({}, style1, style2)
  }
  return objectToString(style1 || {}) + objectToString(style2 || {})
}

export const imagehandle = (url: string, oldVal = /Hotel120_120/g, newVal = 'Hotel350_350') => {
  return url.replace(oldVal, newVal);
}