<template>
  <view class="bargain-page">
    <view class="tabs-header">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'products' }"
        @tap="switchTab('products')"
      >
        <text class="tab-text">砍价商品</text>
        <view class="tab-indicator" v-if="currentTab === 'products'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'my' }"
        @tap="switchTab('my')"
      >
        <text class="tab-text">我的砍价</text>
        <view class="tab-indicator" v-if="currentTab === 'my'"></view>
      </view>
    </view>

    <scroll-view class="content-scroll" scroll-y>
      <view v-if="currentTab === 'products'" class="products-container">
        <view class="activity-banner">
          <view class="banner-left">
            <text class="banner-title">好友砍价</text>
            <text class="banner-desc">邀请好友帮砍，砍到最低价</text>
          </view>
          <view class="banner-right">
            <view class="countdown-wrap">
              <text class="countdown-label">距结束</text>
              <view class="countdown-timer">
                <view class="timer-num">{{ timeLeft.hours }}</view>
                <text class="timer-colon">:</text>
                <view class="timer-num">{{ timeLeft.minutes }}</view>
                <text class="timer-colon">:</text>
                <view class="timer-num">{{ timeLeft.seconds }}</view>
              </view>
            </view>
          </view>
        </view>

        <view class="rules-section">
          <view class="rules-header">
            <text class="rules-title">砍价规则</text>
          </view>
          <view class="rules-list">
            <view class="rule-item">
              <text class="rule-icon">🎯</text>
              <text class="rule-text">选择商品发起砍价，邀请好友助力</text>
            </view>
            <view class="rule-item">
              <text class="rule-icon">📊</text>
              <text class="rule-text">砍价可能成功可能失败，好友越多成功率越高</text>
            </view>
            <view class="rule-item">
              <text class="rule-icon">💰</text>
              <text class="rule-text">砍价成功后，以砍后价格下单购买</text>
            </view>
          </view>
        </view>

        <view class="section-header">
          <text class="section-title">热门砍价</text>
        </view>

        <view class="products-list">
          <view 
            class="product-card" 
            v-for="product in products" 
            :key="product.id"
            @tap="goToProductDetail(product)"
          >
            <view class="product-image-wrap">
              <image class="product-image" :src="product.image" mode="aspectFill" />
              <view class="product-badge">
                <text class="badge-text">砍价</text>
              </view>
              <view class="product-timer">
                <text class="timer-text">距结束 {{ formatEndTime(product.endTime) }}</text>
              </view>
            </view>
            <view class="product-info">
              <text class="product-name">{{ product.name }}</text>
              <view class="price-row">
                <view class="price-left">
                  <text class="min-price-label">最低价</text>
                  <text class="price-symbol">¥</text>
                  <text class="min-price">{{ product.minPrice }}</text>
                </view>
                <view class="price-right">
                  <text class="original-price">¥{{ product.originalPrice }}</text>
                  <text class="normal-price">现价¥{{ product.price }}</text>
                </view>
              </view>
              <view class="bargain-info">
                <view class="success-rate">
                  <text class="rate-label">基础成功率</text>
                  <text class="rate-value">{{ (product.bargainRule.successRate * 100).toFixed(0) }}%</text>
                </view>
                <view class="helper-bonus">
                  <text class="bonus-label">每邀1位好友</text>
                  <text class="bonus-value">+{{ (product.bargainRule.helperSuccessRateBonus * 100).toFixed(0) }}%</text>
                </view>
              </view>
              <view class="action-row">
                <text class="sales-text">已砍{{ product.sales }}件</text>
                <view class="start-bargain-btn" @tap.stop="startBargain(product)">
                  <text class="btn-text">发起砍价</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view v-else-if="currentTab === 'my'" class="my-container">
        <view class="my-tabs">
          <view 
            class="my-tab-item" 
            :class="{ active: myTab === 'all' }"
            @tap="switchMyTab('all')"
          >
            <text class="my-tab-text">全部</text>
          </view>
          <view 
            class="my-tab-item" 
            :class="{ active: myTab === 'active' }"
            @tap="switchMyTab('active')"
          >
            <text class="my-tab-text">进行中</text>
          </view>
          <view 
            class="my-tab-item" 
            :class="{ active: myTab === 'success' }"
            @tap="switchMyTab('success')"
          >
            <text class="my-tab-text">砍价成功</text>
          </view>
          <view 
            class="my-tab-item" 
            :class="{ active: myTab === 'fail' }"
            @tap="switchMyTab('fail')"
          >
            <text class="my-tab-text">砍价失败</text>
          </view>
        </view>

        <view class="my-list">
          <view 
            class="my-card" 
            v-for="item in filteredMyBargains" 
            :key="item.id"
            @tap="goToMyDetail(item)"
          >
            <view class="card-header">
              <view class="bargain-status" :class="item.status">
                <text class="status-text">{{ getStatusText(item.status) }}</text>
              </view>
              <view class="time-info">
                <text class="create-time">{{ item.createTime }}</text>
                <text class="countdown-text" v-if="item.status === 'active'">距结束：{{ formatEndTime(item.endTime) }}</text>
              </view>
            </view>

            <view class="card-content">
              <image class="product-image" :src="item.productImage" mode="aspectFill" />
              <view class="product-info">
                <text class="product-name">{{ item.productName }}</text>
                <view class="price-info">
                  <view class="current-price-wrap">
                    <text class="price-label">当前价</text>
                    <text class="current-price">¥{{ item.currentPrice }}</text>
                  </view>
                  <view class="min-price-wrap">
                    <text class="price-label">最低价</text>
                    <text class="min-price">¥{{ item.minPrice }}</text>
                  </view>
                </view>
                <view class="bargain-progress">
                  <view class="progress-bar-wrap">
                    <view class="progress-bar" :style="{ width: getProgressPercent(item) + '%' }"></view>
                  </view>
                  <view class="progress-text-wrap">
                    <text class="helper-count">{{ item.helperCount }}位好友已砍</text>
                    <text class="bargain-tip" v-if="item.status === 'active'">邀请更多好友提高成功率</text>
                  </view>
                </view>
                <view class="success-rate-info">
                  <text class="rate-label">当前成功率</text>
                  <text class="rate-value">{{ calculateSuccessRate(item) }}%</text>
                </view>
              </view>
            </view>

            <view class="card-footer">
              <view class="action-btns">
                <view 
                  class="invite-btn" 
                  v-if="item.status === 'active'"
                  @tap.stop="inviteFriends(item)"
                >
                  <text class="btn-text">邀请好友</text>
                </view>
                <view 
                  class="view-btn" 
                  v-if="item.status === 'success'"
                  @tap.stop="viewOrder(item)"
                >
                  <text class="btn-text">查看订单</text>
                </view>
                <view 
                  class="buy-btn" 
                  v-if="item.status === 'success'"
                  @tap.stop="buyNow(item)"
                >
                  <text class="btn-text">立即购买</text>
                </view>
                <view 
                  class="retry-btn" 
                  v-if="item.status === 'fail'"
                  @tap.stop="retryBargain(item)"
                >
                  <text class="btn-text">重新砍价</text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <view class="empty-tip" v-if="filteredMyBargains.length === 0">
          <view class="empty-icon">
            <text class="icon-text">💔</text>
          </view>
          <text class="empty-text">暂无相关砍价记录</text>
          <view class="empty-action" @tap="switchTab('products')">
            <text class="action-text">去砍价</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      currentTab: 'products',
      myTab: 'all',
      products: [],
      myBargains: [],
      timeLeft: { hours: '23', minutes: '59', seconds: '59' },
      timer: null
    }
  },
  computed: {
    filteredMyBargains() {
      if (this.myTab === 'all') {
        return this.myBargains
      }
      return this.myBargains.filter(item => item.status === this.myTab)
    }
  },
  onLoad() {
    this.loadData()
    this.startTimer()
  },
  onUnload() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  onShow() {
    if (this.currentTab === 'my') {
      this.loadMyData()
    }
  },
  methods: {
    loadData() {
      this.products = this.$mockData.bargainProducts
      this.myBargains = this.$mockData.myBargains || []
    },

    loadMyData() {
      this.myBargains = this.$mockData.myBargains || []
    },

    startTimer() {
      this.updateTime()
      this.timer = setInterval(() => {
        this.updateTime()
      }, 1000)
    },

    updateTime() {
      const now = new Date()
      const tomorrow = new Date(now)
      tomorrow.setDate(tomorrow.getDate() + 1)
      tomorrow.setHours(23, 59, 59, 999)
      
      const diff = tomorrow - now
      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      
      const format = (num) => num.toString().padStart(2, '0')
      
      this.timeLeft = {
        hours: format(hours),
        minutes: format(minutes),
        seconds: format(seconds)
      }
    },

    formatEndTime(endTime) {
      const now = new Date()
      const end = new Date(endTime)
      const diff = end - now
      
      if (diff <= 0) {
        return '已结束'
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      
      if (days > 0) {
        return `${days}天${hours}小时`
      }
      if (hours > 0) {
        return `${hours}小时${minutes}分`
      }
      return `${minutes}分钟`
    },

    getStatusText(status) {
      const statusMap = {
        'active': '进行中',
        'success': '砍价成功',
        'fail': '砍价失败'
      }
      return statusMap[status] || status
    },

    getProgressPercent(item) {
      const totalBargain = item.originalPrice - item.minPrice
      const currentBargain = item.originalPrice - item.currentPrice
      if (totalBargain <= 0) return 100
      return Math.min(100, (currentBargain / totalBargain) * 100)
    },

    calculateSuccessRate(item) {
      const baseRate = 0.5
      const helperBonus = 0.08
      const rate = (baseRate + item.helperCount * helperBonus) * 100
      return Math.min(95, rate).toFixed(0)
    },

    switchTab(tab) {
      this.currentTab = tab
      if (tab === 'my') {
        this.loadMyData()
      }
    },

    switchMyTab(tab) {
      this.myTab = tab
    },

    goToProductDetail(product) {
      uni.navigateTo({
        url: `/pages/bargainDetail/bargainDetail?id=${product.id}`
      })
    },

    goToMyDetail(item) {
      uni.navigateTo({
        url: `/pages/bargainDetail/bargainDetail?id=${item.productId}&bargainId=${item.id}`
      })
    },

    startBargain(product) {
      uni.showModal({
        title: '发起砍价',
        content: `确定要对"${product.name}"发起砍价吗？\n基础成功率：${(product.bargainRule.successRate * 100).toFixed(0)}%\n每邀1位好友：+${(product.bargainRule.helperSuccessRateBonus * 100).toFixed(0)}%成功率`,
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '发起中' })
            setTimeout(() => {
              uni.hideLoading()
              uni.showToast({
                title: '砍价发起成功',
                icon: 'success'
              })
              setTimeout(() => {
                uni.navigateTo({
                  url: `/pages/bargainDetail/bargainDetail?id=${product.id}&isNew=true`
                })
              }, 1500)
            }, 1000)
          }
        }
      })
    },

    inviteFriends(item) {
      uni.showActionSheet({
        itemList: ['分享到微信', '分享到朋友圈', '复制链接'],
        success: (res) => {
          const actions = ['微信', '朋友圈', '复制链接']
          uni.showToast({
            title: `已分享到${actions[res.tapIndex]}`,
            icon: 'success'
          })
        }
      })
    },

    viewOrder(item) {
      uni.navigateTo({
        url: '/pages/order/order'
      })
    },

    buyNow(item) {
      uni.showModal({
        title: '确认购买',
        content: `以砍后价¥${item.currentPrice}购买此商品？`,
        success: (res) => {
          if (res.confirm) {
            uni.navigateTo({
              url: `/pages/payment/payment?from=bargain&id=${item.productId}`
            })
          }
        }
      })
    },

    retryBargain(item) {
      uni.showModal({
        title: '重新砍价',
        content: '确定要重新发起砍价吗？',
        success: (res) => {
          if (res.confirm) {
            uni.navigateTo({
              url: `/pages/bargainDetail/bargainDetail?id=${item.productId}`
            })
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.bargain-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.tabs-header {
  display: flex;
  background-color: #ffffff;
  padding: 0 40rpx;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 0;
  position: relative;
}

.tab-text {
  font-size: 30rpx;
  color: #606266;
  font-weight: 500;
}

.tab-item.active .tab-text {
  color: #1989fa;
  font-weight: bold;
}

.tab-indicator {
  position: absolute;
  bottom: 0;
  width: 60rpx;
  height: 6rpx;
  background-color: #1989fa;
  border-radius: 3rpx;
}

.content-scroll {
  height: calc(100vh - 100rpx);
}

.activity-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  margin: 20rpx;
  padding: 24rpx;
  border-radius: 16rpx;
}

.banner-left {
  display: flex;
  flex-direction: column;
}

.banner-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 8rpx;
}

.banner-desc {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.9);
}

.banner-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.countdown-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.2);
  padding: 12rpx 20rpx;
  border-radius: 12rpx;
}

.countdown-label {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 8rpx;
}

.countdown-timer {
  display: flex;
  align-items: center;
}

.timer-num {
  background-color: #ffffff;
  min-width: 48rpx;
  height: 48rpx;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
}

.timer-num text {
  font-size: 28rpx;
  color: #1989fa;
  font-weight: bold;
}

.timer-colon {
  font-size: 28rpx;
  color: #ffffff;
  margin: 0 6rpx;
  font-weight: bold;
}

.rules-section {
  background-color: #ffffff;
  margin: 0 20rpx 20rpx;
  border-radius: 16rpx;
  padding: 20rpx;
}

.rules-header {
  padding-bottom: 16rpx;
  border-bottom: 1rpx solid #f5f7fa;
  margin-bottom: 16rpx;
}

.rules-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #303133;
}

.rules-list {
  display: flex;
  flex-direction: column;
}

.rule-item {
  display: flex;
  align-items: center;
  padding: 12rpx 0;
}

.rule-icon {
  font-size: 32rpx;
  margin-right: 16rpx;
}

.rule-text {
  font-size: 26rpx;
  color: #606266;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 30rpx 10rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #303133;
}

.products-list {
  padding: 0 20rpx;
}

.product-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.product-image-wrap {
  position: relative;
  width: 100%;
  height: 350rpx;
}

.product-image {
  width: 100%;
  height: 100%;
}

.product-badge {
  position: absolute;
  top: 20rpx;
  left: 20rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
}

.badge-text {
  font-size: 22rpx;
  color: #ffffff;
  font-weight: 500;
}

.product-timer {
  position: absolute;
  bottom: 20rpx;
  left: 20rpx;
  background-color: rgba(0, 0, 0, 0.6);
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
}

.timer-text {
  font-size: 22rpx;
  color: #ffffff;
}

.product-info {
  padding: 20rpx;
}

.product-name {
  font-size: 30rpx;
  color: #303133;
  font-weight: 500;
  line-height: 1.4;
  margin-bottom: 16rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.price-left {
  display: flex;
  align-items: baseline;
}

.min-price-label {
  font-size: 22rpx;
  color: #1989fa;
  margin-right: 8rpx;
}

.price-symbol {
  font-size: 24rpx;
  color: #1989fa;
  font-weight: bold;
}

.min-price {
  font-size: 36rpx;
  color: #1989fa;
  font-weight: bold;
}

.price-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.original-price {
  font-size: 24rpx;
  color: #909399;
  text-decoration: line-through;
  margin-bottom: 4rpx;
}

.normal-price {
  font-size: 22rpx;
  color: #606266;
}

.bargain-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16rpx;
  padding: 16rpx;
  background-color: #ecf5ff;
  border-radius: 12rpx;
}

.success-rate,
.helper-bonus {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.rate-label,
.bonus-label {
  font-size: 22rpx;
  color: #606266;
  margin-bottom: 4rpx;
}

.rate-value,
.bonus-value {
  font-size: 28rpx;
  color: #1989fa;
  font-weight: bold;
}

.action-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sales-text {
  font-size: 24rpx;
  color: #909399;
}

.start-bargain-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 12rpx 32rpx;
  border-radius: 30rpx;
}

.start-bargain-btn .btn-text {
  font-size: 26rpx;
  color: #ffffff;
  font-weight: 500;
}

.my-tabs {
  display: flex;
  background-color: #ffffff;
  padding: 0 20rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.my-tab-item {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24rpx 0;
  position: relative;
}

.my-tab-text {
  font-size: 26rpx;
  color: #606266;
}

.my-tab-item.active .my-tab-text {
  color: #1989fa;
  font-weight: bold;
}

.my-tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  width: 60rpx;
  height: 6rpx;
  background-color: #1989fa;
  border-radius: 3rpx;
}

.my-list {
  padding: 20rpx;
}

.my-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.bargain-status {
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.bargain-status.active {
  background-color: #f0f9ff;
}

.bargain-status.active .status-text {
  color: #1989fa;
}

.bargain-status.success {
  background-color: #f0f9eb;
}

.bargain-status.success .status-text {
  color: #67c23a;
}

.bargain-status.fail {
  background-color: #fef0f0;
}

.bargain-status.fail .status-text {
  color: #f56c6c;
}

.time-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.create-time {
  font-size: 22rpx;
  color: #909399;
  margin-bottom: 4rpx;
}

.countdown-text {
  font-size: 22rpx;
  color: #1989fa;
}

.card-content {
  display: flex;
  padding: 20rpx;
}

.product-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  margin-right: 20rpx;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
  line-height: 1.4;
  margin-bottom: 12rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.price-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12rpx;
}

.current-price-wrap,
.min-price-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.current-price-wrap .price-label,
.min-price-wrap .price-label {
  font-size: 20rpx;
  color: #909399;
  margin-bottom: 4rpx;
}

.current-price {
  font-size: 32rpx;
  color: #f56c6c;
  font-weight: bold;
}

.min-price {
  font-size: 28rpx;
  color: #1989fa;
  font-weight: bold;
}

.bargain-progress {
  margin-bottom: 12rpx;
}

.progress-bar-wrap {
  height: 10rpx;
  background-color: #e4e7ed;
  border-radius: 5rpx;
  overflow: hidden;
  margin-bottom: 8rpx;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #1989fa 0%, #007aff 100%);
  border-radius: 5rpx;
}

.progress-text-wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.helper-count {
  font-size: 22rpx;
  color: #1989fa;
}

.bargain-tip {
  font-size: 20rpx;
  color: #909399;
}

.success-rate-info {
  display: flex;
  align-items: center;
  padding: 12rpx;
  background-color: #f0f9ff;
  border-radius: 8rpx;
}

.success-rate-info .rate-label {
  font-size: 22rpx;
  color: #606266;
  margin-right: 12rpx;
}

.success-rate-info .rate-value {
  font-size: 26rpx;
  color: #1989fa;
  font-weight: bold;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  padding: 16rpx 20rpx;
  background-color: #fafafa;
  border-top: 1rpx solid #f5f7fa;
}

.action-btns {
  display: flex;
}

.invite-btn,
.view-btn,
.buy-btn,
.retry-btn {
  padding: 10rpx 24rpx;
  border-radius: 30rpx;
  margin-left: 16rpx;
}

.invite-btn,
.buy-btn,
.retry-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.view-btn {
  background-color: #ffffff;
  border: 1rpx solid #1989fa;
}

.invite-btn .btn-text,
.buy-btn .btn-text,
.retry-btn .btn-text {
  font-size: 24rpx;
  color: #ffffff;
}

.view-btn .btn-text {
  font-size: 24rpx;
  color: #1989fa;
}

.empty-tip {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-icon {
  margin-bottom: 20rpx;
}

.icon-text {
  font-size: 80rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
  margin-bottom: 30rpx;
}

.empty-action {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 16rpx 48rpx;
  border-radius: 40rpx;
}

.action-text {
  font-size: 28rpx;
  color: #ffffff;
}
</style>
