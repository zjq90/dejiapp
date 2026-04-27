<template>
  <view class="invite-page">
    <!-- 顶部背景 -->
    <view class="header-section">
      <view class="header-bg"></view>
      <view class="header-content">
        <text class="header-title">邀请好友</text>
        <text class="header-desc">分享给好友，一起享受健康生活</text>
      </view>
    </view>

    <!-- 邀请统计 -->
    <view class="stats-section">
      <view class="stat-item">
        <text class="stat-value">{{ inviteStats.totalCount }}</text>
        <text class="stat-label">累计邀请</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <text class="stat-value">{{ inviteStats.totalBonus }}</text>
        <text class="stat-label">获得奖励</text>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <text class="stat-value">{{ inviteStats.validCount }}</text>
        <text class="stat-label">有效注册</text>
      </view>
    </view>

    <!-- 邀请海报 -->
    <view class="poster-section">
      <view class="section-header">
        <text class="section-title">邀请海报</text>
      </view>
      
      <view class="poster-card" id="poster">
        <!-- 海报头部 -->
        <view class="poster-header">
          <view class="poster-logo">
            <text class="logo-text">🏥</text>
          </view>
          <view class="poster-title">
            <text class="title-text">医疗健康</text>
            <text class="subtitle-text">专业医疗服务平台</text>
          </view>
        </view>
        
        <!-- 海报内容 -->
        <view class="poster-content">
          <view class="content-text">
            <text class="invite-text">邀请您加入</text>
            <text class="app-name">医疗健康</text>
          </view>
          
          <view class="benefit-list">
            <view class="benefit-item">
              <text class="benefit-icon">✅</text>
              <text class="benefit-text">新用户专享200元优惠券</text>
            </view>
            <view class="benefit-item">
              <text class="benefit-icon">✅</text>
              <text class="benefit-text">邀请好友获得200积分奖励</text>
            </view>
            <view class="benefit-item">
              <text class="benefit-icon">✅</text>
              <text class="benefit-text">专业医生在线咨询服务</text>
            </view>
          </view>
        </view>
        
        <!-- 二维码区域 -->
        <view class="qrcode-section">
          <view class="qrcode-box">
            <!-- 模拟二维码 -->
            <view class="qrcode-content">
              <view class="qrcode-row" v-for="(row, rowIndex) in qrcodeData" :key="rowIndex">
                <view 
                  class="qrcode-cell" 
                  :class="{ black: cell === 1 }"
                  v-for="(cell, cellIndex) in row" 
                  :key="cellIndex"
                ></view>
              </view>
            </view>
          </view>
          <view class="qrcode-desc">
            <text class="desc-text">扫码下载APP</text>
            <text class="invite-code">我的邀请码：{{ inviteCode }}</text>
          </view>
        </view>
        
        <!-- 海报底部 -->
        <view class="poster-footer">
          <text class="footer-text">长按识别二维码 或 扫描二维码下载</text>
        </view>
      </view>
    </view>

    <!-- 分享方式 -->
    <view class="share-section">
      <view class="section-header">
        <text class="section-title">分享方式</text>
      </view>
      
      <view class="share-list">
        <view class="share-item" @tap="shareToWechat">
          <view class="share-icon wechat">
            <text class="icon-text">💚</text>
          </view>
          <text class="share-label">微信好友</text>
        </view>
        
        <view class="share-item" @tap="shareToMoments">
          <view class="share-icon moments">
            <text class="icon-text">🌐</text>
          </view>
          <text class="share-label">朋友圈</text>
        </view>
        
        <view class="share-item" @tap="savePoster">
          <view class="share-icon save">
            <text class="icon-text">💾</text>
          </view>
          <text class="share-label">保存图片</text>
        </view>
        
        <view class="share-item" @tap="copyLink">
          <view class="share-icon link">
            <text class="icon-text">🔗</text>
          </view>
          <text class="share-label">复制链接</text>
        </view>
      </view>
    </view>

    <!-- 邀请规则 -->
    <view class="rule-section">
      <view class="section-header" @tap="showRuleDetail = !showRuleDetail">
        <text class="section-title">邀请规则</text>
        <text class="toggle-arrow">{{ showRuleDetail ? '∧' : '∨' }}</text>
      </view>
      
      <view class="rule-content" v-if="showRuleDetail">
        <view class="rule-item">
          <text class="rule-number">1.</text>
          <text class="rule-text">通过分享海报或链接邀请好友注册，好友成功注册后，您将获得200积分奖励。</text>
        </view>
        <view class="rule-item">
          <text class="rule-number">2.</text>
          <text class="rule-text">邀请的好友首次下单购物并确认收货后，您还将获得订单金额10%的现金奖励。</text>
        </view>
        <view class="rule-item">
          <text class="rule-number">3.</text>
          <text class="rule-text">邀请人数越多，奖励等级越高。邀请10人以上可升级为VIP会员，享受更多专属权益。</text>
        </view>
        <view class="rule-item">
          <text class="rule-number">4.</text>
          <text class="rule-text">邀请码有效期为30天，请在有效期内完成注册。</text>
        </view>
        <view class="rule-item">
          <text class="rule-number">5.</text>
          <text class="rule-text">如有疑问，请联系客服400-123-4567。</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      inviteCode: 'A88888',
      inviteStats: {
        totalCount: 5,
        totalBonus: 1200,
        validCount: 3
      },
      showRuleDetail: false,
      // 模拟二维码数据（简化版）
      qrcodeData: []
    }
  },
  onLoad() {
    this.generateQRCode()
  },
  methods: {
    generateQRCode() {
      // 生成简化的二维码图案
      const size = 12
      this.qrcodeData = []
      for (let i = 0; i < size; i++) {
        const row = []
        for (let j = 0; j < size; j++) {
          // 随机生成0或1，模拟二维码
          row.push(Math.random() > 0.5 ? 1 : 0)
        }
        this.qrcodeData.push(row)
      }
    },
    
    shareToWechat() {
      uni.showModal({
        title: '分享到微信好友',
        content: '点击确定后，将跳转微信选择好友进行分享。',
        success: (res) => {
          if (res.confirm) {
            this.$utils.showToast('已分享到微信好友', 'success')
          }
        }
      })
    },
    
    shareToMoments() {
      uni.showModal({
        title: '分享到朋友圈',
        content: '点击确定后，将跳转微信朋友圈进行分享。',
        success: (res) => {
          if (res.confirm) {
            this.$utils.showToast('已分享到朋友圈', 'success')
          }
        }
      })
    },
    
    savePoster() {
      this.$utils.showLoading('保存中...')
      
      setTimeout(() => {
        this.$utils.hideLoading()
        uni.showModal({
          title: '提示',
          content: '海报已保存到相册，快去分享给好友吧！',
          showCancel: false,
          success: () => {
            this.$utils.showToast('保存成功', 'success')
          }
        })
      }, 1500)
    },
    
    copyLink() {
      const link = `https://health.app/download?code=${this.inviteCode}`
      uni.setClipboardData({
        data: link,
        success: () => {
          this.$utils.showToast('链接已复制', 'success')
        }
      })
    }
  }
}
</script>

<style scoped>
.invite-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 40rpx;
}

/* 顶部背景 */
.header-section {
  position: relative;
  padding: 60rpx 30rpx 80rpx;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 0 0 40rpx 40rpx;
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header-title {
  font-size: 40rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 16rpx;
}

.header-desc {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

/* 邀请统计 */
.stats-section {
  position: relative;
  z-index: 2;
  margin: -40rpx 30rpx 30rpx;
  background-color: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx 0;
  display: flex;
  justify-content: space-around;
  box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.08);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 40rpx;
  color: #1989fa;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 24rpx;
  color: #909399;
}

.stat-divider {
  width: 1rpx;
  height: 60rpx;
  background-color: #ebeef5;
  align-self: center;
}

/* 通用区块 */
.poster-section,
.share-section,
.rule-section {
  background-color: #ffffff;
  margin: 0 20rpx 20rpx;
  border-radius: 16rpx;
  overflow: hidden;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.section-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
}

.toggle-arrow {
  font-size: 32rpx;
  color: #909399;
}

/* 邀请海报 */
.poster-card {
  margin: 30rpx;
  background: linear-gradient(180deg, #ecf5ff 0%, #ffffff 100%);
  border-radius: 20rpx;
  padding: 30rpx;
  border: 2rpx dashed #1989fa;
}

.poster-header {
  display: flex;
  align-items: center;
  margin-bottom: 30rpx;
}

.poster-logo {
  width: 80rpx;
  height: 80rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.logo-text {
  font-size: 44rpx;
}

.poster-title {
  display: flex;
  flex-direction: column;
}

.title-text {
  font-size: 32rpx;
  color: #1989fa;
  font-weight: bold;
}

.subtitle-text {
  font-size: 22rpx;
  color: #909399;
}

.poster-content {
  margin-bottom: 30rpx;
}

.content-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24rpx;
}

.invite-text {
  font-size: 26rpx;
  color: #606266;
  margin-bottom: 8rpx;
}

.app-name {
  font-size: 40rpx;
  color: #1989fa;
  font-weight: bold;
}

.benefit-list {
  display: flex;
  flex-direction: column;
}

.benefit-item {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.benefit-icon {
  font-size: 24rpx;
  margin-right: 10rpx;
}

.benefit-text {
  font-size: 24rpx;
  color: #606266;
}

/* 二维码区域 */
.qrcode-section {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30rpx 0;
  border-top: 1rpx dashed #dcdfe6;
  border-bottom: 1rpx dashed #dcdfe6;
  margin-bottom: 20rpx;
}

.qrcode-box {
  width: 200rpx;
  height: 200rpx;
  background-color: #ffffff;
  border-radius: 12rpx;
  padding: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 30rpx;
}

.qrcode-content {
  display: flex;
  flex-direction: column;
}

.qrcode-row {
  display: flex;
}

.qrcode-cell {
  width: 12rpx;
  height: 12rpx;
  background-color: #ffffff;
}

.qrcode-cell.black {
  background-color: #303133;
}

.qrcode-desc {
  display: flex;
  flex-direction: column;
}

.desc-text {
  font-size: 26rpx;
  color: #303133;
  font-weight: 500;
  margin-bottom: 10rpx;
}

.invite-code {
  font-size: 24rpx;
  color: #1989fa;
}

.poster-footer {
  display: flex;
  justify-content: center;
}

.footer-text {
  font-size: 22rpx;
  color: #909399;
}

/* 分享方式 */
.share-list {
  display: flex;
  padding: 30rpx;
  justify-content: space-around;
}

.share-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.share-icon {
  width: 90rpx;
  height: 90rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12rpx;
}

.share-icon.wechat {
  background-color: #07c160;
}

.share-icon.moments {
  background-color: #00bb29;
}

.share-icon.save {
  background-color: #1989fa;
}

.share-icon.link {
  background-color: #e6a23c;
}

.icon-text {
  font-size: 44rpx;
}

.share-label {
  font-size: 24rpx;
  color: #606266;
}

/* 邀请规则 */
.rule-content {
  padding: 0 30rpx 30rpx;
}

.rule-item {
  display: flex;
  margin-bottom: 16rpx;
}

.rule-number {
  font-size: 26rpx;
  color: #1989fa;
  font-weight: bold;
  margin-right: 10rpx;
  flex-shrink: 0;
}

.rule-text {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.6;
}
</style>
