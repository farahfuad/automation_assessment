const {
  Given,
  Then,
  When,
  setDefaultTimeout,
} = require('@cucumber/cucumber');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { HomePage } = require('../pages/home.page');

setDefaultTimeout(30_000);

Given('User is already at Home page', async function () {
  this.browser = await chromium.launch({ headless: true });
  this.page = await this.browser.newPage({
    baseURL: process.env.BASE_URL || 'https://samosirgo.web.id',
  });
  this.homePage = new HomePage(this.page);
  await this.homePage.goto();
});

When('User click the “Browse all places” link', async function () {
  await this.homePage.browseAllPlacesLink().click();
});

Then('System redirects the user to the Explore page', async function () {
  await this.page.waitForURL((url) => url.pathname === '/explore');
  assert.equal(new URL(this.page.url()).pathname, '/explore');
 //  await this.page.containsText('Verified & partial records from official Samosir sources').waitFor();
  await this.browser.close();SSS
});

When('User click the “Open map” link', async function () {
  await this.homePage.openMapLink().click();
});

Then('System redirects the user to the Map page', async function () {
  await this.page.waitForURL((url) => url.pathname === '/map');
  assert.equal(new URL(this.page.url()).pathname, '/map');
  await this.browser.close();
});
