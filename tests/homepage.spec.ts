import {test, expect} from '@playwright/test';
import { LoginPage } from '../src/pages/LoginpPage';
import { HomePage } from '../src/pages/HomePage';


let loginPage :LoginPage;
let homePage : HomePage;


test.beforeEach(async ({page})=>{
    loginPage =new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin('pwtestbatch2@open.com' , 'pw1234')
    homePage=new HomePage(page);
});

test('home page title test', async ()=>{
    const pageTitle= await homePage.getHomePageTitle();
    console.log('home page title', pageTitle);
    expect(pageTitle).toBe('My Account');
});

test('logoutlink exits test', async ()=>{
 expect(await homePage.isLogoutLinkExits()).toBeTruthy();
});


test('home page headers exits test',async()=>{
   let allHeaders= await homePage.getHomePageHeaders();
   console.log('home page headers', allHeaders);
   expect(allHeaders).toHaveLength(4);
   expect(allHeaders).toEqual([
    'My Account',
    'My Orders',
    'My Affiliate Account',
    'Newsletter'
   ]);
});