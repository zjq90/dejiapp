<template>
  <view class="favorite-page">
    <!-- 收藏列表 -->
    <scroll-view class="favorite-scroll" scroll-y>
      <view class="empty-state" v-if="favoriteList.length === 0">
        <text class="empty-icon">❤️</text>
        <text class="empty-text">暂无收藏文章</text>
        <view class="go-browse-btn" @tap="goBrowse">
          <text class="btn-text">去逛逛</text>
        </view>
      </view>
      
      <view 
        class="article-card" 
        v-for="(article, index) in favoriteList" 
        :key="article.id"
      >
        <view class="article-content" @tap="goToArticle(article)">
          <view class="article-left">
            <image class="article-image" :src="article.image" mode="aspectFill" />
          </view>
          <view class="article-right">
            <text class="article-title">{{ article.title }}</text>
            <view class="article-meta">
              <text class="meta-item">{{ article.author }}</text>
              <text class="meta-item">{{ article.date }}</text>
              <text class="meta-item">{{ article.views }}阅读</text>
            </view>
          </view>
        </view>
        
        <view class="article-action" @tap="cancelFavorite(article, index)">
          <text class="action-icon">🤍</text>
          <text class="action-text">取消收藏</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      favoriteList: []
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
      this.favoriteList = this.$mockData.favorites
    },
    
    goToArticle(article) {
      uni.navigateTo({
        url: `/pages/article/article?id=${article.id}`
      })
    },
    
    cancelFavorite(article, index) {
      uni.showModal({
        title: '提示',
        content: '确定取消收藏该文章吗？',
        success: (res) => {
          if (res.confirm) {
            this.favoriteList.splice(index, 1)
            this.$utils.showToast('已取消收藏', 'success')
          }
        }
      })
    },
    
    goBrowse() {
      uni.switchTab({
        url: '/pages/index/index'
      })
    }
  }
}
</script>

<style scoped>
.favorite-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* 收藏列表 */
.favorite-scroll {
  padding: 20rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-icon {
  font-size: 100rpx;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
  margin-bottom: 40rpx;
}

.go-browse-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 16rpx 60rpx;
  border-radius: 40rpx;
}

.btn-text {
  font-size: 28rpx;
  color: #ffffff;
}

/* 文章卡片 */
.article-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.article-content {
  display: flex;
  padding: 24rpx;
}

.article-left {
  width: 200rpx;
  height: 140rpx;
  margin-right: 20rpx;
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
  font-size: 28rpx;
  color: #303133;
  line-height: 1.4;
  margin-bottom: 16rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.article-meta {
  display: flex;
}

.meta-item {
  font-size: 22rpx;
  color: #909399;
  margin-right: 20rpx;
}

/* 取消收藏操作 */
.article-action {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx 0;
  border-top: 1rpx solid #f5f7fa;
}

.action-icon {
  font-size: 28rpx;
  margin-right: 8rpx;
}

.action-text {
  font-size: 24rpx;
  color: #909399;
}
</style>
