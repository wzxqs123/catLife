export const validIdCard = (str: any) => {
  var str = str
  var reg = /^[1-9]\d{5}[1-9]\d{3}((0[1-9])|(1[0-2]))((0[1-9])|([1-2]\d)|(3[0-1]))((\d{4})|(\d{3}[Xx]))$/
  // 用于存储结果
  var result = {} as any
  if (reg.test(str)) {
    var sum = 0
    var arrID = str.split('')
    var arrWi = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
    var arrY = [1, 0, 10, 9, 8, 7, 6, 5, 4, 3, 2]
    for (var i = 0; i < arrWi.length; i++) {
      sum += arrID[i] * arrWi[i]
    }
    sum %= 11
    var lastID = arrID[arrID.length - 1]
    if (lastID == 'X' || lastID == 'x') {
      lastID = 10
    }
    if (arrY[sum] == lastID) {
      result['check'] = true
      result['birthday'] = str.substr(6, 8)
      result['cityCode'] = str.substr(0, 6)
      result['gender'] = str.substr(14, 3) % 2 == 0 ? '女' : '男'
      result['age'] = getAge(str.substr(6, 4) + '-' + str.substr(10, 2) + '-' + str.substr(12, 2))
    } else {
      result['check'] = false
      result['error'] = '身份证号码输入错误'
    }
  } else {
    result['check'] = false
    result['error'] = '身份证号码格式有误'
  }
  return result
}

// 判断手机是否正确
export const isMobile = (phone: string) => {
  return /^1[3-9]\d{9}$/.test(phone)
}

export function validEmail(email: string): boolean {
  const reg = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  return reg.test(email)
}
