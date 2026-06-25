import {test, expect} from '@playwright/test';

import { LoginPage } from '../src/pages/LoginpPage';
import { HomePage } from '../src/pages/HomePage';


let loginPage :LoginPage;
let homePage:HomePage;

test.beforeEach(async ({page})=>{
     loginPage =new LoginPage(page);
    await loginPage.goToLoginPage();
    homePage=new HomePage(page);

})

test('login page title test', async ()=>{
     
   
    const pagetitle=await loginPage.getLoginPageTitle();
    console.log('Login Page title', pagetitle);
    expect(pagetitle).toBe('Account Login');
    
    
});


test('forgot password link exits test', async ()=>{
   expect(await loginPage.isForgotPasswordLinkExits()).toBeTruthy();
});

test('user is able to login', async ()=>{
   
    await loginPage.doLogin(process.env.APP_USERNAME! , process.env.APP_PASSWORD!)
    expect.soft(await homePage.isLogoutLinkExits()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
});