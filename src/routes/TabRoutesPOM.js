class TabRoutesPom {
  tabHome = 'tabRoute-Home-btn';
  tabHistory = 'tabRoute-History-btn';
  tabMore = 'tabRoute-More-btn';
  async onPressHome() {
    await element(by.id(this.tabHome)).tap();
  }
  async onPressHistory() {
    await element(by.id(this.tabHistory)).tap();
  }
  async onPressTabMore() {
    await element(by.id(this.tabMore)).tap();
  }
  async onPressTab(tab = 'Home') {
    await element(by.id(`tabRoute-${tab}-btn`.toLowerCase())).tap();
  }
}
module.exports = new TabRoutesPom();
