
import {test, expect} from '../src/fixtures/pagefixtures'
import { LoginPage } from '../src/pages/LoginpPage';
import { CsvHelper } from '../src/utils/CsvHelper';

test.beforeEach(async ({loginPage, registerPage})=>{
    await loginPage.goToLoginPage();
    await loginPage.goToRegisterPage();
})

test('Register page title test', async ({registerPage})=>{
    const pagetitle=await registerPage.getRegisterPageTitle();
    console.log('Register Page title', pagetitle);
    expect(pagetitle).toBe('Register Account');
    
    
});


//DD_1.sequence mode : only one test is running one by one using testData from fixture
test('Register the new users', async({loginPage,registerData})=>{

    for(let row of registerData){
       test(`Register new user with - ${row.firstname}-${row.lastname}-${row.email}-${row.telephone}-${row.password}-${row.passwordConfirm}-${row.subscribe}-${row.agreeCheckBox}`,async({registerPage})=>{
        expect(await registerPage.RegisterSuccessMsgDiaplay()).toBeTruthy();
       })
       }
    })
    


//DD_2. without fixtures , parallel mode , read csv data directly and loop the test method row wise..

let RegisterData=CsvHelper.resdCsv('src/data/registerData.csv')

    for(let row of RegisterData){
        
        for(let row of RegisterData){
       test(`Register new user with - ${row.firstname}-${row.lastname}-${row.email}-${row.telephone}-${row.password}-${row.passwordConfirm}-${row.subscribe}-${row.agreeCheckBox}`,async({registerPage})=>{
        expect(await registerPage.RegisterSuccessMsgDiaplay()).toBeTruthy();
       })
    }
  }    
    