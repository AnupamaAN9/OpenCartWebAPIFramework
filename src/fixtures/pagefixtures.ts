import{test as baseTest} from '@playwright/test';

import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginpPage';
import {RegisterPage} from '../pages/RegisterPage';
import { CsvHelper } from '../utils/CsvHelper';
import { SearchResultsPage } from '../pages/SearchResultsPage';

//define type of page fixtures
type pageFixtures={
loginPage : LoginPage;
homePage : HomePage;
searchResultsPage :SearchResultsPage;
testData : Record<string,string>[];
registerData : Record<string,string>[];
registerPage :RegisterPage;
}

//extend playwright base test:

export let  test =baseTest.extend <pageFixtures>({

     loginPage : async ({page} , use )=>{
        let loginpage =new LoginPage(page);
        await use(loginpage);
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



