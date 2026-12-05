import {test,expect} from '@playwright/test';

test('Login Test', async ({ page }) => {
 await page.goto('https://eqasridhar-trials821.orangehrmlive.com/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.locator('div').nth(4).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('SpFvdVE@47');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect (page.getByRole('heading', { name: 'Dashboard' })).toHaveText('Dashboard');
  // await page.goto('https://eqasridhar-trials821.orangehrmlive.com/client/#/dashboard');
  // await page.getByRole('link', { name: 'oxd_home_menu' }).click();
  



})