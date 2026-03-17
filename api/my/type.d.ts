export interface MyInfo {
  img: string
  nickName: string
  sex: number
  phone: string
}
export interface SetPhone {
  phone: string
  captcha: string
}
export interface InfoEdit {
  img?: string
  nickName?: string
  sex?: number
  addr?: string
  id?: string
}
export interface PedestrianList {
  name: string
  phone: string
  surname: string
  ename: string
  sex: number
  nationality: string
  birthDate: string
  idNumber: string
  idNumValidDate: string
  passport: string
  passportValidDate: string
  driversLicense: string
  driversLicenseValidDate: string
  soldier: string
  soldierValidDate: string
  returnHome: string
  returnHomeValidDate: string
  taiwanCompatriots: string
  taiwanCompatriotsValidDate: string
  hkMacaoPass: string
  hkMacaoPassValidDate: string
  taiwan: string
  taiwanValidDate: string
  internationalSeamen: string
  internationalSeamenValidDate: string
  hkMacaoLive: string
  hkMacaoLiveValidDate: string
  taiwanLive: string
  taiwanLiveValidDate: string
  other: string
  otherValidDate: string
  isMyself: string
}
export interface Getputurl {
  bucketName: string
  httpMethod: string
  contentType: string
  key: string
}
export interface PedestrianUpdateParams {
  img: string
  nickName: string
  sex: number
  addr: string
  id: string
}
export interface PedestrianAddParams {
  name: string
  phone: string
  idNumber: string
  idNumValidDate: string
  surname: string
  ename: string
  sex: number
  nationality: string
  birthDate: string
  passport: string
  passportValidDate: string
  driversLicense: string
  driversLicenseValidDate: string
  soldier: string
  soldierValidDate: string
  returnHome: string
  returnHomeValidDate: string
  taiwanCompatriots: string
  taiwanCompatriotsValidDate: string
  hkMacaoPass: string
  hkMacaoPassValidDate: string
  taiwanLive: string
  taiwanLiveValidDate: string
  other: string
  otherValidDate: string
  isMyself: number
}
export interface AddMailAddressParams {
  name: string
  phone: string
  province: string
  city: string
  area: string
  address: string
  isDefault: number
}

export interface InvoiceTitleParams {
  id: string
  type: string
  title: string
  taxNumber: string
}
export interface MailParams {
  id?: string
  mailBox?: string
  isDefault?: number | boolean
}
export interface InvoiceAddQuery {
  orderId?: string
  invoiceTitleId?: string
  mailboxId?: string
  bill?: boolean
}

export interface InvoicePage {
  id: string
  name: string
  basicInfo: string
  checkInDate: string
  leaveDate: string
  amount: number
  state: string
  billingTime: string
  title: string
  bill: number
}

export interface InvoiceDetail {
  id: string
  title: string
  drawer: string
  taxNumber: string
  mailbox: string
  state: string
}
