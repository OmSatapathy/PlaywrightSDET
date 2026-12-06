import{test,expect} from '@playwright/test';
import {demoqaPage} from '../demoqaPages/demoqa';

test('DemoQA Form Filling',async ({page})=>{
    const demoqa=new demoqaPage(page);
    await page.goto('https://demoqa.com/');
    await page.click('text=Forms');
    await page.click('text=Practice Form');
    await demoqa.fillform();
    await demoqa.submit.click();
    await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');
});