<template>
  <view class="article-page">
    <view class="article-content">
      <text class="article-title">{{ article.title }}</text>
      
      <view class="article-meta">
        <text class="meta-item">{{ article.author }}</text>
        <text class="meta-item">{{ article.date }}</text>
        <text class="meta-item">{{ article.views }}阅读</text>
      </view>
      
      <image class="article-image" :src="article.image" mode="aspectFill" />
      
      <view class="article-body">
        <text class="article-text">{{ article.summary }}</text>
        
        <view class="article-section">
          <text class="section-heading">一、春季养生的重要性</text>
          <text class="article-text">春季是一年之中最适合养生的季节。中医认为，春季属木，与肝相应，此时调养肝脏尤为重要。肝主疏泄，主藏血，春季肝气旺盛，若调养不当，容易导致肝气郁结或肝火过旺。</text>
        </view>
        
        <view class="article-section">
          <text class="section-heading">二、春季养生的五个好习惯</text>
          
          <view class="subsection">
            <text class="subsection-title">1. 早起早睡，顺应天时</text>
            <text class="article-text">春季白昼渐长，夜晚渐短，应顺应天时，早睡早起。《黄帝内经》中说："春三月，此谓发陈，天地俱生，万物以荣，夜卧早起，广步于庭。"建议晚上11点前入睡，早上6-7点起床。</text>
          </view>
          
          <view class="subsection">
            <text class="subsection-title">2. 适度运动，舒筋活络</text>
            <text class="article-text">春季是运动的好时节。可以选择散步、慢跑、太极拳、瑜伽等温和的运动方式。运动可以促进气血运行，增强体质，提高免疫力。建议每周运动3-5次，每次30-60分钟。</text>
          </view>
          
          <view class="subsection">
            <text class="subsection-title">3. 饮食调理，宜清淡少酸</text>
            <text class="article-text">春季饮食宜清淡，多吃新鲜蔬菜和水果。中医认为，春季宜减酸增甘，以养脾气。可以多吃一些温补阳气的食物，如韭菜、大蒜、洋葱、香菜等。同时要多喝水，促进新陈代谢。</text>
          </view>
          
          <view class="subsection">
            <text class="subsection-title">4. 调畅情志，保持乐观</text>
            <text class="article-text">春季肝气旺盛，容易出现情绪波动。要注意调畅情志，保持乐观开朗的心态。可以多参加户外活动，多与朋友交流，避免过度焦虑和抑郁。</text>
          </view>
          
          <view class="subsection">
            <text class="subsection-title">5. 注意保暖，适时增减衣物</text>
            <text class="article-text">春季气温多变，早晚温差大，要注意保暖，适时增减衣物。俗话说"春捂秋冻"，春季不要过早脱掉厚衣服，特别是老年人和体质虚弱的人更要注意。</text>
          </view>
        </view>
        
        <view class="article-section">
          <text class="section-heading">三、总结</text>
          <text class="article-text">春季养生是一个全面调养的过程，需要从作息、运动、饮食、情志等多个方面入手。养成良好的生活习惯，不仅可以让我们在春季保持健康，还能为全年的健康打下良好的基础。希望大家都能重视春季养生，享受健康美好的生活。</text>
        </view>
      </view>
    </view>
    
    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="action-left">
        <view class="action-item" @tap="toggleFavorite">
          <text class="action-icon" :class="{ active: isFavorite }">{{ isFavorite ? '❤️' : '🤍' }}</text>
          <text class="action-text">收藏</text>
        </view>
        <view class="action-item" @tap="shareArticle">
          <text class="action-icon">📤</text>
          <text class="action-text">分享</text>
        </view>
      </view>
      
      <view class="action-right">
        <view class="comment-btn" @tap="goToComment">
          <text class="btn-text">写评论</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      articleId: 1,
      article: {},
      isFavorite: false
    }
  },
  onLoad(options) {
    this.articleId = options.id ? parseInt(options.id) : 1
    this.loadArticleData()
  },
  methods: {
    loadArticleData() {
      const articles = this.$mockData.articles
      this.article = articles.find(a => a.id === this.articleId) || articles[0]
    },
    
    toggleFavorite() {
      this.isFavorite = !this.isFavorite
      if (this.isFavorite) {
        this.$utils.showToast('已收藏', 'success')
      } else {
        this.$utils.showToast('已取消收藏')
      }
    },
    
    shareArticle() {
      uni.showActionSheet({
        itemList: ['微信好友', '朋友圈', '复制链接'],
        success: (res) => {
          const shareType = ['微信好友', '朋友圈', '复制链接'][res.tapIndex]
          this.$utils.showToast(`已分享到${shareType}`, 'success')
        }
      })
    },
    
    goToComment() {
      this.$utils.showToast('评论功能开发中')
    }
  }
}
</script>

<style scoped>
.article-page {
  min-height: 100vh;
  background-color: #ffffff;
  padding-bottom: 120rpx;
}

.article-content {
  padding: 30rpx;
}

.article-title {
  font-size: 36rpx;
  color: #303133;
  font-weight: bold;
  line-height: 1.5;
  margin-bottom: 24rpx;
}

.article-meta {
  display: flex;
  margin-bottom: 30rpx;
}

.meta-item {
  font-size: 24rpx;
  color: #909399;
  margin-right: 30rpx;
}

.article-image {
  width: 100%;
  height: 400rpx;
  border-radius: 12rpx;
  margin-bottom: 30rpx;
}

.article-body {
  line-height: 1.8;
}

.article-text {
  font-size: 30rpx;
  color: #606266;
  line-height: 1.8;
  text-indent: 2em;
}

.article-section {
  margin-bottom: 40rpx;
}

.section-heading {
  font-size: 32rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.subsection {
  margin-bottom: 30rpx;
}

.subsection-title {
  font-size: 28rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 16rpx;
  display: block;
  text-indent: 2em;
}

/* 底部操作栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16rpx 30rpx;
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
  margin-right: 50rpx;
}

.action-icon {
  font-size: 44rpx;
  margin-bottom: 4rpx;
}

.action-icon.active {
  color: #f56c6c;
}

.action-text {
  font-size: 22rpx;
  color: #606266;
}

.action-right {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}

.comment-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 18rpx 60rpx;
  border-radius: 40rpx;
}

.btn-text {
  font-size: 28rpx;
  color: #ffffff;
}
</style>
