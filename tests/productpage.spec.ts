import {test,expect} from '../src/fixtures/pagefixtures'
import { SearchResultsPage } from '../src/pages/SearchResultsPage';

test.beforeEach(async ({loginPage})=>{
  
    await loginPage.goToLoginPage();
   await loginPage.doLogin(process.env.APP_USERNAME! , process.env.APP_PASSWORD!);
    
});


test('Company logo is exits on product page ', async({basepage})=>{
     expect(await basepage.isLogoVisible()).toBeTruthy();

})

test('footer exists on product page ', async({basepage})=>{
     expect(await basepage.getPageFootersCount()).toBe(16);

})

test('verify search result count', async ({homePage, searchResultsPage, productInfoPage})=>{
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');
    let imgcount=await productInfoPage.getProductImagesCount();
    console.log('total images :',imgcount);
    expect(imgcount).toBe(4);
    
});

test('verify product Information/Data', async ({homePage, searchResultsPage, productInfoPage})=>{
   await homePage.doSearch('macbook');
   await searchResultsPage.selectProduct('MacBook Pro');
   let actualProductInfoMap= await productInfoPage.getProductInfo();
   console.log('Actual product deatils :', actualProductInfoMap);
   expect.soft(actualProductInfoMap.get('ProductHeader')).toBe('MacBook Pro');
   expect.soft(actualProductInfoMap.get('Brand')).toBe('Apple');
   expect.soft(actualProductInfoMap.get('Product Code')).toBe('Product 18');
   expect.soft(actualProductInfoMap.get('Reward Points')).toBe('800');
  // expect.soft(actualProductInfoMap.get('Availability')).toBe('Out Of Stock');
   expect.soft(actualProductInfoMap.get('productPrice ')).toBe('$2,000.00');
   expect.soft(actualProductInfoMap.get('exTaxPrice')).toBe('$2,000.00'); 
});
