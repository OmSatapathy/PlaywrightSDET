import { Page, Locator, expect } from '@playwright/test';

export class SearchPage {
  readonly page: Page;
  readonly loginPopupClose: Locator;
  readonly searchBox: Locator;
  readonly suggestions: Locator;
  readonly prices: Locator;

  constructor(page: Page) {
    this.page = page;
    // Brittle, obfuscated selectors are isolated here so a site change is a one-line fix.
    this.loginPopupClose = page.locator("span[role='button']").first();
    this.searchBox = page.getByPlaceholder('Search for Products, Brands and More').first();
    this.suggestions = page.locator('a.ZBdLcw.uOWdgt');
    this.prices = page.locator('.hZ3P6w.DeU9vF');
  }

  async open(url: string) {
    await this.page.goto(url);
    // The login popup is optional, so don't fail if it is absent.
    await this.loginPopupClose.click({ timeout: 3000 }).catch(() => {});
  }

  async search(term: string) {
    await this.searchBox.fill(term);
  }

  async selectSuggestion(text: string) {
    const option = this.suggestions.filter({ hasText: text }).first();
    await expect(option).toBeVisible();
    await option.click();
  }

  async getPrices(): Promise<number[]> {
    await expect(this.prices.first()).toBeVisible();
    const texts = await this.prices.allTextContents();
    return texts.map(t => Number(t.replace(/[^\d]/g, '')));
  }
}
