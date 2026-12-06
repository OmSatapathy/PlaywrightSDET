import { test, expect } from '@playwright/test';
import { SearchPage } from '../../flipkartPages/SearchPage';
import data from '../../testdata/flipkart.json';


test.beforeEach('open browser', async ({ page }) => {
  const search = new SearchPage(page);

  await test.step('open site', async () => {
    await search.open(data.url);
    await page.waitForTimeout(2000)
  });
})

test('flipkart: search laptop and validate prices', async ({ page }) => {
  const search = new SearchPage(page);
  await test.step('search and pick suggestion', async () => {
    await search.search(data.searchTerm);
    await search.selectSuggestion(data.suggestion);
  });

  await test.step('validate prices', async () => {
    const prices = await search.getPrices();
    expect(prices.length).toBeGreaterThan(0);
    for (const price of prices) {
      console.log(price)
      expect(price).toBeGreaterThan(0);
    }
  });
});


test('Verify headers', async ({ page }) => {
  await page.goto(data.url);

  // Chained classes (no spaces) = one element with all four classes.
  const headers = page.locator('.v1zwn21n.v1zwn29._1psv1zeb9._1psv1ze0');
  await expect(headers.first()).toBeVisible();

  const texts = await headers.allTextContents();
  expect(texts.length).toBeGreaterThan(0);
  console.log(texts);
});
