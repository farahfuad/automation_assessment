class HomePage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  browseAllPlacesLink() {
    return this.page
      .locator('main a[href="/explore"]')
      .filter({ hasText: 'Lihat semua tempat' });
  }

  openMapLink() {
    return this.page
      .locator('main a[href="/map"]')
      .filter({ hasText: 'Buka peta' });
  }
}

module.exports = { HomePage };
