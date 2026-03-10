// pages/forest/index.js
const app = getApp();

Page({
  onLoad() {
    if (!app.globalData.isOnboarded) {
      wx.redirectTo({ url: '/pages/init/index' });
    }
  },
  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 });
    }
  },
});
