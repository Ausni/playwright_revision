import {Page} from '@playwright/test'


export class login {

    readonly page : Page;

    constructor (page:Page){
            this.page=page;
    }

    // elements
    elements ={
        Username:()=>this.page.locator('[placeholder="Username"]'),
        Password:()=>this.page.locator('[placeholder="Password"]'),
        loginButton:()=>this.page.locator('.oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button'),
        ErreurMessage:()=>this.page.locator('.oxd-alert-content.oxd-alert-content--error')

    }

    // methodes
    async SetUsername(username:string){
        await this.elements.Username().fill(username);

    }

     async SetPassword(Password:string){
        await this.elements.Password().fill(Password);

    }

    async ClickLoginButton(){
        await this.elements.loginButton().click();
    }

    async getErrorMessage(){
        return await this.elements.ErreurMessage().textContent();
    }

    async credential(username:string,password:string){
       
        await this.SetUsername(username);
        await this.SetPassword(password);
        await this.ClickLoginButton();
    }
}