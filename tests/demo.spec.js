import {test} from '@playwright/test'

test('demo', async({page}) => {
  await page.goto("https://www.flipkart.com/");
  await page.waitForTimeout(3000);
  const url = await page.url();
  console.log(url);
  await page.screenshot({path : 'screenshot/image1.png'});

  await page.goto("https://www.amazon.in/");
  await page.waitForTimeout(3000);

  await page.screenshot({path : 'screenshot/amazon.png'});
  await page.goBack();
  await page.goForward();
  await page.reload();

  const pageUrl = await page.url();
  console.log(pageUrl);

  const pageTitle = await page.title();
  console.log(pageTitle);
})