import{Page,Locator} from '@playwright/test';

import * as testdata from '../testdata/demoqafilluser.json';

export class demoqaPage{
    readonly page:Page;
    readonly firstname:Locator;
    readonly lastname:Locator;
    readonly email:Locator;
    readonly gender:Locator;        
    readonly mobile:Locator;
    readonly dateofbirth:Locator;
    readonly subjects:Locator;
    readonly hobbies:Locator;
    readonly picture:Locator;
    readonly currentaddress:Locator
    readonly state:Locator;
    readonly city:Locator;
    readonly submit:Locator


        constructor(page:Page){
            this.page=page;
            this.firstname=page.locator('#firstName');
            this.lastname=page.locator('#lastName');
            this.email=page.locator('#userEmail');
            this.gender=page.locator('#gender-radio-1');
            this.mobile=page.locator('#userNumber');
            this.dateofbirth=page.locator('#dateOfBirthInput');
            this.subjects=page.locator('#subjectsInput');
            this.hobbies=page.locator('label[for="hobbies-checkbox-1"]');
            this.picture=page.locator('#uploadPicture');
            this.currentaddress=page.locator('#currentAddress');
            this.state=page.locator('#state');
            this.city=page.locator('#city');
            this.submit=page.locator('#submit');    
        }


        async fillform(){
            await this.firstname.fill(testdata.name);
            await this.lastname.fill(testdata.lastname);
            await this.email.fill(testdata.email);
            await this.mobile.fill(testdata.mobile);
        }
}