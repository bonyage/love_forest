// app.js
App({
  globalData: {
    userInfo: null,
    coupleInfo: null,
    isOnboarded: false,
    statusBarHeight: 0,
    navBarHeight: 0,
  },

  onLaunch() {
    try {
      const sysInfo = wx.getSystemInfoSync();
      this.globalData.statusBarHeight = sysInfo.statusBarHeight || 44;
      // 导航栏高度 = 状态栏 + 44px（标准胶囊高度区域）
      this.globalData.navBarHeight = sysInfo.statusBarHeight + 44;
    } catch (e) {
      this.globalData.statusBarHeight = 44;
      this.globalData.navBarHeight = 88;
    }

    const isOnboarded = wx.getStorageSync('isOnboarded');
    this.globalData.isOnboarded = !!isOnboarded;

    const coupleInfo = wx.getStorageSync('coupleInfo');
    if (coupleInfo) {
      this.globalData.coupleInfo = coupleInfo;
    }
  },
});
