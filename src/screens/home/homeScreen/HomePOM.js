class HomePom {
  categoryFeatured = 'home-category-Featured';
  categoryTitleFeatured = 'home-category-title-Featured';
  categoryViewAllFeatured = 'home-category-viewall-Featured';
  categoryResultCardFeatured = 'home-category-result-card-1';

  categoryPopular = 'home-category-Popular';
  categoryTitlePopular = 'home-category-title-Popular';
  categoryViewAllPopular = 'home-category-viewall-Popular';
  categoryResultCardPopular = 'home-category-result-card-1';

  async onPressPopular() {
    await element(by.id(this.categoryPopular)).tap();
  }
  async onPressFeatured() {
    await element(by.id(this.categoryFeatured)).tap();
  }
  async onPress(data = 'Popular') {
    await element(by.id(`home-category-${data}`.toLowerCase())).tap();
  }
  async onPressPopularViewAll() {
    await element(by.id(this.categoryViewAllPopular)).tap();
  }
  async onPressFeaturedViewAll() {
    await element(by.id(this.categoryViewAllFeatured)).tap();
  }
  async onPressViewAll(data = 'Featured') {
    await element(by.id(`home-category-viewall-${data}`.toLowerCase())).tap();
  }
  async onPressPopularResultCard() {
    await element(by.id(this.categoryResultCardPopular)).tap();
  }
  async onPressFeaturedResultCard() {
    await element(by.id(this.categoryResultCardFeatured)).tap();
  }
  async onPressResultCard(data = 1) {
    await element(
      by.id(`home-category-result-card-${data}`.toLowerCase()),
    ).tap();
  }
}
module.exports = new HomePom();
