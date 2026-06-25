//import { BasePage } from "./BasePage";

import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage  {

    //private Locators
      private readonly logoutLink:Locator;

      private readonly headers :Locator
      private readonly search :Locator
      private readonly searchIcon:Locator

    

     //const... of the class :init the locators
     constructor(page : Page){
        super(page);
       
        this.logoutLink = page.getByRole('link',{name: 'Logout'});
        this.headers=page.getByRole('heading', {level:2});
        this.search=page.getByRole('textbox', { name: 'Search' });
        this.searchIcon=page.locator('div#search button');
       
     }
        //public page actions(method)/behaviour
      
        async getHomePageTitle(): Promise<String>{
            return await this.page.title(); 
        }

       async isLogoutLinkExits(): Promise<boolean>{
            return this.logoutLink.isVisible();
        }


        async getHomePageHeaders():Promise<String[]>{
           return await this.headers.allInnerTexts();
        }

        async doSearch(searchkey:string):Promise<void>{
               console.log(`search key : ${searchkey}` );
               await this.search.fill(searchkey);
               await this.searchIcon.click();

        }
}


