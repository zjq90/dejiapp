<template>
  <view class="index-page">
    <!-- 轮播图 -->
    <view class="banner-section">
      <swiper class="banner-swiper" indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#ffffff" autoplay circular>
        <swiper-item v-for="item in banners" :key="item.id">
          <view class="banner-item">
            <image class="banner-image" :src="item.image" mode="aspectFill" />
            <view class="banner-title">{{ item.title }}</view>
          </view>
        </swiper-item>
      </swiper>
    </view>

    <!-- 顶部三个模块 -->
    <view class="modules-section">
      <view class="modules-list">
        <view 
          class="module-item" 
          v-for="item in modules" 
          :key="item.id"
          @tap="goToModule(item)"
        >
          <view class="module-icon-wrap">
            <image class="module-icon" :src="item.icon" mode="aspectFit" />
          </view>
          <text class="module-name">{{ item.name }}</text>
          <text class="module-desc">{{ item.description }}</text>
        </view>
      </view>
    </view>

    <!-- 限时活动入口 -->
    <view class="activity-section">
      <view class="activity-left" @tap="goToGroupBuy">
        <view class="activity-header">
          <text class="activity-title">拼团抢购</text>
          <view class="activity-tag">限时特惠</view>
        </view>
        <view class="activity-timer">
          <text class="timer-label">距结束</text>
          <view class="timer-numbers">
            <view class="timer-box">{{ groupBuyTimeLeft.hours }}</view>
            <text class="timer-colon">:</text>
            <view class="timer-box">{{ groupBuyTimeLeft.minutes }}</view>
            <text class="timer-colon">:</text>
            <view class="timer-box">{{ groupBuyTimeLeft.seconds }}</view>
          </view>
        </view>
        <view class="activity-desc">
          <text class="desc-text">多人拼团更优惠</text>
          <text class="desc-arrow">›</text>
        </view>
        <view class="activity-badge">
          <text class="badge-text">热卖</text>
        </view>
      </view>
      <view class="activity-right" @tap="goToBargain">
        <view class="activity-header">
          <text class="activity-title bargain-title">好友砍价</text>
          <view class="activity-tag bargain-tag">免费拿</view>
        </view>
        <view class="activity-timer">
          <text class="timer-label">距结束</text>
          <view class="timer-numbers">
            <view class="timer-box bargain-box">{{ bargainTimeLeft.hours }}</view>
            <text class="timer-colon">:</text>
            <view class="timer-box bargain-box">{{ bargainTimeLeft.minutes }}</view>
            <text class="timer-colon">:</text>
            <view class="timer-box bargain-box">{{ bargainTimeLeft.seconds }}</view>
          </view>
        </view>
        <view class="activity-desc">
          <text class="desc-text">邀请好友来砍价</text>
          <text class="desc-arrow">›</text>
        </view>
        <view class="activity-badge bargain-badge">
          <text class="badge-text">新品</text>
        </view>
      </view>
    </view>

    <!-- 案例展示标题 -->
    <view class="section-header">
      <text class="section-title">案例展示</text>
      <view class="section-more" @tap="goToMore">
        <text class="more-text">更多</text>
        <text class="more-arrow">›</text>
      </view>
    </view>

    <!-- 文章列表 -->
    <view class="articles-section">
      <view 
        class="article-card" 
        v-for="article in articles" 
        :key="article.id"
        @tap="goToArticleDetail(article)"
      >
        <view class="article-left">
          <image class="article-image" :src="article.image" mode="aspectFill" />
        </view>
        <view class="article-right">
          <text class="article-title">{{ article.title }}</text>
          <text class="article-summary">{{ article.summary }}</text>
          <view class="article-footer">
            <text class="article-author">{{ article.author }}</text>
            <text class="article-date">{{ article.date }}</text>
            <text class="article-views">{{ article.views }}阅读</text>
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
      banners: [],
      modules: [],
      articles: [],
      groupBuyTimeLeft: { hours: '23', minutes: '59', seconds: '59' },
      bargainTimeLeft: { hours: '23', minutes: '59', seconds: '59' },
      timer: null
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
  methods: {
    loadData() {
      this.banners = this.$mockData.banners
      this.modules = this.$mockData.modules
      this.articles = this.$mockData.articles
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
      
      this.groupBuyTimeLeft = {
        hours: format(hours),
        minutes: format(minutes),
        seconds: format(seconds)
      }
      this.bargainTimeLeft = {
        hours: format(hours),
        minutes: format(minutes),
        seconds: format(seconds)
      }
    },
    
    goToModule(item) {
      uni.showToast({
        title: `点击了${item.name}模块`,
        icon: 'none'
      })
    },
    
    goToGroupBuy() {
      uni.navigateTo({
        url: '/pages/groupBuy/groupBuy'
      })
    },
    
    goToBargain() {
      uni.navigateTo({
        url: '/pages/bargain/bargain'
      })
    },
    
    goToMore() {
      uni.showToast({
        title: '查看更多文章',
        icon: 'none'
      })
    },
    
    goToArticleDetail(article) {
      uni.navigateTo({
        url: `/pages/article/article?id=${article.id}`
      })
    }
  }
}
</script>

<style scoped>
.index-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 20rpx;
}

/* 轮播图样式 */
.banner-section {
  width: 100%;
  height: 400rpx;
}

.banner-swiper {
  width: 100%;
  height: 100%;
}

.banner-item {
  position: relative;
  width: 100%;
  height: 100%;
}

.banner-image {
  width: 100%;
  height: 100%;
}

.banner-title {
  position: absolute;
  bottom: 30rpx;
  left: 30rpx;
  right: 30rpx;
  color: #ffffff;
  font-size: 32rpx;
  font-weight: bold;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.5);
}

/* 模块样式 */
.modules-section {
  background-color: #ffffff;
  margin: 20rpx;
  border-radius: 16rpx;
  padding: 30rpx 0;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.modules-list {
  display: flex;
  justify-content: space-around;
}

.module-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10rpx 20rpx;
}

.module-icon-wrap {
  width: 120rpx;
  height: 120rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16rpx;
  box-shadow: 0 6rpx 20rpx rgba(25, 137, 250, 0.3);
}

.module-icon {
  width: 60rpx;
  height: 60rpx;
}

.module-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #303133;
  margin-bottom: 8rpx;
}

.module-desc {
  font-size: 24rpx;
  color: #909399;
}

/* 限时活动入口样式 */
.activity-section {
  display: flex;
  justify-content: space-between;
  padding: 0 20rpx;
  margin-bottom: 20rpx;
}

.activity-left,
.activity-right {
  width: calc(50% - 10rpx);
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
}

.activity-left {
  background: linear-gradient(135deg, #fff5f5 0%, #ffffff 100%);
}

.activity-right {
  background: linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%);
}

.activity-header {
  display: flex;
  align-items: center;
  margin-bottom: 16rpx;
}

.activity-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #f56c6c;
  margin-right: 12rpx;
}

.bargain-title {
  color: #1989fa;
}

.activity-tag {
  background: linear-gradient(135deg, #f56c6c 0%, #ff9c9c 100%);
  padding: 4rpx 12rpx;
  border-radius: 20rpx;
}

.bargain-tag {
  background: linear-gradient(135deg, #1989fa 0%, #67c2ff 100%);
}

.activity-tag .badge-text,
.bargain-tag .badge-text {
  font-size: 18rpx;
  color: #ffffff;
  font-weight: 500;
}

.activity-timer {
  margin-bottom: 12rpx;
}

.timer-label {
  font-size: 22rpx;
  color: #909399;
  margin-right: 10rpx;
}

.timer-numbers {
  display: inline-flex;
  align-items: center;
}

.timer-box {
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
  min-width: 40rpx;
  height: 40rpx;
  border-radius: 6rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
}

.bargain-box {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.timer-box text {
  font-size: 22rpx;
  color: #ffffff;
  font-weight: bold;
}

.timer-colon {
  font-size: 22rpx;
  color: #f56c6c;
  margin: 0 4rpx;
  font-weight: bold;
}

.activity-desc {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.desc-text {
  font-size: 24rpx;
  color: #606266;
}

.desc-arrow {
  font-size: 28rpx;
  color: #909399;
}

.activity-badge {
  position: absolute;
  top: -4rpx;
  right: -4rpx;
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: rotate(15deg);
}

.bargain-badge {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.activity-badge .badge-text {
  font-size: 18rpx;
  color: #ffffff;
  font-weight: bold;
}

/* 案例展示样式 */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 30rpx 20rpx;
}

.section-title {
  font-size: 36rpx;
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

/* 文章列表样式 */
.articles-section {
  padding: 0 20rpx;
}

.article-card {
  display: flex;
  background-color: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.article-left {
  width: 220rpx;
  height: 160rpx;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.article-image {
  width: 100%;
  height: 100%;
  border-radius: 12rpx;
}

.article-right {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.article-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #303133;
  line-height: 1.4;
  margin-bottom: 12rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.article-summary {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.5;
  margin-bottom: 16rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.article-footer {
  display: flex;
  align-items: center;
  font-size: 24rpx;
  color: #909399;
}

.article-author {
  margin-right: 20rpx;
}

.article-date {
  margin-right: 20rpx;
}

.article-views {
  color: #1989fa;
}
</style>
