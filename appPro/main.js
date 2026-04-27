import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false

App.mpType = 'app'

// 全局挂载模拟数据
Vue.prototype.$mockData = {
  // 轮播图数据
  banners: [
    {
      id: 1,
      image: '/static/images/banner1.jpg',
      title: '健康生活，从这里开始',
      link: ''
    },
    {
      id: 2,
      image: '/static/images/banner2.jpg',
      title: '专业医疗服务，守护您的健康',
      link: ''
    },
    {
      id: 3,
      image: '/static/images/banner3.jpg',
      title: '优质商品，限时特惠',
      link: ''
    }
  ],

  // 首页模块
  modules: [
    {
      id: 1,
      name: '指导',
      icon: '/static/images/icon-guidance.png',
      description: '健康指导，专业建议'
    },
    {
      id: 2,
      name: '服务',
      icon: '/static/images/icon-service.png',
      description: '医疗服务，贴心呵护'
    },
    {
      id: 3,
      name: '咨询',
      icon: '/static/images/icon-consult.png',
      description: '在线咨询，专家解答'
    }
  ],

  // 文章列表
  articles: [
    {
      id: 1,
      title: '春季养生小贴士：这5个习惯让你更健康',
      author: '张医生',
      image: '/static/images/article1.jpg',
      date: '2026-04-25',
      views: 1256,
      summary: '春季是万物复苏的季节，也是养生的好时机。本文将为您介绍5个春季养生的好习惯...'
    },
    {
      id: 2,
      title: '如何正确预防心脑血管疾病？专家这样说',
      author: '李教授',
      image: '/static/images/article2.jpg',
      date: '2026-04-24',
      views: 2345,
      summary: '心脑血管疾病是中老年人的常见疾病，预防胜于治疗。让我们听听专家的建议...'
    },
    {
      id: 3,
      title: '日常饮食中的这些误区，你中了几个？',
      author: '王营养师',
      image: '/static/images/article3.jpg',
      date: '2026-04-23',
      views: 987,
      summary: '很多人在日常饮食中存在一些误区，这些误区可能会影响我们的健康。今天就来盘点一下...'
    }
  ],

  // 商品分类
  categories: [
    {
      id: 1,
      name: '全部',
      icon: ''
    },
    {
      id: 2,
      name: '医疗器械',
      icon: ''
    },
    {
      id: 3,
      name: '保健品',
      icon: ''
    },
    {
      id: 4,
      name: '护理用品',
      icon: ''
    },
    {
      id: 5,
      name: '中医养生',
      icon: ''
    }
  ],

  // 商品列表
  products: [
    {
      id: 1,
      name: '智能血压计 精准测量 家用必备',
      image: '/static/images/product1.jpg',
      price: 199.00,
      originalPrice: 299.00,
      points: 1990,
      category: '医疗器械',
      sales: 2345,
      stock: 100,
      specs: [
        { id: 1, name: '标准版', price: 199.00, points: 1990, stock: 50 },
        { id: 2, name: '豪华版', price: 299.00, points: 2990, stock: 30 },
        { id: 3, name: '旗舰版', price: 399.00, points: 3990, stock: 20 }
      ],
      description: '采用先进的传感技术，测量精准，操作简单，适合家庭使用。大屏显示，数据清晰可见。'
    },
    {
      id: 2,
      name: '天然维生素C 增强免疫力 100片装',
      image: '/static/images/product2.jpg',
      price: 68.00,
      originalPrice: 98.00,
      points: 680,
      category: '保健品',
      sales: 5678,
      stock: 500,
      specs: [
        { id: 1, name: '100片装', price: 68.00, points: 680, stock: 300 },
        { id: 2, name: '200片装', price: 128.00, points: 1280, stock: 200 }
      ],
      description: '精选天然原料，高含量维生素C，每日一片，增强免疫力，呵护健康。'
    },
    {
      id: 3,
      name: '成人护理垫 隔尿垫 一次性使用 10片装',
      image: '/static/images/product3.jpg',
      price: 29.90,
      originalPrice: 39.90,
      points: 299,
      category: '护理用品',
      sales: 8901,
      stock: 1000,
      specs: [
        { id: 1, name: '10片装', price: 29.90, points: 299, stock: 500 },
        { id: 2, name: '30片装', price: 79.90, points: 799, stock: 300 }
      ],
      description: '高分子吸水材料，快速吸收，保持干爽，适合卧床人士使用。'
    },
    {
      id: 4,
      name: '艾灸盒 随身灸 家用艾灸仪器',
      image: '/static/images/product4.jpg',
      price: 89.00,
      originalPrice: 129.00,
      points: 890,
      category: '中医养生',
      sales: 3456,
      stock: 200,
      specs: [
        { id: 1, name: '单联灸', price: 89.00, points: 890, stock: 100 },
        { id: 2, name: '四联灸', price: 159.00, points: 1590, stock: 60 },
        { id: 3, name: '六联灸', price: 199.00, points: 1990, stock: 40 }
      ],
      description: '传统中医养生方式，温经通络，祛湿散寒，适合家庭日常保健。'
    }
  ],

  // 个人信息
  userInfo: {
    id: 1,
    avatar: '/static/images/avatar.jpg',
    name: '张三',
    phone: '138****8888',
    balance: 1256.80,
    points: 5680,
    coupons: 3
  },

  // 订单列表
  orders: [
    {
      id: '202604250001',
      orderNo: '202604250001',
      status: 'pending_payment',
      statusText: '待付款',
      createTime: '2026-04-25 10:30:00',
      totalAmount: 199.00,
      products: [
        {
          id: 1,
          name: '智能血压计 精准测量 家用必备',
          image: '/static/images/product1.jpg',
          price: 199.00,
          quantity: 1,
          spec: '标准版'
        }
      ]
    },
    {
      id: '202604240002',
      orderNo: '202604240002',
      status: 'pending_shipment',
      statusText: '待发货',
      createTime: '2026-04-24 14:20:00',
      totalAmount: 68.00,
      products: [
        {
          id: 2,
          name: '天然维生素C 增强免疫力 100片装',
          image: '/static/images/product2.jpg',
          price: 68.00,
          quantity: 1,
          spec: '100片装'
        }
      ]
    },
    {
      id: '202604230003',
      orderNo: '202604230003',
      status: 'pending_receipt',
      statusText: '待收货',
      createTime: '2026-04-23 09:15:00',
      totalAmount: 29.90,
      products: [
        {
          id: 3,
          name: '成人护理垫 隔尿垫 一次性使用 10片装',
          image: '/static/images/product3.jpg',
          price: 29.90,
          quantity: 1,
          spec: '10片装'
        }
      ]
    },
    {
      id: '202604220004',
      orderNo: '202604220004',
      status: 'pending_evaluation',
      statusText: '待评价',
      createTime: '2026-04-22 16:45:00',
      totalAmount: 89.00,
      products: [
        {
          id: 4,
          name: '艾灸盒 随身灸 家用艾灸仪器',
          image: '/static/images/product4.jpg',
          price: 89.00,
          quantity: 1,
          spec: '单联灸'
        }
      ]
    }
  ],

  // 收益数据
  earnings: {
    total: 12580.00,
    pending: 2560.00,
    withdrawable: 8900.00,
    detailList: [
      {
        id: 1,
        type: 'direct_sale',
        typeText: '直接销售',
        amount: 100.00,
        time: '2026-04-25 10:30:00',
        description: '智能血压计销售提成'
      },
      {
        id: 2,
        type: 'team_sale',
        typeText: '团队销售',
        amount: 50.00,
        time: '2026-04-24 14:20:00',
        description: '团队成员销售提成'
      },
      {
        id: 3,
        type: 'invite',
        typeText: '邀请奖励',
        amount: 200.00,
        time: '2026-04-23 09:15:00',
        description: '成功邀请好友注册奖励'
      }
    ]
  },

  // 优惠券数据
  coupons: {
    product: [
      {
        id: 1,
        name: '智能血压计专用券',
        amount: 20,
        minAmount: 199,
        validTime: '2026-05-31',
        status: 'available'
      },
      {
        id: 2,
        name: '维生素C专用券',
        amount: 10,
        minAmount: 68,
        validTime: '2026-05-15',
        status: 'available'
      }
    ],
    general: [
      {
        id: 3,
        name: '新用户专享券',
        amount: 50,
        minAmount: 200,
        validTime: '2026-04-30',
        status: 'available'
      }
    ],
    category: [
      {
        id: 4,
        name: '医疗器械满减券',
        amount: 30,
        minAmount: 300,
        validTime: '2026-05-20',
        status: 'available'
      }
    ]
  },

  // 地址列表
  addresses: [
    {
      id: 1,
      name: '张三',
      phone: '13888888888',
      province: '广东省',
      city: '深圳市',
      district: '南山区',
      detail: '科技园路123号健康大厦A座1201室',
      isDefault: true
    },
    {
      id: 2,
      name: '李四',
      phone: '13999999999',
      province: '北京市',
      city: '北京市',
      district: '朝阳区',
      detail: '建国路88号现代城B座2305室',
      isDefault: false
    }
  ],

  // 银行卡列表
  cards: [
    {
      id: 1,
      bankName: '中国工商银行',
      cardNo: '6222 **** **** 1234',
      cardType: '储蓄卡',
      isDefault: true
    },
    {
      id: 2,
      bankName: '招商银行',
      cardNo: '6225 **** **** 5678',
      cardType: '信用卡',
      isDefault: false
    }
  ],

  // 团队列表
  team: [
    {
      id: 2,
      avatar: '/static/images/avatar2.jpg',
      name: '李四',
      phone: '139****9999',
      joinTime: '2026-03-15',
      totalSales: 5680,
      memberCount: 5
    },
    {
      id: 3,
      avatar: '/static/images/avatar3.jpg',
      name: '王五',
      phone: '137****7777',
      joinTime: '2026-04-01',
      totalSales: 3200,
      memberCount: 3
    },
    {
      id: 4,
      avatar: '/static/images/avatar4.jpg',
      name: '赵六',
      phone: '136****6666',
      joinTime: '2026-04-10',
      totalSales: 1500,
      memberCount: 1
    }
  ],

  // 收藏列表
  favorites: [
    {
      id: 1,
      title: '春季养生小贴士：这5个习惯让你更健康',
      author: '张医生',
      image: '/static/images/article1.jpg',
      date: '2026-04-25',
      views: 1256
    },
    {
      id: 2,
      title: '如何正确预防心脑血管疾病？专家这样说',
      author: '李教授',
      image: '/static/images/article2.jpg',
      date: '2026-04-24',
      views: 2345
    }
  ],

  // 积分详情
  pointsDetail: [
    {
      id: 1,
      type: 'income',
      typeText: '收入',
      amount: 100,
      time: '2026-04-25 10:30:00',
      description: '购买商品赠送积分'
    },
    {
      id: 2,
      type: 'expense',
      typeText: '支出',
      amount: 200,
      time: '2026-04-24 14:20:00',
      description: '积分兑换商品'
    },
    {
      id: 3,
      type: 'income',
      typeText: '收入',
      amount: 50,
      time: '2026-04-23 09:15:00',
      description: '邀请好友奖励积分'
    }
  ],

  // 关于信息
  about: {
    appName: '医疗健康',
    version: '1.0.0',
    description: '医疗健康服务平台，为您提供专业的健康指导、医疗服务和优质商品。',
    contactPhone: '400-123-4567',
    contactEmail: 'service@health.com',
    officialWebsite: 'www.health.com'
  }
}

// 全局工具方法
Vue.prototype.$utils = {
  // 格式化价格
  formatPrice: function(price) {
    return parseFloat(price).toFixed(2)
  },
  
  // 显示Toast
  showToast: function(title, icon = 'none') {
    uni.showToast({
      title: title,
      icon: icon,
      duration: 2000
    })
  },
  
  // 显示加载中
  showLoading: function(title = '加载中...') {
    uni.showLoading({
      title: title,
      mask: true
    })
  },
  
  // 隐藏加载中
  hideLoading: function() {
    uni.hideLoading()
  },
  
  // 页面跳转
  navigateTo: function(url) {
    uni.navigateTo({
      url: url
    })
  },
  
  // 返回上一页
  navigateBack: function(delta = 1) {
    uni.navigateBack({
      delta: delta
    })
  }
}

const app = new Vue({
  ...App
})

app.$mount()
