// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../tests/pages/LoginPage');
const { it } = require('node:test');

test.describe('Product Catalog & Cart', () => {
  
  test('TC01-Verify all products are displayed', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');


    
    // Add your assertions here
    //console.log(await page.locator('//*[@id="inventory_container"]/div').count());

    const items = await page.locator('[data-test="inventory-item"]');
  const count = await items.count();

  console.log(count);

    await expect(count).toBe(6);


    
  });

  test('TC02-Add product to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');


    
    // Add your assertions here
    //console.log(await page.locator('//*[@id="inventory_container"]/div').count());

await page.locator('[data-test="item-4-img-link"]').click();
  await page.locator('[data-test="add-to-cart"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="inventory-item"]').click();

  const cartitems=await page.locator('.cart_item').count();
  console.log("cartitens=",cartitems);

   await expect(cartitems).toBe(1);





 



    
  });

  test('TC03-remove product to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');


    
    // Add your assertions here
    //console.log(await page.locator('//*[@id="inventory_container"]/div').count());

await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();

  const cartitems=await page.locator('.cart_item').count();
  console.log("cartitens=",cartitems);

   await expect(cartitems).toBe(2);


 await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();

  const removecartitems=await page.locator('.cart_item').count();
  console.log("removecartitmes=",removecartitems);

   await expect(removecartitems).toBe(0);

 
  });

  test('TC05-Verify all products are details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');


    
    // Add your assertions here
    //console.log(await page.locator('//*[@id="inventory_container"]/div').count());

    const items = await page.locator('[data-test="inventory-item"]');
  const count = await items.count();

  console.log(count);

    await expect(count).toBe(6);


    
  });



  });