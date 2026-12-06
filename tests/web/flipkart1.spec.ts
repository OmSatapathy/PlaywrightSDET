import { test, expect } from '@playwright/test';
import { SearchPage } from '../../flipkartPages/SearchPage';
import data from '../../testdata/flipkart.json';

test('flipkart: search laptop and validate prices', async ({ page }) => {
  const search = new SearchPage(page);

  await test.step('open site', async () => {
    await search.open(data.url);
  });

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
