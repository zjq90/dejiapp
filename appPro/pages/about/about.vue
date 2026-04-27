<template>
  <view class="about-page">
    <!-- App信息 -->
    <view class="app-info-section">
      <view class="app-logo">
        <text class="logo-text">🏥</text>
      </view>
      <text class="app-name">{{ aboutInfo.appName }}</text>
      <text class="app-version">版本 v{{ aboutInfo.version }}</text>
    </view>

    <!-- 功能列表 -->
    <view class="menu-section">
      <view class="menu-item" @tap="viewAgreement">
        <view class="menu-left">
          <text class="menu-icon">📜</text>
          <text class="menu-label">用户协议</text>
        </view>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @tap="viewPrivacy">
        <view class="menu-left">
          <text class="menu-icon">🔒</text>
          <text class="menu-label">隐私政策</text>
        </view>
        <text class="menu-arrow">›</text>
      </view>
      
      <view class="menu-item" @tap="contactService">
        <view class="menu-left">
          <text class="menu-icon">💬</text>
          <text class="menu-label">联系客服</text>
        </view>
        <view class="menu-right">
          <text class="menu-value">{{ aboutInfo.contactPhone }}</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
      
      <view class="menu-item" @tap="viewWebsite">
        <view class="menu-left">
          <text class="menu-icon">🌐</text>
          <text class="menu-label">官方网站</text>
        </view>
        <view class="menu-right">
          <text class="menu-value">{{ aboutInfo.officialWebsite }}</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
      
      <view class="menu-item" @tap="checkUpdate">
        <view class="menu-left">
          <text class="menu-icon">🔄</text>
          <text class="menu-label">检查更新</text>
        </view>
        <view class="menu-right">
          <text class="menu-value">当前已是最新版本</text>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>

    <!-- App描述 -->
    <view class="description-section">
      <text class="section-title">关于我们</text>
      <text class="description-text">{{ aboutInfo.description }}</text>
    </view>

    <!-- 底部信息 -->
    <view class="footer-section">
      <text class="copyright">© 2026 医疗健康 All Rights Reserved</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      aboutInfo: {}
    }
  },
  onLoad() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.aboutInfo = this.$mockData.about
    },
    
    viewAgreement() {
      uni.showModal({
        title: '用户协议',
        content: '欢迎使用医疗健康APP！在使用本APP前，请仔细阅读以下用户协议：\n\n1. 服务条款\n本APP提供医疗健康相关的资讯、商品购买、在线咨询等服务。我们致力于为用户提供优质、专业的健康服务。\n\n2. 用户责任\n用户应确保提供的个人信息真实、准确、完整。用户应对其账号下的所有活动负责。\n\n3. 知识产权\n本APP的所有内容（包括但不限于文字、图片、软件）均受版权法保护。\n\n4. 免责声明\n本APP提供的健康资讯仅供参考，不能替代专业医生的诊断和治疗建议。',
        showCancel: false,
        confirmText: '我知道了'
      })
    },
    
    viewPrivacy() {
      uni.showModal({
        title: '隐私政策',
        content: '我们非常重视您的隐私保护。本隐私政策说明了我们如何收集、使用和保护您的个人信息：\n\n1. 信息收集\n我们可能收集的信息包括：个人基本信息（姓名、手机号、地址）、健康相关信息、购物信息等。\n\n2. 信息使用\n收集的信息将用于：提供服务、改善用户体验、发送通知等。\n\n3. 信息保护\n我们采用严格的安全措施保护您的个人信息，防止未经授权的访问、使用或泄露。\n\n4. 信息共享\n未经您的同意，我们不会将您的个人信息共享给第三方，法律法规要求的情况除外。',
        showCancel: false,
        confirmText: '我知道了'
      })
    },
    
    contactService() {
      uni.makePhoneCall({
        phoneNumber: this.aboutInfo.contactPhone,
        fail: () => {
          this.$utils.showToast('拨打电话失败')
        }
      })
    },
    
    viewWebsite() {
      this.$utils.showToast('访问官方网站')
    },
    
    checkUpdate() {
      this.$utils.showLoading('检查中...')
      
      setTimeout(() => {
        this.$utils.hideLoading()
        this.$utils.showToast('当前已是最新版本', 'success')
      }, 1500)
    }
  }
}
</script>

<style scoped>
.about-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* App信息 */
.app-info-section {
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 30rpx;
  margin-bottom: 20rpx;
}

.app-logo {
  width: 160rpx;
  height: 160rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24rpx;
}

.logo-text {
  font-size: 80rpx;
}

.app-name {
  font-size: 36rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 12rpx;
}

.app-version {
  font-size: 26rpx;
  color: #909399;
}

/* 菜单列表 */
.menu-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.menu-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-left {
  display: flex;
  align-items: center;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.menu-label {
  font-size: 28rpx;
  color: #303133;
}

.menu-right {
  display: flex;
  align-items: center;
}

.menu-value {
  font-size: 26rpx;
  color: #909399;
  margin-right: 10rpx;
}

.menu-arrow {
  font-size: 32rpx;
  color: #909399;
}

/* 关于我们 */
.description-section {
  background-color: #ffffff;
  padding: 30rpx;
  margin-bottom: 40rpx;
}

.section-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.description-text {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.8;
}

/* 底部信息 */
.footer-section {
  display: flex;
  justify-content: center;
  padding: 40rpx 30rpx;
}

.copyright {
  font-size: 24rpx;
  color: #c0c4cc;
}
</style>
