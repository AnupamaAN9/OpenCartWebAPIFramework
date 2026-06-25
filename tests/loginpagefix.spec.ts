
import {test, expect} from '../src/fixtures/pagefixtures'
import { LoginPage } from '../src/pages/LoginpPage';
import { CsvHelper } from '../src/utils/CsvHelper';
import { ExcelHelper } from '../src/utils/ExcelHelper';
import { JsonHelper } from '../src/utils/JsonHelper';

test.beforeEach(async ({loginPage, homePage})=>{
    await loginPage.goToLoginPage();
})

test('login page title test', async ({loginPage})=>{
    const pagetitle=await loginPage.getLoginPageTitle();
    console.log('Login Page title', pagetitle);
    expect(pagetitle).toBe('Account Login');
    
    
});


test('forgot password link exits test', async ({loginPage})=>{
   expect(await loginPage.isForgotPasswordLinkExits()).toBeTruthy();
});

test('user is able to login', async ({loginPage,homePage})=>{
    await loginPage.doLogin(process.env.APP_USERNAME! , process.env.APP_PASSWORD!);
    expect.soft(await homePage.isLogoutLinkExits()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
});


//DD_1.sequence mode : only one test is running one by one using testData from fixture
test('login to app using wrong credentials with Data driven test', async({loginPage,testData})=>{

    for(let row of testData){
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    }    
})


//DD_2. without fixtures , parallel mode , read csv data directly and loop the test method row wise..

let testData=CsvHelper.resdCsv('src/data/loginData.csv')

    for(let row of testData){
        
        test(`invalid login test with - ${row.username}-${row.password}`,async({loginPage})=>{
            await loginPage.doLogin(row.username,row.password);
            expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
        })

}

let loginTestData=ExcelHelper.readExcel('src/data/OpenCartTestData.xlsx', 'login')

    for(let row of loginTestData){
        
        test(`invalid login test with excel data  - ${row.username}-${row.password}`,async({loginPage})=>{
            await loginPage.doLogin(row.username,row.password);
            expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
        })

}

let loginJSONData=JsonHelper.readJson('src/data/logindata.json')

    for(let row of loginJSONData){
        console.log(loginJSONData);
       test(`Invalid login test with json data -${row.username}-${row.password}`, async({loginPage})=>{


        await loginPage.doLogin(row.username,row.password);
            expect(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();

       })

}







