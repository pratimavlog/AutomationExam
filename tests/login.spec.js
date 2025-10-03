// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const LoginPage = require('../tests/pages/LoginPage');

test.describe('Login Functionality', () => {
  
  test('TC_LOGIN_01: Valid login with standard user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');


    
    // Add your assertions here
    console.log(await page.locator('.title').textContent());
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC_LOGIN_02: Invalid login with wrong password', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_password');


    
    // Add your assertions here
await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    
  });

  test('TC_LOGIN_03: Login with locked out user', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('locked_out_user', 'secret_sauce');


    
    // Add your assertions here
await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    
  });

  // Add more tests...

  test('TC_LOGIN_04: Login with empty', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('', '');


    
    // Add your assertions here
await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');
    
  });

});
