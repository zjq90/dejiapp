<template>
  <view class="bargain-detail-page">
    <scroll-view class="content-scroll" scroll-y>
      <view class="product-image-section">
        <swiper class="image-swiper" indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#ffffff" autoplay circular>
          <swiper-item v-for="(img, index) in productImages" :key="index">
            <image class="product-image" :src="img" mode="aspectFill" />
          </swiper-item>
        </swiper>
        
        <view class="countdown-badge">
          <view class="countdown-wrap">
            <text class="countdown-label">距砍价结束</text>
            <view class="countdown-timer">
              <view class="timer-box">{{ timeLeft.hours }}</view>
              <text class="timer-colon">:</text>
              <view class="timer-box">{{ timeLeft.minutes }}</view>
              <text class="timer-colon">:</text>
              <view class="timer-box">{{ timeLeft.seconds }}</view>
            </view>
          </view>
        </view>
      </view>

      <view class="product-info-section">
        <view class="price-row">
          <view class="price-left">
            <text class="min-price-label">最低价</text>
            <text class="price-symbol">¥</text>
            <text class="min-price">{{ selectedSpec.minPrice || product.minPrice }}</text>
          </view>
          <view class="price-right">
            <text class="original-price">¥{{ product.originalPrice }}</text>
            <text class="normal-price">现价¥{{ product.price }}</text>
          </view>
        </view>

        <text class="product-name">{{ product.name }}</text>

        <view class="bargain-info-row">
          <view class="bargain-tag">
            <text class="tag-text">好友砍价</text>
          </view>
          <text class="bargain-desc">邀请好友帮砍，砍到最低价</text>
        </view>

        <view class="product-stats">
          <text class="stat-item">已售{{ product.sales }}件</text>
          <text class="stat-item">库存{{ product.stock }}件</text>
        </view>
      </view>

      <view class="spec-section" v-if="product.specs && product.specs.length > 0">
        <view class="spec-header" @tap="showSpecPopup = true">
          <text class="spec-label">已选</text>
          <text class="spec-value">{{ selectedSpec.name }}</text>
          <text class="spec-arrow">›</text>
        </view>
      </view>

      <view class="bargain-progress-section" v-if="myBargain">
        <view class="section-header">
          <text class="section-title">我的砍价进度</text>
        </view>
        
        <view class="progress-info">
          <view class="current-price-wrap">
            <text class="price-label">当前价</text>
            <text class="current-price">¥{{ myBargain.currentPrice }}</text>
          </view>
          <view class="min-price-wrap">
            <text class="price-label">最低价</text>
            <text class="min-price">¥{{ myBargain.minPrice }}</text>
          </view>
          <view class="saved-wrap">
            <text class="price-label">已省</text>
            <text class="saved-price">¥{{ (product.originalPrice - myBargain.currentPrice).toFixed(2) }}</text>
          </view>
        </view>

        <view class="progress-bar-section">
          <view class="progress-bar-wrap">
            <view class="progress-bar" :style="{ width: getProgressPercent() + '%' }"></view>
          </view>
          <view class="progress-text">
            <text class="bar-progress">{{ (myBargain.currentPrice - myBargain.minPrice) <= 0 ? '已砍到最低价!' : '还差¥' + (myBargain.currentPrice - myBargain.minPrice).toFixed(2) + '到最低价' }}</text>
          </view>
        </view>

        <view class="success-rate-section">
          <view class="rate-info">
            <text class="rate-label">当前成功率</text>
            <text class="rate-value">{{ calculateSuccessRate() }}%</text>
          </view>
          <view class="rate-tip">
            <text class="tip-text">基础成功率{{ (product.bargainRule.successRate * 100).toFixed(0) }}%，每邀1位好友+{{ (product.bargainRule.helperSuccessRateBonus * 100).toFixed(0) }}%</text>
          </view>
        </view>
      </view>

      <view class="bargain-rules-section">
        <view class="section-header">
          <text class="section-title">砍价规则</text>
        </view>
        <view class="rules-list">
          <view class="rule-item">
            <view class="rule-icon">
              <text class="icon-text">🎯</text>
            </view>
            <view class="rule-content">
              <text class="rule-title">选择商品</text>
              <text class="rule-text">选择心仪的砍价商品，点击"发起砍价"</text>
            </view>
          </view>
          <view class="rule-item">
            <view class="rule-icon">
              <text class="icon-text">👥</text>
            </view>
            <view class="rule-content">
              <text class="rule-title">邀请好友</text>
              <text class="rule-text">分享砍价链接给好友，邀请好友助力砍价</text>
            </view>
          </view>
          <view class="rule-item">
            <view class="rule-icon">
              <text class="icon-text">📊</text>
            </view>
            <view class="rule-content">
              <text class="rule-title">成功率机制</text>
              <text class="rule-text">砍价可能成功可能失败，好友越多成功率越高</text>
            </view>
          </view>
          <view class="rule-item">
            <view class="rule-icon">
              <text class="icon-text">💰</text>
            </view>
            <view class="rule-content">
              <text class="rule-title">成功购买</text>
              <text class="rule-text">砍价成功后，以砍后价格下单购买</text>
            </view>
          </view>
        </view>
      </view>

      <view class="bargain-records-section" v-if="myBargain && myBargain.bargainRecords && myBargain.bargainRecords.length > 0">
        <view class="section-header">
          <text class="section-title">砍价记录</text>
          <text class="record-count">共{{ myBargain.bargainRecords.length }}次</text>
        </view>
        <view class="records-list">
          <view 
            class="record-item" 
            v-for="(record, index) in myBargain.bargainRecords" 
            :key="record.id"
          >
            <image class="helper-avatar" :src="record.helperAvatar" mode="aspectFill" />
            <view class="record-content">
              <text class="helper-name">{{ record.helperName }}</text>
              <view class="record-info">
                <text class="record-time">{{ record.time }}</text>
                <text class="bargain-value" v-if="record.bargainValue > 0">-¥{{ record.bargainValue }}</text>
                <text class="bargain-fail" v-else>砍价失败</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view class="description-section">
        <view class="section-header">
          <text class="section-title">商品介绍</text>
        </view>
        <view class="description-content">
          <text class="description-text">{{ product.description }}</text>
        </view>
      </view>

      <view class="bottom-space"></view>
    </scroll-view>

    <view class="bottom-bar">
      <view class="action-left">
        <view class="action-item" @tap="goToHome">
          <text class="action-icon">🏠</text>
          <text class="action-text">首页</text>
        </view>
        <view class="action-item" @tap="goToMyBargain">
          <text class="action-icon">💰</text>
          <text class="action-text">我的砍价</text>
        </view>
      </view>
      
      <view class="action-right">
        <view 
          class="invite-btn" 
          v-if="myBargain && myBargain.status === 'active'"
          @tap="inviteFriends"
        >
          <text class="btn-text">邀请好友</text>
        </view>
        <view 
          class="buy-btn" 
          v-if="myBargain && myBargain.status === 'success'"
          @tap="buyNow"
        >
          <text class="btn-text">立即购买</text>
          <text class="btn-price">¥{{ myBargain.currentPrice }}</text>
        </view>
        <view 
          class="start-btn" 
          v-if="!myBargain"
          @tap="startBargain"
        >
          <text class="btn-text">发起砍价</text>
          <text class="btn-price">最低¥{{ selectedSpec.minPrice || product.minPrice }}</text>
        </view>
        <view 
          class="check-btn" 
          v-else-if="myBargain && myBargain.status === 'active'"
          @tap="checkResult"
        >
          <text class="btn-text">查看结果</text>
        </view>
      </view>
    </view>

    <view class="spec-popup-mask" v-if="showSpecPopup" @tap="showSpecPopup = false">
      <view class="spec-popup" @tap.stop>
        <view class="popup-header">
          <view class="popup-product-info">
            <image class="popup-product-image" :src="product.image" mode="aspectFill" />
            <view class="popup-product-text">
              <view class="popup-price">
                <text class="price-symbol">¥</text>
                <text class="price-value">{{ selectedSpec.minPrice || product.minPrice }}</text>
                <text class="price-unit">最低价</text>
              </view>
              <text class="popup-stock">库存{{ selectedSpec.stock }}件</text>
              <text class="popup-selected">已选：{{ selectedSpec.name }}</text>
            </view>
          </view>
          <view class="popup-close" @tap="showSpecPopup = false">
            <text class="close-icon">✕</text>
          </view>
        </view>
        
        <view class="popup-content">
          <view class="spec-group">
            <text class="spec-group-label">规格</text>
            <view class="spec-options">
              <view 
                class="spec-option" 
                :class="{ active: selectedSpec.id === spec.id }"
                v-for="spec in product.specs" 
                :key="spec.id"
                @tap="selectSpec(spec)"
              >
                <text class="spec-option-text">{{ spec.name }}</text>
                <text class="spec-option-price">¥{{ spec.minPrice }}</text>
              </view>
            </view>
          </view>
        </view>
        
        <view class="popup-footer">
          <view class="popup-confirm-btn" @tap="confirmSpec">
            <text class="btn-text">确定</text>
          </view>
        </view>
      </view>
    </view>

    <view class="result-popup-mask" v-if="showResultPopup" @tap="showResultPopup = false">
      <view class="result-popup" @tap.stop>
        <view class="result-content">
          <view class="result-icon" :class="resultStatus">
            <text class="icon-text">{{ resultStatus === 'success' ? '🎉' : '😔' }}</text>
          </view>
          <text class="result-title">{{ resultStatus === 'success' ? '恭喜！砍价成功！' : '很遗憾，砍价失败' }}</text>
          <text class="result-desc" v-if="resultStatus === 'success'">
            您已成功将价格砍到¥{{ myBargain.currentPrice }}，快去购买吧！
          </text>
          <text class="result-desc" v-else>
            本次砍价未能成功，邀请更多好友可以提高成功率哦！
          </text>
          <view class="success-rate-info" v-if="resultStatus === 'fail'">
            <text class="rate-text">当前成功率：{{ calculateSuccessRate() }}%</text>
            <text class="rate-tip">再邀请{{ getNeedHelpers() }}位好友，成功率可达{{ getTargetRate() }}%</text>
          </view>
        </view>
        <view class="result-footer">
          <view class="action-btns">
            <view 
              class="action-btn secondary" 
              v-if="resultStatus === 'fail'"
              @tap="showResultPopup = false"
            >
              <text class="btn-text">稍后再试</text>
            </view>
            <view 
              class="action-btn primary" 
              v-if="resultStatus === 'fail'"
              @tap="inviteFriendsForResult"
            >
              <text class="btn-text">邀请好友</text>
            </view>
            <view 
              class="action-btn primary" 
              v-if="resultStatus === 'success'"
              @tap="buyNow"
            >
              <text class="btn-text">立即购买</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      productId: 1,
      bargainId: null,
      isNew: false,
      product: {},
      productImages: [],
      selectedSpec: {},
      myBargain: null,
      timeLeft: { hours: '23', minutes: '59', seconds: '59' },
      timer: null,
      showSpecPopup: false,
      showResultPopup: false,
      resultStatus: ''
    }
  },
  onLoad(options) {
    this.productId = options.id ? parseInt(options.id) : 1
    this.bargainId = options.bargainId ? parseInt(options.bargainId) : null
    this.isNew = options.isNew === 'true'
    this.loadData()
    this.startTimer()
  },
  onUnload() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  methods: {
    loadData() {
      const products = this.$mockData.bargainProducts
      this.product = products.find(p => p.id === this.productId) || products[0]
      this.productImages = [this.product.image, this.product.image, this.product.image]
      this.selectedSpec = this.product.specs && this.product.specs.length > 0 
        ? this.product.specs[0] 
        : { id: 0, name: '默认', minPrice: this.product.minPrice, stock: this.product.stock }
      
      if (this.bargainId) {
        const myBargains = this.$mockData.myBargains || []
        this.myBargain = myBargains.find(b => b.id === this.bargainId)
      } else if (this.isNew) {
        this.initNewBargain()
      }
    },

    initNewBargain() {
      const newId = Date.now()
      this.myBargain = {
        id: newId,
        productId: this.productId,
        productName: this.product.name,
        productImage: this.product.image,
        originalPrice: this.product.originalPrice,
        currentPrice: this.product.price,
        minPrice: this.product.minPrice,
        endTime: this.product.endTime,
        status: 'active',
        createTime: this.formatDate(new Date()),
        bargainRecords: [
          {
            id: 1,
            helperName: '我',
            helperAvatar: '/static/images/avatar.jpg',
            bargainValue: 10,
            time: this.formatDate(new Date())
          }
        ],
        helperCount: 1
      }
      this.myBargain.currentPrice = this.product.price - 10
    },

    formatDate(date) {
      const year = date.getFullYear()
      const month = (date.getMonth() + 1).toString().padStart(2, '0')
      const day = date.getDate().toString().padStart(2, '0')
      const hour = date.getHours().toString().padStart(2, '0')
      const minute = date.getMinutes().toString().padStart(2, '0')
      return `${year}-${month}-${day} ${hour}:${minute}:00`
    },

    startTimer() {
      this.updateTime()
      this.timer = setInterval(() => {
        this.updateTime()
      }, 1000)
    },

    updateTime() {
      const now = new Date()
      const endTime = this.myBargain ? this.myBargain.endTime : this.product.endTime
      const end = new Date(endTime)
      const diff = end - now
      
      if (diff <= 0) {
        this.timeLeft = { hours: '00', minutes: '00', seconds: '00' }
        return
      }
      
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

    getProgressPercent() {
      if (!this.myBargain) return 0
      const totalBargain = this.myBargain.originalPrice - this.myBargain.minPrice
      const currentBargain = this.myBargain.originalPrice - this.myBargain.currentPrice
      if (totalBargain <= 0) return 100
      return Math.min(100, (currentBargain / totalBargain) * 100)
    },

    calculateSuccessRate() {
      if (!this.myBargain) {
        const baseRate = this.product.bargainRule.successRate
        return (baseRate * 100).toFixed(0)
      }
      const baseRate = this.product.bargainRule.successRate
      const helperBonus = this.product.bargainRule.helperSuccessRateBonus
      const rate = (baseRate + this.myBargain.helperCount * helperBonus) * 100
      return Math.min(95, rate).toFixed(0)
    },

    getNeedHelpers() {
      const targetRate = 0.9
      const currentRate = parseFloat(this.calculateSuccessRate()) / 100
      const helperBonus = this.product.bargainRule.helperSuccessRateBonus
      const need = Math.ceil((targetRate - currentRate) / helperBonus)
      return Math.max(1, need)
    },

    getTargetRate() {
      return '90%'
    },

    selectSpec(spec) {
      this.selectedSpec = spec
    },

    confirmSpec() {
      this.showSpecPopup = false
    },

    goToHome() {
      uni.switchTab({
        url: '/pages/index/index'
      })
    },

    goToMyBargain() {
      uni.navigateTo({
        url: '/pages/myBargain/myBargain'
      })
    },

    startBargain() {
      if (this.product.specs && this.product.specs.length > 1) {
        this.showSpecPopup = true
        return
      }
      
      uni.showModal({
        title: '确认发起砍价',
        content: `对"${this.product.name}"发起砍价？\n\n基础成功率：${(this.product.bargainRule.successRate * 100).toFixed(0)}%\n每邀1位好友：+${(this.product.bargainRule.helperSuccessRateBonus * 100).toFixed(0)}%成功率`,
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '发起中' })
            setTimeout(() => {
              uni.hideLoading()
              this.initNewBargain()
              uni.showToast({
                title: '砍价发起成功',
                icon: 'success'
              })
            }, 1000)
          }
        }
      })
    },

    inviteFriends() {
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

    inviteFriendsForResult() {
      this.showResultPopup = false
      this.inviteFriends()
    },

    checkResult() {
      if (!this.myBargain) return
      
      const successRate = parseFloat(this.calculateSuccessRate()) / 100
      const random = Math.random()
      
      if (random < successRate) {
        this.myBargain.status = 'success'
        this.myBargain.currentPrice = this.myBargain.minPrice
        this.resultStatus = 'success'
      } else {
        this.myBargain.status = 'fail'
        this.resultStatus = 'fail'
      }
      
      this.showResultPopup = true
    },

    buyNow() {
      uni.showModal({
        title: '确认购买',
        content: `以砍后价¥${this.myBargain ? this.myBargain.currentPrice : this.selectedSpec.minPrice}购买此商品？`,
        success: (res) => {
          if (res.confirm) {
            uni.navigateTo({
              url: `/pages/payment/payment?from=bargain&id=${this.productId}`
            })
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.bargain-detail-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

.content-scroll {
  height: 100%;
}

.product-image-section {
  position: relative;
}

.image-swiper {
  width: 100%;
  height: 600rpx;
}

.product-image {
  width: 100%;
  height: 100%;
}

.countdown-badge {
  position: absolute;
  bottom: 20rpx;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%);
  padding: 16rpx 32rpx;
  border-radius: 40rpx;
}

.countdown-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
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

.timer-box {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  min-width: 56rpx;
  height: 56rpx;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12rpx;
}

.timer-box text {
  font-size: 32rpx;
  color: #ffffff;
  font-weight: bold;
}

.timer-colon {
  font-size: 32rpx;
  color: #ffffff;
  margin: 0 8rpx;
  font-weight: bold;
}

.product-info-section {
  background-color: #ffffff;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20rpx;
}

.price-left {
  display: flex;
  align-items: baseline;
}

.min-price-label {
  font-size: 24rpx;
  color: #1989fa;
  margin-right: 8rpx;
}

.price-symbol {
  font-size: 28rpx;
  color: #1989fa;
  font-weight: bold;
}

.min-price {
  font-size: 48rpx;
  color: #1989fa;
  font-weight: bold;
}

.price-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.original-price {
  font-size: 26rpx;
  color: #909399;
  text-decoration: line-through;
  margin-bottom: 4rpx;
}

.normal-price {
  font-size: 22rpx;
  color: #909399;
}

.product-name {
  font-size: 32rpx;
  color: #303133;
  font-weight: 500;
  line-height: 1.5;
  margin-bottom: 16rpx;
}

.bargain-info-row {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.bargain-tag {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  margin-right: 16rpx;
}

.tag-text {
  font-size: 22rpx;
  color: #ffffff;
}

.bargain-desc {
  font-size: 24rpx;
  color: #909399;
}

.product-stats {
  display: flex;
  padding-top: 16rpx;
  border-top: 1rpx solid #f5f7fa;
}

.stat-item {
  font-size: 24rpx;
  color: #909399;
  margin-right: 30rpx;
}

.spec-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.spec-header {
  display: flex;
  align-items: center;
  padding: 30rpx;
}

.spec-label {
  font-size: 28rpx;
  color: #909399;
  margin-right: 20rpx;
}

.spec-value {
  flex: 1;
  font-size: 28rpx;
  color: #303133;
}

.spec-arrow {
  font-size: 32rpx;
  color: #909399;
}

.bargain-progress-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
  padding-bottom: 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 30rpx;
}

.section-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
}

.record-count {
  font-size: 24rpx;
  color: #909399;
}

.progress-info {
  display: flex;
  justify-content: space-around;
  padding: 20rpx 30rpx;
  margin-bottom: 20rpx;
}

.current-price-wrap,
.min-price-wrap,
.saved-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.current-price-wrap .price-label,
.min-price-wrap .price-label,
.saved-wrap .price-label {
  font-size: 22rpx;
  color: #909399;
  margin-bottom: 8rpx;
}

.current-price {
  font-size: 36rpx;
  color: #f56c6c;
  font-weight: bold;
}

.saved-price {
  font-size: 36rpx;
  color: #67c23a;
  font-weight: bold;
}

.progress-bar-section {
  padding: 0 30rpx;
  margin-bottom: 20rpx;
}

.progress-bar-wrap {
  height: 16rpx;
  background-color: #e4e7ed;
  border-radius: 8rpx;
  overflow: hidden;
  margin-bottom: 12rpx;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #1989fa 0%, #007aff 100%);
  border-radius: 8rpx;
}

.progress-text {
  display: flex;
  justify-content: center;
}

.bar-progress {
  font-size: 24rpx;
  color: #1989fa;
}

.success-rate-section {
  margin: 0 30rpx;
  padding: 20rpx;
  background-color: #f0f9ff;
  border-radius: 12rpx;
}

.rate-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
}

.rate-info .rate-label {
  font-size: 26rpx;
  color: #606266;
}

.rate-info .rate-value {
  font-size: 32rpx;
  color: #1989fa;
  font-weight: bold;
}

.rate-tip {
  display: flex;
  justify-content: center;
}

.rate-tip .tip-text {
  font-size: 22rpx;
  color: #909399;
}

.bargain-rules-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
  padding-bottom: 20rpx;
}

.rules-list {
  padding: 0 30rpx;
}

.rule-item {
  display: flex;
  align-items: flex-start;
  padding: 16rpx 0;
  border-bottom: 1rpx solid #f5f7fa;
}

.rule-item:last-child {
  border-bottom: none;
}

.rule-icon {
  margin-right: 16rpx;
}

.rule-icon .icon-text {
  font-size: 36rpx;
}

.rule-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.rule-title {
  font-size: 26rpx;
  color: #303133;
  font-weight: 500;
  margin-bottom: 4rpx;
}

.rule-text {
  font-size: 24rpx;
  color: #606266;
  line-height: 1.5;
}

.bargain-records-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
  padding-bottom: 20rpx;
}

.records-list {
  padding: 0 30rpx;
}

.record-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f5f7fa;
}

.record-item:last-child {
  border-bottom: none;
}

.helper-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.record-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.helper-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
  margin-bottom: 8rpx;
}

.record-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.record-time {
  font-size: 22rpx;
  color: #909399;
}

.bargain-value {
  font-size: 26rpx;
  color: #67c23a;
  font-weight: bold;
}

.bargain-fail {
  font-size: 24rpx;
  color: #f56c6c;
}

.description-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
  padding-bottom: 30rpx;
}

.description-content {
  padding: 0 30rpx;
}

.description-text {
  font-size: 28rpx;
  color: #606266;
  line-height: 1.8;
}

.bottom-space {
  height: 40rpx;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  padding: 16rpx 20rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.action-left {
  display: flex;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 24rpx;
}

.action-icon {
  font-size: 40rpx;
  margin-bottom: 4rpx;
}

.action-text {
  font-size: 22rpx;
  color: #606266;
}

.action-right {
  flex: 1;
  display: flex;
  margin-left: 20rpx;
}

.invite-btn,
.buy-btn,
.start-btn,
.check-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx 0;
  border-radius: 40rpx;
}

.invite-btn {
  background: linear-gradient(135deg, #e6a23c 0%, #f56c6c 100%);
  margin-right: 16rpx;
}

.buy-btn {
  background: linear-gradient(135deg, #67c23a 0%, #95d475 100%);
  margin-right: 16rpx;
  flex-direction: column;
}

.start-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  flex-direction: column;
}

.check-btn {
  background: linear-gradient(135deg, #909399 0%, #c0c4cc 100%);
}

.invite-btn .btn-text,
.buy-btn .btn-text,
.start-btn .btn-text,
.check-btn .btn-text {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 500;
}

.buy-btn .btn-price,
.start-btn .btn-price {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.9);
  margin-top: 2rpx;
}

.spec-popup-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
  display: flex;
  align-items: flex-end;
}

.spec-popup {
  width: 100%;
  background-color: #ffffff;
  border-radius: 24rpx 24rpx 0 0;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
}

.popup-header {
  display: flex;
  padding: 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
  position: relative;
}

.popup-product-info {
  display: flex;
  flex: 1;
}

.popup-product-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  margin-right: 24rpx;
}

.popup-product-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.popup-price {
  display: flex;
  align-items: baseline;
  margin-bottom: 12rpx;
}

.popup-price .price-symbol {
  font-size: 26rpx;
  color: #1989fa;
}

.popup-price .price-value {
  font-size: 40rpx;
  color: #1989fa;
  font-weight: bold;
}

.popup-price .price-unit {
  font-size: 22rpx;
  color: #909399;
  margin-left: 8rpx;
}

.popup-stock {
  font-size: 24rpx;
  color: #909399;
  margin-bottom: 8rpx;
}

.popup-selected {
  font-size: 24rpx;
  color: #606266;
}

.popup-close {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-icon {
  font-size: 32rpx;
  color: #909399;
}

.popup-content {
  flex: 1;
  padding: 30rpx;
  overflow-y: auto;
}

.spec-group {
  margin-bottom: 40rpx;
}

.spec-group-label {
  font-size: 28rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.spec-options {
  display: flex;
  flex-wrap: wrap;
}

.spec-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 32rpx;
  border: 2rpx solid #dcdfe6;
  border-radius: 12rpx;
  margin-right: 20rpx;
  margin-bottom: 20rpx;
}

.spec-option.active {
  border-color: #1989fa;
  background-color: #ecf5ff;
}

.spec-option-text {
  font-size: 26rpx;
  color: #606266;
  margin-bottom: 4rpx;
}

.spec-option.active .spec-option-text {
  color: #1989fa;
}

.spec-option-price {
  font-size: 22rpx;
  color: #1989fa;
}

.popup-footer {
  display: flex;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  border-top: 1rpx solid #f5f7fa;
}

.popup-confirm-btn {
  flex: 1;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 24rpx 0;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.popup-confirm-btn .btn-text {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 500;
}

.result-popup-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
}

.result-popup {
  width: 80%;
  background-color: #ffffff;
  border-radius: 24rpx;
  overflow: hidden;
}

.result-content {
  padding: 50rpx 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.result-icon {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30rpx;
}

.result-icon.success {
  background: linear-gradient(135deg, #67c23a 0%, #95d475 100%);
}

.result-icon.fail {
  background: linear-gradient(135deg, #f56c6c 0%, #f7a7a7 100%);
}

.result-icon .icon-text {
  font-size: 60rpx;
}

.result-title {
  font-size: 36rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.result-desc {
  font-size: 26rpx;
  color: #606266;
  text-align: center;
  line-height: 1.6;
  margin-bottom: 24rpx;
}

.success-rate-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx;
  background-color: #f5f7fa;
  border-radius: 12rpx;
  width: 100%;
}

.rate-text {
  font-size: 28rpx;
  color: #1989fa;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.rate-tip {
  font-size: 24rpx;
  color: #909399;
}

.result-footer {
  padding: 30rpx 40rpx;
  padding-bottom: calc(30rpx + env(safe-area-inset-bottom));
  border-top: 1rpx solid #f5f7fa;
}

.action-btns {
  display: flex;
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24rpx 0;
  border-radius: 40rpx;
}

.action-btn.secondary {
  background-color: #f5f7fa;
  margin-right: 20rpx;
}

.action-btn.secondary .btn-text {
  font-size: 28rpx;
  color: #606266;
}

.action-btn.primary {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.action-btn.primary .btn-text {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 500;
}
</style>
