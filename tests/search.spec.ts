import { count } from 'node:console';
import {test,expect} from '../src/fixtures/pagefixtures'
import { CsvHelper } from '../src/utils/CsvHelper';

test.beforeEach(async ({loginPage})=>{
  
    await loginPage.goToLoginPage();
   await loginPage.doLogin(process.env.APP_USERNAME! , process.env.APP_PASSWORD!);
    
});



const  productData= CsvHelper.resdCsv('src/data/product.csv');
for(const row of productData){

test(`verify search result count - ${row.searchkey}-${row.productname}`, async ({homePage, searchResultsPage})=>{
    await homePage.doSearch(row.searchkey);
    expect(await searchResultsPage.getProductSearchResultsCount()).toBe(Number(row.resultcount)); 

});
};


for(const row of productData){
test(`verify user is able to land on product page -${row.searchkey}-${row.productname}`, async ({homePage, searchResultsPage,page})=>{
     await homePage.doSearch(row.searchkey);
   await searchResultsPage.selectProduct(row.productname); 
   expect(await page.title() ).toBe(row.productname);

});
}
