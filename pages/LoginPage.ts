import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
    private page: Page;
    private signInTitle: Locator;
    private emailInput: Locator;
    private passwordInput: Locator;
    readonly signOutBtn: Locator;
    readonly loginAlert: Locator;
    private signInBtn: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.signInTitle = this.page.getByRole('heading', {name: "Sign in"});
        this.emailInput = this.page.locator('#sign-in-email');
        this.passwordInput = this.page.locator('#sign-in-password');
        this.signOutBtn = this.page.getByRole('button', {name: 'Sign out'});
        this.loginAlert = this.page.getByRole('alert');
        this.signInBtn = this.page.getByRole('button', {name: 'Sign in'});
    }

    private async redirectionToLoginPage():Promise<void>{
        await this.page.goto('https://playwright-playground.com/shop/sign-in');
        await expect(this.signInTitle).toBeVisible();
    }

    async login(email:string, password:string): Promise<void>{
        await this.redirectionToLoginPage();
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInBtn.click();
    }
}