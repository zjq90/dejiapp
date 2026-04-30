<template>
  <view class="group-buy-page">
    <view class="tabs-header">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'products' }"
        @tap="switchTab('products')"
      >
        <text class="tab-text">拼团商品</text>
        <view class="tab-indicator" v-if="currentTab === 'products'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'activities' }"
        @tap="switchTab('activities')"
      >
        <text class="tab-text">进行中拼团</text>
        <view class="tab-indicator" v-if="currentTab === 'activities'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'my' }"
        @tap="switchTab('my')"
      >
        <text class="tab-text">我的拼团</text>
        <view class="tab-indicator" v-if="currentTab === 'my'"></view>
      </view>
    </view>

    <scroll-view class="content-scroll" scroll-y>
      <view v-if="currentTab === 'products'" class="products-container">
        <view class="activity-banner">
          <view class="banner-left">
            <text class="banner-title">限时拼团</text>
            <text class="banner-desc">多人拼团，享专属优惠价</text>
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

        <view class="section-header">
          <text class="section-title">热门拼团</text>
          <view class="section-more" @tap="goToMoreGroupBuy">
            <text class="more-text">更多拼团</text>
            <text class="more-arrow">›</text>
          </view>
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
                <text class="badge-text">{{ product.groupNumber }}人团</text>
              </view>
              <view class="product-timer">
                <text class="timer-text">距结束 {{ formatEndTime(product.endTime) }}</text>
              </view>
            </view>
            <view class="product-info">
              <text class="product-name">{{ product.name }}</text>
              <view class="price-row">
                <view class="price-left">
                  <text class="group-price">¥{{ product.groupPrice }}</text>
                  <text class="original-price">¥{{ product.originalPrice }}</text>
                </view>
                <view class="group-info">
                  <text class="group-text">{{ product.groupNumber }}人团</text>
                </view>
              </view>
              <view class="action-row">
                <text class="sales-text">已售{{ product.sales }}件</text>
                <view class="start-group-btn" @tap.stop="startGroupBuy(product)">
                  <text class="btn-text">去拼团</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view v-else-if="currentTab === 'activities'" class="activities-container">
        <view class="activity-tip">
          <text class="tip-text">以下拼团正在进行中，加入即可享受拼团价！</text>
        </view>

        <view class="activities-list">
          <view 
            class="activity-card" 
            v-for="activity in activities" 
            :key="activity.id"
          >
            <view class="activity-header">
              <view class="initiator-info">
                <image class="initiator-avatar" :src="activity.initiator.avatar" mode="aspectFill" />
                <view class="initiator-text">
                  <text class="initiator-name">{{ activity.initiator.name }}</text>
                  <text class="initiator-action">发起了拼团</text>
                </view>
              </view>
              <view class="activity-status" :class="activity.status">
                <text class="status-text">{{ activity.status === 'active' ? '进行中' : '已成团' }}</text>
              </view>
            </view>

            <view class="activity-content" @tap="goToActivityDetail(activity)">
              <view class="activity-product">
                <image class="product-thumb" :src="activity.productImage" mode="aspectFill" />
                <view class="product-info">
                  <text class="product-name">{{ activity.productName }}</text>
                  <view class="product-price-row">
                    <text class="group-price">¥{{ activity.groupPrice }}</text>
                    <text class="original-price">¥{{ activity.originalPrice }}</text>
                  </view>
                </view>
              </view>
            </view>

            <view class="activity-progress">
              <view class="progress-info">
                <text class="progress-text">已拼{{ activity.currentNumber }}人，还差{{ activity.groupNumber - activity.currentNumber }}人成团</text>
              </view>
              <view class="progress-bar-wrap">
                <view class="progress-bar" :style="{ width: (activity.currentNumber / activity.groupNumber * 100) + '%' }"></view>
              </view>
              <view class="progress-members">
                <view class="member-avatars">
                  <image 
                    v-for="(member, index) in activity.members.slice(0, 5)" 
                    :key="member.id"
                    class="member-avatar" 
                    :src="member.avatar" 
                    mode="aspectFill"
                    :style="{ zIndex: 5 - index, marginLeft: index > 0 ? '-20rpx' : '0' }"
                  />
                  <view v-if="activity.members.length > 5" class="more-members">
                    <text class="more-text">+{{ activity.members.length - 5 }}</text>
                  </view>
                </view>
              </view>
            </view>

            <view class="activity-footer">
              <view class="countdown-info">
                <text class="countdown-icon">⏰</text>
                <text class="countdown-text">距结束：{{ formatEndTime(activity.endTime) }}</text>
              </view>
              <view 
                class="join-btn" 
                v-if="activity.status === 'active'"
                @tap="joinGroupBuy(activity)"
              >
                <text class="btn-text">立即参团</text>
              </view>
              <view 
                class="view-btn" 
                v-else
                @tap="goToActivityDetail(activity)"
              >
                <text class="btn-text">查看详情</text>
              </view>
            </view>
          </view>
        </view>

        <view class="empty-tip" v-if="activities.length === 0">
          <text class="empty-text">暂无进行中的拼团</text>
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
            <text class="my-tab-text">已成团</text>
          </view>
          <view 
            class="my-tab-item" 
            :class="{ active: myTab === 'fail' }"
            @tap="switchMyTab('fail')"
          >
            <text class="my-tab-text">未成团</text>
          </view>
        </view>

        <view class="my-list">
          <view 
            class="my-card" 
            v-for="item in filteredMyGroupBuys" 
            :key="item.id"
            @tap="goToMyDetail(item)"
          >
            <view class="my-header">
              <view class="my-type" v-if="item.isInitiator">
                <text class="type-text">我发起的</text>
              </view>
              <view class="my-type" v-else>
                <text class="type-text">我参与的</text>
              </view>
              <view class="my-status" :class="item.status">
                <text class="status-text">{{ getStatusText(item.status) }}</text>
              </view>
            </view>

            <view class="my-content">
              <image class="product-image" :src="item.productImage" mode="aspectFill" />
              <view class="product-info">
                <text class="product-name">{{ item.productName }}</text>
                <view class="price-row">
                  <text class="group-price">¥{{ item.groupPrice }}</text>
                  <text class="group-info">{{ item.groupNumber }}人团</text>
                </view>
                <view class="progress-row">
                  <text class="progress-text">已拼{{ item.currentNumber }}/{{ item.groupNumber }}人</text>
                </view>
              </view>
            </view>

            <view class="my-footer">
              <text class="create-time">{{ item.createTime }}</text>
              <view class="action-btns">
                <view 
                  class="cancel-btn" 
                  v-if="item.status === 'active'"
                  @tap.stop="cancelGroupBuy(item)"
                >
                  <text class="btn-text">取消拼团</text>
                </view>
                <view 
                  class="invite-btn" 
                  v-if="item.status === 'active' && item.isInitiator"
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
              </view>
            </view>
          </view>
        </view>

        <view class="empty-tip" v-if="filteredMyGroupBuys.length === 0">
          <text class="empty-text">暂无相关拼团记录</text>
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
      activities: [],
      myGroupBuys: [],
      timeLeft: { hours: '23', minutes: '59', seconds: '59' },
      timer: null
    }
  },
  computed: {
    filteredMyGroupBuys() {
      if (this.myTab === 'all') {
        return this.myGroupBuys
      }
      return this.myGroupBuys.filter(item => item.status === this.myTab)
    }
  },
  onLoad(options) {
    if (options && options.tab) {
      this.currentTab = options.tab
    }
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
      this.products = this.$mockData.groupBuyProducts
      this.activities = this.$mockData.groupBuyActivities
      this.myGroupBuys = this.$mockData.myGroupBuys
    },

    loadMyData() {
      this.myGroupBuys = this.$mockData.myGroupBuys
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
      return `${hours}小时${minutes}分`
    },

    getStatusText(status) {
      const statusMap = {
        'active': '进行中',
        'success': '已成团',
        'fail': '未成团'
      }
      return statusMap[status] || status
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
        url: `/pages/groupBuyDetail/groupBuyDetail?id=${product.id}`
      })
    },

    goToActivityDetail(activity) {
      uni.navigateTo({
        url: `/pages/groupBuyDetail/groupBuyDetail?id=${activity.productId}&activityId=${activity.id}`
      })
    },

    goToMyDetail(item) {
      uni.navigateTo({
        url: `/pages/groupBuyDetail/groupBuyDetail?id=${item.productId}&activityId=${item.id}`
      })
    },

    goToMoreGroupBuy() {
      this.switchTab('activities')
    },

    startGroupBuy(product) {
      uni.showModal({
        title: '确认发起拼团',
        content: `发起${product.groupNumber}人拼团，拼团价¥${product.groupPrice}`,
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '创建拼团中' })
            setTimeout(() => {
              uni.hideLoading()
              uni.showToast({
                title: '拼团创建成功',
                icon: 'success'
              })
              setTimeout(() => {
                uni.navigateTo({
                  url: `/pages/groupBuyDetail/groupBuyDetail?id=${product.id}&isNew=true`
                })
              }, 1500)
            }, 1000)
          }
        }
      })
    },

    joinGroupBuy(activity) {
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

    cancelGroupBuy(item) {
      uni.showModal({
        title: '确认取消拼团',
        content: '取消拼团后，已支付的款项将原路返回',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '取消中' })
            setTimeout(() => {
              uni.hideLoading()
              uni.showToast({
                title: '拼团已取消',
                icon: 'success'
              })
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
    }
  }
}
</script>

<style scoped>
.group-buy-page {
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
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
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
  color: #f56c6c;
  font-weight: bold;
}

.timer-colon {
  font-size: 28rpx;
  color: #ffffff;
  margin: 0 6rpx;
  font-weight: bold;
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
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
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

.group-price {
  font-size: 36rpx;
  color: #f56c6c;
  font-weight: bold;
}

.original-price {
  font-size: 24rpx;
  color: #909399;
  text-decoration: line-through;
  margin-left: 12rpx;
}

.group-info {
  background-color: #fff5f5;
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
}

.group-text {
  font-size: 22rpx;
  color: #f56c6c;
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

.start-group-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 12rpx 32rpx;
  border-radius: 30rpx;
}

.start-group-btn .btn-text {
  font-size: 26rpx;
  color: #ffffff;
  font-weight: 500;
}

.activity-tip {
  background-color: #ecf5ff;
  margin: 20rpx;
  padding: 20rpx;
  border-radius: 12rpx;
}

.tip-text {
  font-size: 26rpx;
  color: #1989fa;
}

.activities-list {
  padding: 0 20rpx;
}

.activity-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.initiator-info {
  display: flex;
  align-items: center;
}

.initiator-avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  margin-right: 16rpx;
}

.initiator-text {
  display: flex;
  flex-direction: column;
}

.initiator-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
  margin-bottom: 4rpx;
}

.initiator-action {
  font-size: 24rpx;
  color: #909399;
}

.activity-status {
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
}

.activity-status.active {
  background-color: #f0f9ff;
}

.activity-status.success {
  background-color: #f0f9eb;
}

.activity-status .status-text {
  font-size: 24rpx;
}

.activity-status.active .status-text {
  color: #1989fa;
}

.activity-status.success .status-text {
  color: #67c23a;
}

.activity-content {
  padding: 20rpx;
}

.activity-product {
  display: flex;
}

.product-thumb {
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

.product-price-row {
  display: flex;
  align-items: baseline;
}

.activity-progress {
  padding: 0 20rpx 20rpx;
}

.progress-info {
  margin-bottom: 12rpx;
}

.progress-text {
  font-size: 26rpx;
  color: #606266;
}

.progress-bar-wrap {
  height: 12rpx;
  background-color: #f5f7fa;
  border-radius: 6rpx;
  overflow: hidden;
  margin-bottom: 16rpx;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #f56c6c 0%, #e6a23c 100%);
  border-radius: 6rpx;
}

.progress-members {
  display: flex;
  align-items: center;
}

.member-avatars {
  display: flex;
  align-items: center;
}

.member-avatar {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  border: 2rpx solid #ffffff;
}

.more-members {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background-color: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: -20rpx;
  border: 2rpx solid #ffffff;
}

.more-text {
  font-size: 20rpx;
  color: #909399;
}

.activity-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 20rpx;
  background-color: #fafafa;
  border-top: 1rpx solid #f5f7fa;
}

.countdown-info {
  display: flex;
  align-items: center;
}

.countdown-icon {
  font-size: 28rpx;
  margin-right: 8rpx;
}

.countdown-text {
  font-size: 24rpx;
  color: #909399;
}

.join-btn,
.view-btn {
  padding: 12rpx 32rpx;
  border-radius: 30rpx;
}

.join-btn {
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
}

.view-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.join-btn .btn-text,
.view-btn .btn-text {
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
  font-size: 28rpx;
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

.my-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.my-type {
  background-color: #ecf5ff;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.type-text {
  font-size: 22rpx;
  color: #1989fa;
}

.my-status {
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.my-status.active {
  background-color: #f0f9ff;
}

.my-status.active .status-text {
  color: #1989fa;
}

.my-status.success {
  background-color: #f0f9eb;
}

.my-status.success .status-text {
  color: #67c23a;
}

.my-status.fail {
  background-color: #fef0f0;
}

.my-status.fail .status-text {
  color: #f56c6c;
}

.my-content {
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

.price-row {
  display: flex;
  align-items: center;
  margin-bottom: 8rpx;
}

.group-price {
  font-size: 32rpx;
  color: #f56c6c;
  font-weight: bold;
  margin-right: 16rpx;
}

.group-info {
  font-size: 24rpx;
  color: #909399;
}

.progress-row {
  display: flex;
  align-items: center;
}

.progress-text {
  font-size: 24rpx;
  color: #1989fa;
}

.my-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 20rpx;
  background-color: #fafafa;
  border-top: 1rpx solid #f5f7fa;
}

.create-time {
  font-size: 24rpx;
  color: #909399;
}

.action-btns {
  display: flex;
}

.cancel-btn,
.invite-btn,
.view-btn {
  padding: 10rpx 24rpx;
  border-radius: 30rpx;
  margin-left: 16rpx;
}

.cancel-btn {
  background-color: #ffffff;
  border: 1rpx solid #dcdfe6;
}

.cancel-btn .btn-text {
  font-size: 24rpx;
  color: #606266;
}

.invite-btn,
.view-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.invite-btn .btn-text,
.view-btn .btn-text {
  font-size: 24rpx;
  color: #ffffff;
}

.empty-tip {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 100rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
}
</style>
