<template>
  <view class="group-buy-detail-page">
    <scroll-view class="content-scroll" scroll-y>
      <view class="product-image-section">
        <swiper class="image-swiper" indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#ffffff" autoplay circular>
          <swiper-item v-for="(img, index) in productImages" :key="index">
            <image class="product-image" :src="img" mode="aspectFill" />
          </swiper-item>
        </swiper>
        
        <view class="countdown-badge" v-if="activity || isNew">
          <view class="countdown-wrap">
            <text class="countdown-label">距拼团结束</text>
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
            <text class="group-price-label">拼团价</text>
            <text class="price-symbol">¥</text>
            <text class="group-price">{{ selectedSpec.groupPrice || product.groupPrice }}</text>
          </view>
          <view class="price-right">
            <text class="original-price">¥{{ product.originalPrice }}</text>
            <text class="normal-price">单买价¥{{ product.price }}</text>
          </view>
        </view>

        <text class="product-name">{{ product.name }}</text>

        <view class="group-info-row">
          <view class="group-number-tag">
            <text class="tag-text">{{ product.groupNumber }}人团</text>
          </view>
          <text class="group-desc">满{{ product.groupNumber }}人即可成团</text>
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

      <view class="activities-section" v-if="availableActivities.length > 0">
        <view class="section-header">
          <text class="section-title">可加入的拼团</text>
          <view class="section-more" @tap="goToMoreActivities">
            <text class="more-text">更多拼团</text>
            <text class="more-arrow">›</text>
          </view>
        </view>

        <view class="activities-list">
          <view 
            class="activity-item" 
            v-for="activity in availableActivities" 
            :key="activity.id"
            @tap="goToActivity(activity)"
          >
            <view class="activity-members">
              <view class="member-avatars">
                <image 
                  v-for="(member, index) in activity.members.slice(0, 3)" 
                  :key="member.id"
                  class="member-avatar" 
                  :src="member.avatar" 
                  mode="aspectFill"
                  :style="{ zIndex: 3 - index, marginLeft: index > 0 ? '-20rpx' : '0' }"
                />
              </view>
              <view class="member-info">
                <text class="initiator-name">{{ activity.initiator.name }}发起</text>
                <text class="progress-text">已有{{ activity.currentNumber }}人参团，还差{{ activity.groupNumber - activity.currentNumber }}人</text>
              </view>
            </view>
            <view class="progress-bar-wrap">
              <view class="progress-bar" :style="{ width: (activity.currentNumber / activity.groupNumber * 100) + '%' }"></view>
            </view>
            <view class="activity-action">
              <text class="countdown-text">剩余{{ formatEndTime(activity.endTime) }}</text>
              <view class="join-btn" @tap.stop="joinActivity(activity)">
                <text class="btn-text">立即参团</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view class="rules-section">
        <view class="section-header">
          <text class="section-title">拼团规则</text>
        </view>
        <view class="rules-list">
          <view class="rule-item">
            <text class="rule-num">1</text>
            <text class="rule-text">选择商品规格，点击"发起拼团"或"去拼团"下单支付</text>
          </view>
          <view class="rule-item">
            <text class="rule-num">2</text>
            <text class="rule-text">在规定时间内达到拼团人数，拼团成功</text>
          </view>
          <view class="rule-item">
            <text class="rule-num">3</text>
            <text class="rule-text">拼团成功后，商家将在48小时内发货</text>
          </view>
          <view class="rule-item">
            <text class="rule-num">4</text>
            <text class="rule-text">若超时未达到拼团人数，系统将自动退款</text>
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
        <view class="action-item" @tap="goToMyGroupBuy">
          <text class="action-icon">👥</text>
          <text class="action-text">我的拼团</text>
        </view>
      </view>
      
      <view class="action-right">
        <view class="join-btn" v-if="availableActivities.length > 0" @tap="joinRandomActivity">
          <text class="btn-text">去拼团</text>
        </view>
        <view class="start-btn" @tap="startGroupBuy">
          <text class="btn-text">发起拼团</text>
          <text class="btn-price">¥{{ selectedSpec.groupPrice || product.groupPrice }}</text>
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
                <text class="price-value">{{ selectedSpec.groupPrice || product.groupPrice }}</text>
                <text class="price-unit">拼团价</text>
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
                <text class="spec-option-price">¥{{ spec.groupPrice }}</text>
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
  </view>
</template>

<script>
export default {
  data() {
    return {
      productId: 1,
      activityId: null,
      isNew: false,
      product: {},
      productImages: [],
      selectedSpec: {},
      activity: null,
      availableActivities: [],
      timeLeft: { hours: '23', minutes: '59', seconds: '59' },
      timer: null,
      showSpecPopup: false
    }
  },
  onLoad(options) {
    this.productId = options.id ? parseInt(options.id) : 1
    this.activityId = options.activityId ? parseInt(options.activityId) : null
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
      const products = this.$mockData.groupBuyProducts
      this.product = products.find(p => p.id === this.productId) || products[0]
      this.productImages = [this.product.image, this.product.image, this.product.image]
      this.selectedSpec = this.product.specs && this.product.specs.length > 0 
        ? this.product.specs[0] 
        : { id: 0, name: '默认', groupPrice: this.product.groupPrice, stock: this.product.stock }
      
      if (this.activityId) {
        const activities = this.$mockData.groupBuyActivities
        this.activity = activities.find(a => a.id === this.activityId)
      }
      
      const allActivities = this.$mockData.groupBuyActivities
      this.availableActivities = allActivities.filter(a => a.productId === this.productId && a.status === 'active')
    },

    startTimer() {
      this.updateTime()
      this.timer = setInterval(() => {
        this.updateTime()
      }, 1000)
    },

    updateTime() {
      const now = new Date()
      const endTime = this.activity ? this.activity.endTime : this.product.endTime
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

    goToMyGroupBuy() {
      uni.navigateTo({
        url: '/pages/myGroupBuy/myGroupBuy'
      })
    },

    goToMoreActivities() {
      uni.navigateTo({
        url: '/pages/groupBuy/groupBuy?tab=activities'
      })
    },

    goToActivity(activity) {
      uni.navigateTo({
        url: `/pages/groupBuyDetail/groupBuyDetail?id=${this.productId}&activityId=${activity.id}`
      })
    },

    joinActivity(activity) {
      uni.showModal({
        title: '确认参团',
        content: `加入${activity.initiator.name}的拼团，拼团价¥${activity.groupPrice}`,
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '参团中' })
            setTimeout(() => {
              uni.hideLoading()
              uni.showToast({
                title: '参团成功',
                icon: 'success'
              })
            }, 1000)
          }
        }
      })
    },

    joinRandomActivity() {
      if (this.availableActivities.length > 0) {
        this.joinActivity(this.availableActivities[0])
      } else {
        this.startGroupBuy()
      }
    },

    startGroupBuy() {
      if (this.product.specs && this.product.specs.length > 1) {
        this.showSpecPopup = true
        return
      }
      
      uni.showModal({
        title: '确认发起拼团',
        content: `发起${this.product.groupNumber}人拼团，拼团价¥${this.selectedSpec.groupPrice || this.product.groupPrice}`,
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '创建拼团中' })
            setTimeout(() => {
              uni.hideLoading()
              uni.showToast({
                title: '拼团创建成功',
                icon: 'success'
              })
            }, 1000)
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.group-buy-detail-page {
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
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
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

.group-price-label {
  font-size: 24rpx;
  color: #f56c6c;
  margin-right: 8rpx;
}

.price-symbol {
  font-size: 28rpx;
  color: #f56c6c;
  font-weight: bold;
}

.group-price {
  font-size: 48rpx;
  color: #f56c6c;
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

.group-info-row {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.group-number-tag {
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
  margin-right: 16rpx;
}

.tag-text {
  font-size: 22rpx;
  color: #ffffff;
}

.group-desc {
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

.activities-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
  padding-bottom: 20rpx;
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

.section-more {
  display: flex;
  align-items: center;
}

.more-text {
  font-size: 26rpx;
  color: #909399;
  margin-right: 6rpx;
}

.more-arrow {
  font-size: 30rpx;
  color: #909399;
}

.activities-list {
  padding: 0 20rpx;
}

.activity-item {
  background-color: #fafafa;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
}

.activity-members {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.member-avatars {
  display: flex;
  align-items: center;
  margin-right: 16rpx;
}

.member-avatar {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  border: 2rpx solid #ffffff;
}

.member-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.initiator-name {
  font-size: 26rpx;
  color: #303133;
  font-weight: 500;
  margin-bottom: 4rpx;
}

.progress-text {
  font-size: 22rpx;
  color: #909399;
}

.progress-bar-wrap {
  height: 10rpx;
  background-color: #e4e7ed;
  border-radius: 5rpx;
  overflow: hidden;
  margin-bottom: 16rpx;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #f56c6c 0%, #e6a23c 100%);
  border-radius: 5rpx;
}

.activity-action {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.countdown-text {
  font-size: 22rpx;
  color: #f56c6c;
}

.join-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 10rpx 28rpx;
  border-radius: 30rpx;
}

.join-btn .btn-text {
  font-size: 24rpx;
  color: #ffffff;
}

.rules-section {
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
  margin-bottom: 16rpx;
}

.rule-num {
  width: 40rpx;
  height: 40rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22rpx;
  color: #ffffff;
  margin-right: 16rpx;
  flex-shrink: 0;
}

.rule-text {
  flex: 1;
  font-size: 26rpx;
  color: #606266;
  line-height: 1.6;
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

.join-btn,
.start-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx 0;
  border-radius: 40rpx;
}

.join-btn {
  background: linear-gradient(135deg, #e6a23c 0%, #f56c6c 100%);
  margin-right: 16rpx;
}

.start-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  flex-direction: column;
}

.join-btn .btn-text,
.start-btn .btn-text {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 500;
}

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
  color: #f56c6c;
}

.popup-price .price-value {
  font-size: 40rpx;
  color: #f56c6c;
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
  color: #f56c6c;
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
</style>
