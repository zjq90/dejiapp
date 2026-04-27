<script>
export default {
  onLaunch: function() {
    console.log('App Launch')
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  }
}
</script>

<style>
/*每个页面公共css */
page {
  background-color: #f5f7fa;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 28rpx;
  color: #333333;
}

/* 清除默认样式 */
view, text, image, scroll-view, swiper, swiper-item,
button, input, textarea, picker, picker-view, slider, switch,
checkbox, radio, form, navigator, label,
template, slot, import {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

/* 主色调 */
$primary-color: #1989fa;
$primary-color-light: #ecf5ff;
$primary-color-dark: #1277e3;

/* 辅助色 */
$success-color: #67c23a;
$warning-color: #e6a23c;
$danger-color: #f56c6c;
$info-color: #909399;

/* 文字颜色 */
$text-primary: #303133;
$text-regular: #606266;
$text-secondary: #909399;
$text-placeholder: #c0c4cc;

/* 边框颜色 */
$border-color: #dcdfe6;
$border-color-light: #e4e7ed;
$border-color-lighter: #ebeef5;

/* 背景颜色 */
$bg-color: #f5f7fa;
$bg-color-white: #ffffff;

/* 圆角 */
$border-radius-sm: 6rpx;
$border-radius-md: 12rpx;
$border-radius-lg: 20rpx;

/* 阴影 */
$shadow-sm: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
$shadow-md: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
$shadow-lg: 0 8rpx 40rpx rgba(0, 0, 0, 0.12);

/* 通用容器 */
.container {
  padding: 24rpx;
}

/* 卡片样式 */
.card {
  background-color: #ffffff;
  border-radius: $border-radius-md;
  box-shadow: $shadow-sm;
  padding: 24rpx;
  margin-bottom: 24rpx;
}

/* 标题样式 */
.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: $text-primary;
  margin-bottom: 20rpx;
}

/* 按钮样式 */
.btn-primary {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  color: #ffffff;
  border: none;
  border-radius: 40rpx;
  font-size: 28rpx;
  padding: 16rpx 40rpx;
}

.btn-default {
  background-color: #ffffff;
  color: $text-primary;
  border: 1rpx solid $border-color;
  border-radius: 40rpx;
  font-size: 28rpx;
  padding: 16rpx 40rpx;
}

/* 图片样式 */
.image-rounded {
  border-radius: $border-radius-sm;
}

.image-circle {
  border-radius: 50%;
}

/* 文字溢出省略 */
.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.text-ellipsis-2 {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

/* 间距 */
.mt-20 {
  margin-top: 20rpx;
}

.mb-20 {
  margin-bottom: 20rpx;
}

.ml-20 {
  margin-left: 20rpx;
}

.mr-20 {
  margin-right: 20rpx;
}

.p-20 {
  padding: 20rpx;
}

/* 分割线 */
.divider {
  height: 1rpx;
  background-color: $border-color-lighter;
  margin: 20rpx 0;
}
</style>
