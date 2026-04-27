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
      articles: []
    }
  },
  onLoad() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.banners = this.$mockData.banners
      this.modules = this.$mockData.modules
      this.articles = this.$mockData.articles
    },
    
    goToModule(item) {
      uni.showToast({
        title: `点击了${item.name}模块`,
        icon: 'none'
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
