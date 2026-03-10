// pages/success/index.js
const app = getApp();

Page({
  data: {
    statusBarHeight: 0,
    myName: '我',
    partnerName: 'TA',
    togetherDateDisplay: '',
    daysCount: 0,
    confetti: [],
    heroImgLoaded: false,
  },

  onLoad(options) {
    const { togetherDate = '', partnerName = 'TA' } = options;

    this.setData({
      statusBarHeight: app.globalData.statusBarHeight,
      partnerName,
      togetherDateDisplay: this._fmtDisplay(togetherDate),
      daysCount: this._calcDays(togetherDate),
      confetti: this._genConfetti(28),
    });

    wx.setStorageSync('isOnboarded', 'couple');
    wx.setStorageSync('coupleInfo', { partnerName, togetherDate });
    app.globalData.isOnboarded = true;
  },

  onHeroLoad() { this.setData({ heroImgLoaded: true }); },
  onHeroError() { this.setData({ heroImgLoaded: false }); },

  _calcDays(s) {
    if (!s) return 0;
    return Math.max(0, Math.floor((Date.now() - new Date(s).getTime()) / 86400000));
  },

  _fmtDisplay(s) {
    if (!s) return '';
    const [y, m, d] = s.split('-');
    return `${y}年${parseInt(m)}月${parseInt(d)}日`;
  },

  _genConfetti(n) {
    const colors = ['#F59E0B', '#EF4444', '#8B5CF6', '#3B82F6', '#10B981', '#EC4899', '#FBBF24', '#06B6D4', '#A855F7', '#F97316'];
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      color: colors[i % colors.length],
      left: Math.round(Math.random() * 100),
      delay: +(Math.random() * 3).toFixed(2),
      dur: +(2.2 + Math.random() * 2.5).toFixed(2),
      size: Math.round(7 + Math.random() * 11),
      round: i % 3 === 0,
    }));
  },

  onEnterForest() {
    wx.reLaunch({ url: '/pages/forest/index' });
  },
});
