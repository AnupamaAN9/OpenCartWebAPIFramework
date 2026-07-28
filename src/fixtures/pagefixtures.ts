import{test as baseTest} from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginpPage';
import {RegisterPage} from '../pages/RegisterPage';
import { CsvHelper } from '../utils/CsvHelper';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductInfoPage } from '../pages/ProductInfoPage';
import { BasePage } from '../pages/BasePage';

//define type of page fixtures
type pageFixtures={
   basepage : BasePage,
loginPage : LoginPage,
homePage : HomePage,
searchResultsPage :SearchResultsPage,
testData : Record<string,string>[],
registerData : Record<string,string>[],
registerPage :RegisterPage,
productInfoPage :ProductInfoPage

}
 
//extend playwright base test:

export let  test =baseTest.extend <pageFixtures>({

   

     loginPage : async ({page} , use )=>{
        let loginpage =new LoginPage(page);
        await use(loginpage);
     },

      basepage : async ({page} , use )=>{
        let basepage =new BasePage(page);
        await use(basepage);
     },


     registerPage :async({page},use)=>{
      let registerPage=new RegisterPage(page);
      await use(registerPage);

     },

      homePage : async ({page} , use )=>{
        let homepage =new HomePage(page);
        await use(homepage);
     },

      searchResultsPage : async ({page} , use )=>{
        let searchResultsPage =new SearchResultsPage(page);
        await use(searchResultsPage);
     },

      productInfoPage : async ({page} , use )=>{
        let productInfoPage =new ProductInfoPage(page);
        await use(productInfoPage);
     },


     

     testData :async({},use)=>{
      let testData =CsvHelper.resdCsv('src/data/loginData.csv');
      await use(testData);
     },

     registerData :async({},use)=>{
      let registerData =CsvHelper.resdCsv('src/data/registerData.csv');
      await use(registerData);
     }

});


export  { expect} from '@playwright/test';



