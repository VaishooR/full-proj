import {Page,Locator} from "@playwright/test";

export class LoginPage {
    page : Page;
    usernameInput : Locator;
    passwordInput : Locator;
    loginButton : Locator;

    constructor(page : Page){
        this.page = page;
        this.usernameInput = page.getByRole('textbox', { name: 'Username' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async gotoLoginPage(){
        await this.page.goto(process.env.BASE_URL!)
    }

    async login(username : string, password : string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}