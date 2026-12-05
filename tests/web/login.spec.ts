
import { test, expect } from '@playwright/test';


test.beforeEach('Login with valid user', async ({ page }) => {


  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();


  await expect(page.getByText('Products', { exact: true })).toBeVisible();
})

test("Veify prices of iteams", async ({ page }) => {


  const allPrices = page.locator('.inventory_item_price');
  await expect(allPrices).toHaveCount(6);


  const count = await allPrices.count();

  for (let i = 0; i < count; i++) {

    const price = await allPrices.nth(i).textContent();

    console.log(`Product ${i + 1} Price: ${price}`);
  }

});


test('Verify dropdown', async ({ page }) => {


  await page.locator('.product_sort_container').selectOption({ value: 'hilo' })

  const allprice = await page.locator('.inventory_item_price')

  for (let i = 0; i < await allprice.count(); i++) {
    const price = await allprice.nth(i).textContent()
    console.log(`${price}`)
  }

  await page.getByRole('button', { name: 'Add to cart' }).first().click();

  await page.waitForTimeout(4000)

  await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();


  await page.locator("//a[@class='shopping_cart_link']").hover();
   await page.locator("//a[@class='shopping_cart_link']").click();


  await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();

})

