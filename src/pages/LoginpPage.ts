//import { BasePage } from "./BasePage";

import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage  {

    //private Locators

    private readonly emailId:Locator;
    private readonly password:Locator;
    private readonly loginBtn:Locator;
     private readonly forgotPasswordLink:Locator;
     private readonly logo :Locator;
     private readonly loginErrorMassage : Locator;
      private readonly registerLink :Locator

     //const... of the class :init the locators
     constructor(page : Page){
        super(page);
        this.emailId = page.getByRole('textbox',{name:'E-Mail Address'});
        this.password = page.getByRole('textbox',{name:'Password'});
        this.loginBtn = page.getByRole('button',{name:'Login'});
        this.forgotPasswordLink = page.getByRole('link',{name:'Forgotten Password'}).first() ;
        this.logo=page.getByAltText('naveenopencart'); 
        this.loginErrorMassage =page.locator('.alert.alert-danger.alert-dismissible');
        this.registerLink =  page.getByRole('link',{name:'Register'});
        
     }
        //public page actions(method)/behaviour
        async goToLoginPage(): Promise<void>{
            await this.page.goto('opencart/index.php?route=account/login');
        }

        async getLoginPageTitle(): Promise<String>{
            return await this.page.title(); 
        }

       async isForgotPasswordLinkExits(): Promise<boolean>{
            return await this.forgotPasswordLink.isVisible();
        }


        async doLogin(username:string, password:string ){
            console.log(`Login credentials: ${username}: ${password}`);
            await this.emailId.fill(username);
            await this.password.fill(password);
             await this.loginBtn.click();

        }
        
        async isInvalidLoginErrorDisplayed(): Promise<boolean>{
            return await this.loginErrorMassage.isVisible();
        }

          async goToRegisterPage():Promise<void> {
            return await this.registerLink.click();
        }






}


