<script>
  import { mapGetters } from "vuex";
  import dayjs from "dayjs";
  export default {
    onLaunch: function () {},
    onShow: function () {
      console.log("App Show");
    },
    onHide: function () {
      console.log("App Hide");
    },
    globalData: {
      // #ifdef MP-WEIXIN
      TitleBar_Height: uni.getSystemInfoSync()["statusBarHeight"], // 当前屏幕状态栏高度
      // #endif
      urlPrefix:
        process.env.NODE_ENV === "development"
          ? "http://127.0.0.1:4523/m1/2803253-0-default"
          : "https://api.mp.yxg.hoimore.com",
      requestName: process.env.NODE_ENV === "development" ? "" : "",
      appid: "646d7265b849f6ed02fea035",
      t: "",
      userInfo: {}, // 用户信息
      isShowPhonePopup: false, // 是否显示授权电话弹窗
      longitude: "", // 经度
      latitude: "", // 纬度
      gpsType: "gcj02", // 坐标类型(wgs84,gcj02)
      searchHotelForm: {
        arrivalDate: dayjs().format("YYYY-MM-DD"), // 入住日期
        departureDate: dayjs().add(1, "day").format("YYYY-MM-DD"), // 离店日期
        arrivalDateRecent: "今天",
        departureDateRecent: "明天",
        dayCount: "1", // 共几晚
        cityName: "", // 城市名称
        cityId: "", // 城市编码
        resultType: "1,2,3,4", // 返回信息类型
        queryText: "", // 查询关键词
        filterList: [], // 过滤项列表
        starRate: "", // 推荐星级
        sort: "Default", // 智能排序
        pageNum: 1, // 页码 从1开始
        pageSize: 10, // 页数 取值范围：1-20，默认为10
      },
      categoryList: [
        {
          text: "经济",
          typeName: "经济型",
          value: 0,
        },
        {
          text: "经济",
          typeName: "经济型",
          value: 1,
        },
        {
          text: "经济",
          typeName: "经济型",
          value: 2,
        },
        {
          text: "三星/舒适",
          typeName: "舒适型",
          value: 3,
        },
        {
          text: "四星/高档",
          typeName: "高档型",
          value: 4,
        },
        {
          text: "五星/豪华",
          typeName: "豪华型",
          value: 5,
        },
        {
          text: "五星/豪华",
          typeName: "豪华型",
          value: "A",
        },
      ],
      // 酒店设置
      facilitiesList: [
        "免费wifi",
        "收费wifi",
        "免费宽带",
        "收费宽带",
        "免费停车场",
        "收费停车场",
        "免费接机服务",
        "收费接机服务",
        "室内游泳池",
        "室外游泳池",
        "健身房",
        "商务中心",
        "会议室",
        "酒店餐厅",
        "叫醒服务",
        "行李寄存",
        "双床",
        "大床",
      ],
    },
    computed: {
      ...mapGetters(["t"]),
    },
    methods: {
      // 获取小程序的code
      getCode: function () {
        let newCode = new Promise(function (resolve, reject) {
          // 发送登录请求
          uni.login({
            success: (res) => {
              resolve(res.code);
            },
            fail: function (err) {
              this.toastShow("信息获取失败");
            },
          });
        });
        return newCode;
      },
      toastShow: function (titleCon) {
        // 弹窗
        uni.showToast({
          title: titleCon,
          icon: "none",
          duration: 1500,
        });
      },
    },
  };
</script>

<style lang="scss">
  /*每个页面公共css */
  @import "@/uni_modules/uni-scss/index.scss";
  /* #ifndef APP-NVUE */
  @import "@/static/customicons.css";
  @import "@/uni.scss";
  @import "@/themes/index.scss";

  // 设置整个项目的背景色
  page {
    background-color: #eceef1;
    color: #333;
  }

  /* #endif */

  .primary-bg {
    background-color: $main-color-green;
  }
  .primary-color {
    color: $main-color-green;
  }
  .uni-loadmore {
    height: 44rpx;
    line-height: 44rpx;
    text-align: center;
    padding-bottom: 16rpx;
    font-size: 24rpx;
    color: #aca4c0;
  }
  .icon-adric0,
  .icon-adric1 {
    background: url("https://mpres.hoimore.com/elong/citySearch/city.png")
      center center no-repeat;
    background-size: contain;
  }
  .icon-adric2,
  .icon-adric5,
  .icon-adric6,
  .icon-adric7,
  .icon-adric8,
  .icon-adric9,
  .icon-adric10,
  .icon-adric11,
  .icon-adric12,
  .icon-adric13 {
    background: url("https://mpres.hoimore.com/elong/citySearch/address.png")
      center center no-repeat;
    background-size: contain;
  }
  .icon-adric3 {
    background: url("https://mpres.hoimore.com/elong/citySearch/business.png")
      center center no-repeat;
    background-size: contain;
  }
  .icon-adric4 {
    background: url("https://mpres.hoimore.com/elong/citySearch/hotel.png")
      center center no-repeat;
    background-size: contain;
  }
  .check {
    background: url("https://mpres.hoimore.com/elong/check.png") center center
      no-repeat;
    background-size: contain;
  }
  .uncheck {
    background: url("https://mpres.hoimore.com/elong/uncheck.png") center center
      no-repeat;
    background-size: contain;
  }
  .brand-corner1,
  .brand-corner2,
  .brand-corner3 {
    position: absolute;
    top: 0;
    left: 0;
    height: 28rpx;
  }
  .brand-corner1 {
    width: 130rpx;
    background: url("https://mpres.hoimore.com/elong/brand-corner1.png") center
      center no-repeat;
    background-size: contain;
  }
  .brand-corner2 {
    width: 130rpx;
    background: url("https://mpres.hoimore.com/elong/brand-corner2.png") center
      center no-repeat;
    background-size: 100%;
  }
  .brand-corner3 {
    width: 110rpx;
    background: url("https://mpres.hoimore.com/elong/brand-corner3.png") center
      center no-repeat;
    background-size: contain;
  }
  .price-starLevel {
    .popup-con {
      .popup-price,
      .popup-star-level {
        .list {
          .checklist-box {
            width: 168rpx;
            height: 80rpx;
            padding: 0;
            margin-top: 0;
            margin-right: 10rpx;
            margin-bottom: 10rpx;
            background-color: #f5f5f5;
            border: none;
            font-size: 24rpx;
            color: #666;
            text-align: center;
            line-height: 80rpx;
            border-radius: 5rpx;
            .checklist-content {
              justify-content: center;
            }
          }
        }
      }
    }
  }
  .screen-wrap {
    .screen-list {
      .screen-list-right {
        .list {
          .checklist-box {
            min-width: 100rpx;
            height: 80rpx;
            padding: 0 28rpx;
            margin-top: 0;
            margin-right: 20rpx;
            margin-bottom: 20rpx;
            background-color: #f5f5f5;
            border: none;
            text-align: center;
            line-height: 58rpx;
            border-radius: 5rpx;
            .checklist-content {
              justify-content: center;

              .checklist-text {
                line-height: 80rpx;
                font-size: 24rpx;
              }
            }
          }
        }
      }
    }
  }
</style>
