import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import {DICTIONARY} from '../dictionary/dictionary'

test.describe("Login functionality" , () => {

  test('Successful login', async ({page}) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('alex@example.com', 'Password1');
    await expect(loginPage.signOutBtn).toBeVisible();
  })

  test('Failed login', async ({page}) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('wrong@wrong.com', 'wrongPassword');
    await expect(loginPage.loginAlert).toBeVisible();
    await expect(loginPage.loginAlert).toContainText(DICTIONARY.LOGIN_ALERT);    
  })
})