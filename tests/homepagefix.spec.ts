import {test,expect} from '../src/fixtures/pagefixtures'

test.beforeEach(async ({loginPage})=>{
  
    await loginPage.goToLoginPage();
    await loginPage.doLogin('pwtestbatch2@open.com' , 'pw1234')
    
});

test('home page title test', async ({homePage})=>{
    const pageTitle= await homePage.getHomePageTitle();
    console.log('home page title', pageTitle);
    expect(pageTitle).toBe('My Account');
});

test('logoutlink exits test', async ({homePage})=>{
 expect(await homePage.isLogoutLinkExits()).toBeTruthy();
});


test('home page headers exits test',async({homePage})=>{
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