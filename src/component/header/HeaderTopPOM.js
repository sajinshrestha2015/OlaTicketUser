class HeaderTopPOM {
  backBtn = 'header-back-btn';
  bellBtn = 'header-bell-btn';

  async onPressBack() {
    await element(by.id(this.backBtn)).tap();
  }
  async onPressBell() {
    await element(by.id(this.bellBtn)).tap();
  }
}
module.exports = new HeaderTopPOM();
