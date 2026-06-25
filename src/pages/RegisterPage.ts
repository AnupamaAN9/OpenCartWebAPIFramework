//import { BasePage } from "./BasePage";

import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class RegisterPage extends BasePage  {

    //private Locators
   
    private readonly firstname:Locator;
    private readonly lastname:Locator;
    private readonly email:Locator;
     private readonly telephone:Locator;
     private readonly password :Locator;
     private readonly passwordConfirm :Locator;
     private readonly subscribe : Locator;
     private readonly agreeCheckBox : Locator;
     private readonly registerSuccessMsg :Locator;

     //const... of the class :init the locators
     constructor(page : Page){
        super(page);
        this.firstname = page.getByRole('textbox',{name:'firstname'});
        this.lastname = page.getByRole('textbox',{name:'lastname'});
        this.email = page.getByRole('textbox',{name:'email'});
        this.telephone = page.getByRole('textbox',{name:'telephone'});
        this.password=page.getByRole('textbox',{name:'password'});
        this.passwordConfirm=page.getByRole('textbox',{name:'confirm'});
        this.subscribe =page.getByText('Yes', { exact: true })
        this.agreeCheckBox=page.getByRole('checkbox');
        this.registerSuccessMsg = page.getByRole('heading', { name: 'Your Account Has Been Created!', level: 1 })
     }

        async getRegisterPageTitle(): Promise<String>{
            return await this.page.title(); 
        }

         async doRegister(firstname:string, lastname:string, email:string,telephone:string, password:string, passwordConfirm:string,subscribe:boolean,agreeCheckBox:string  ){
            console.log(`Register data: ${firstname}: ${lastname} :${email}: ${telephone}: ${password} :${email}`);
            await this.firstname.fill(firstname);
            await this.lastname.fill(lastname);
            await this.email.fill(email);
            await this.telephone.fill(telephone);
            await this.password.fill(password);          
            await this.passwordConfirm.fill(passwordConfirm);
            await this.subscribe.check();
            await this.agreeCheckBox.check();

        }

        async RegisterSuccessMsgDiaplay(): Promise<boolean>{
            return await this.registerSuccessMsg.isVisible();
        }

}


