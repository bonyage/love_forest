// pages/init/index.js
const app = getApp();

Page({
  data: {
    statusBarHeight: 0,
    today: '',
    togetherDate: '',
    togetherDateDisplay: '选择日期',
    partnerSelected: false,
    heroImgLoaded: false,
  },

  onLoad() {
    const today = new Date();
    const todayStr = this._fmt(today);
    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      today: todayStr,
      togetherDate: todayStr,
      togetherDateDisplay: this._fmtDisplay(todayStr),
    });
  },

  _fmt(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  _fmtDisplay(s) {
    if (!s) return '选择日期';
    const [y, m, d] = s.split('-');
    return `${y}年${parseInt(m)}月${parseInt(d)}日`;
  },

  onDateChange(e) {
    const val = e.detail.value;
    this.setData({ togetherDate: val, togetherDateDisplay: this._fmtDisplay(val) });
  },

  onHeroLoad() { this.setData({ heroImgLoaded: true }); },
  onHeroError() { this.setData({ heroImgLoaded: false }); },

  onInviteFriend() {
    wx.showActionSheet({
      itemList: ['邀请微信好友', '复制邀请码'],
      success: (res) => {
        if (res.tapIndex === 0) {
          wx.showToast({ title: '请通过右上角分享', icon: 'none', duration: 2000 });
          this.setData({ partnerSelected: true });
        } else {
          const code = 'LF' + Math.random().toString(36).substr(2, 6).toUpperCase();
          wx.setClipboardData({
            data: code,
            success: () => {
              wx.showToast({ title: `邀请码 ${code} 已复制`, icon: 'none', duration: 2500 });
              this.setData({ partnerSelected: true });
            },
          });
        }
      },
    });
  },

  onStartBinding() {
    if (!this.data.togetherDate) {
      wx.showToast({ title: '请选择在一起日期', icon: 'none' }); return;
    }
    if (!this.data.partnerSelected) {
      wx.showToast({ title: '请先邀请伴侣', icon: 'none' }); return;
    }
    // TODO: 调用 POST /onboarding/init
    wx.navigateTo({
      url: `/pages/success/index?togetherDate=${this.data.togetherDate}&partnerName=TA`,
    });
  },

  onSkip() {
    wx.setStorageSync('isOnboarded', 'solo');
    app.globalData.isOnboarded = true;
    wx.reLaunch({ url: '/pages/forest/index' });
  },
});
