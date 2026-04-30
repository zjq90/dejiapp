<template>
  <view class="my-bargain-page">
    <view class="tabs-header">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'all' }"
        @tap="switchTab('all')"
      >
        <text class="tab-text">全部</text>
        <view class="tab-indicator" v-if="currentTab === 'all'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'active' }"
        @tap="switchTab('active')"
      >
        <text class="tab-text">进行中</text>
        <view class="tab-indicator" v-if="currentTab === 'active'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'success' }"
        @tap="switchTab('success')"
      >
        <text class="tab-text">砍价成功</text>
        <view class="tab-indicator" v-if="currentTab === 'success'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'fail' }"
        @tap="switchTab('fail')"
      >
        <text class="tab-text">砍价失败</text>
        <view class="tab-indicator" v-if="currentTab === 'fail'"></view>
      </view>
    </view>

    <scroll-view class="content-scroll" scroll-y>
      <view class="bargain-list">
        <view 
          class="bargain-card" 
          v-for="item in filteredBargains" 
          :key="item.id"
          @tap="goToDetail(item)"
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
              <view class="price-row">
                <view class="price-left">
                  <text class="current-price-label">当前价</text>
                  <text class="current-price">¥{{ item.currentPrice }}</text>
                </view>
                <view class="price-right">
                  <text class="min-price-label">最低价</text>
                  <text class="min-price">¥{{ item.minPrice }}</text>
                </view>
              </view>
              <view class="progress-row" v-if="item.status === 'active'">
                <view class="progress-bar-wrap">
                  <view class="progress-bar" :style="{ width: getProgressPercent(item) + '%' }"></view>
                </view>
                <text class="progress-text">已省¥{{ (item.originalPrice - item.currentPrice).toFixed(2) }}</text>
              </view>
              <view class="success-rate-section" v-if="item.status === 'active'">
                <view class="rate-info">
                  <text class="rate-label">当前成功率</text>
                  <text class="rate-value">{{ calculateSuccessRate(item) }}%</text>
                </view>
                <view class="helper-info">
                  <text class="helper-text">{{ item.helperCount }}位好友已助力</text>
                </view>
              </view>
              <view class="bargain-records" v-if="item.bargainRecords && item.bargainRecords.length > 0">
                <view class="record-avatars">
                  <image 
                    v-for="(record, index) in item.bargainRecords.slice(0, 5)" 
                    :key="record.id"
                    class="record-avatar" 
                    :src="record.helperAvatar" 
                    mode="aspectFill"
                    :style="{ zIndex: 5 - index, marginLeft: index > 0 ? '-16rpx' : '0' }"
                  />
                  <view v-if="item.bargainRecords.length > 5" class="more-records">
                    <text class="more-text">+{{ item.bargainRecords.length - 5 }}</text>
                  </view>
                </view>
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
                class="check-btn" 
                v-if="item.status === 'active'"
                @tap.stop="checkResult(item)"
              >
                <text class="btn-text">查看结果</text>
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

      <view class="empty-tip" v-if="filteredBargains.length === 0">
        <view class="empty-icon">
          <text class="icon-text">💔</text>
        </view>
        <text class="empty-text">暂无相关砍价记录</text>
        <view class="empty-action" @tap="goToBargain">
          <text class="action-text">去砍价</text>
        </view>
      </view>
    </scroll-view>

    <view class="result-popup-mask" v-if="showResultPopup" @tap="showResultPopup = false">
      <view class="result-popup" @tap.stop>
        <view class="result-content">
          <view class="result-icon" :class="resultStatus">
            <text class="icon-text">{{ resultStatus === 'success' ? '🎉' : '😔' }}</text>
          </view>
          <text class="result-title">{{ resultStatus === 'success' ? '恭喜！砍价成功！' : '很遗憾，砍价失败' }}</text>
          <text class="result-desc" v-if="resultStatus === 'success'">
            您已成功将价格砍到¥{{ currentBargainItem.currentPrice }}，快去购买吧！
          </text>
          <text class="result-desc" v-else>
            本次砍价未能成功，邀请更多好友可以提高成功率哦！
          </text>
          <view class="success-rate-info" v-if="resultStatus === 'fail'">
            <text class="rate-text">当前成功率：{{ calculateSuccessRate(currentBargainItem) }}%</text>
            <text class="rate-tip">再邀请{{ getNeedHelpers(currentBargainItem) }}位好友，成功率可达90%</text>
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
              @tap="buyNowFromResult"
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
      currentTab: 'all',
      bargains: [],
      showResultPopup: false,
      resultStatus: '',
      currentBargainItem: null
    }
  },
  computed: {
    filteredBargains() {
      if (this.currentTab === 'all') {
        return this.bargains
      }
      return this.bargains.filter(item => item.status === this.currentTab)
    }
  },
  onLoad() {
    this.loadData()
  },
  onShow() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.bargains = this.$mockData.myBargains || []
    },

    getStatusText(status) {
      const statusMap = {
        'active': '进行中',
        'success': '砍价成功',
        'fail': '砍价失败'
      }
      return statusMap[status] || status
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

    getNeedHelpers(item) {
      const targetRate = 0.9
      const currentRate = parseFloat(this.calculateSuccessRate(item)) / 100
      const helperBonus = 0.08
      const need = Math.ceil((targetRate - currentRate) / helperBonus)
      return Math.max(1, need)
    },

    switchTab(tab) {
      this.currentTab = tab
    },

    goToDetail(item) {
      uni.navigateTo({
        url: `/pages/bargainDetail/bargainDetail?id=${item.productId}&bargainId=${item.id}`
      })
    },

    goToBargain() {
      uni.navigateTo({
        url: '/pages/bargain/bargain'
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

    inviteFriendsForResult() {
      this.showResultPopup = false
      if (this.currentBargainItem) {
        this.inviteFriends(this.currentBargainItem)
      }
    },

    checkResult(item) {
      this.currentBargainItem = item
      const successRate = parseFloat(this.calculateSuccessRate(item)) / 100
      const random = Math.random()
      
      if (random < successRate) {
        item.status = 'success'
        item.currentPrice = item.minPrice
        this.resultStatus = 'success'
      } else {
        item.status = 'fail'
        this.resultStatus = 'fail'
      }
      
      this.showResultPopup = true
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

    buyNowFromResult() {
      this.showResultPopup = false
      if (this.currentBargainItem) {
        this.buyNow(this.currentBargainItem)
      }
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
.my-bargain-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.tabs-header {
  display: flex;
  background-color: #ffffff;
  padding: 0 20rpx;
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
  padding: 26rpx 0;
  position: relative;
}

.tab-text {
  font-size: 26rpx;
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
  width: 50rpx;
  height: 6rpx;
  background-color: #1989fa;
  border-radius: 3rpx;
}

.content-scroll {
  height: calc(100vh - 90rpx);
}

.bargain-list {
  padding: 20rpx;
}

.bargain-card {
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
  width: 180rpx;
  height: 180rpx;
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

.price-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12rpx;
}

.price-left,
.price-right {
  display: flex;
  flex-direction: column;
}

.current-price-label,
.min-price-label {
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

.progress-row {
  display: flex;
  flex-direction: column;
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

.progress-text {
  font-size: 22rpx;
  color: #67c23a;
}

.success-rate-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12rpx 16rpx;
  background-color: #f0f9ff;
  border-radius: 8rpx;
  margin-bottom: 12rpx;
}

.rate-info {
  display: flex;
  align-items: center;
}

.rate-label {
  font-size: 22rpx;
  color: #606266;
  margin-right: 12rpx;
}

.rate-value {
  font-size: 26rpx;
  color: #1989fa;
  font-weight: bold;
}

.helper-info {
  display: flex;
}

.helper-text {
  font-size: 22rpx;
  color: #909399;
}

.bargain-records {
  display: flex;
  align-items: center;
}

.record-avatars {
  display: flex;
  align-items: center;
}

.record-avatar {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  border: 2rpx solid #ffffff;
}

.more-records {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background-color: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: -16rpx;
  border: 2rpx solid #ffffff;
}

.more-text {
  font-size: 18rpx;
  color: #909399;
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
.check-btn,
.view-btn,
.buy-btn,
.retry-btn {
  padding: 10rpx 24rpx;
  border-radius: 30rpx;
  margin-left: 16rpx;
}

.invite-btn {
  background: linear-gradient(135deg, #e6a23c 0%, #f56c6c 100%);
}

.check-btn {
  background: linear-gradient(135deg, #909399 0%, #c0c4cc 100%);
}

.view-btn {
  background-color: #ffffff;
  border: 1rpx solid #1989fa;
}

.buy-btn,
.retry-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.invite-btn .btn-text,
.check-btn .btn-text,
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
