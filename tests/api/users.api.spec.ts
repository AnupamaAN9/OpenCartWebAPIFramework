    import {test,expect} from '@playwright/test'
import { request } from 'node:http';

    let AUTH_TOKEN={Authorization: 'Bearer ce60aa3b13ff4a95e27325d0342658a1f2a13a78d6def2d766d96f189dbbfc87'};

    test('Get user test', async({request})=>{


        let response= await request.get('https://gorest.co.in/public/v2/users/8536684',{
            headers:AUTH_TOKEN
        } );    

        console.log(response);
       let jsonBody= await response.json();
       console.log(jsonBody);

       console.log(response.status());
       console.log(response.statusText());

       expect(response.status()).toBe(200);            
    });

    
    test('create a user test', async({request})=>{

        //JS Object
        let userData={
            name:'vaani',
            email :`automation_${Date.now()}@pw.com`,
            gender :'female',
            status: 'active'
        }

        let response= await request.post('https://gorest.co.in/public/v2/users',{
            headers:AUTH_TOKEN,
            data:userData

        } );    

        console.log(response);
       let jsonBody= await response.json();
       console.log(jsonBody);

       console.log(response.status());//201
       console.log(response.statusText());//created
            
    });

     test('update a user test', async({request})=>{

        //JS Object
        let userData={
            name:'vaani',
            email :`automation_${Date.now()}@pw.com`,
            gender :'female',
            status: 'Inactive'
        }

        let response= await request.put('https://gorest.co.in/public/v2/users/8544354',{
            headers:AUTH_TOKEN,
            data:userData

        } );    

        console.log(response);
       let jsonBody= await response.json();
       console.log(jsonBody);

       console.log(response.status());//201
       console.log(response.statusText());//created
            
    });

    
     test('delete a user test', async({request})=>{

        let response= await request.delete('https://gorest.co.in/public/v2/users/8544354',{
            headers:AUTH_TOKEN,
        } );    

       console.log(response.status());//204
       console.log(response.statusText());//no content
            
    });




    

