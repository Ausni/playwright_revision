import{ test , expect} from '@playwright/test';
import {login} from '../page/loginpom.page';
import { beforeEach } from 'node:test';

let log:login;
test.beforeEach('setup ', async ({page})=>{
    log = new login(page);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
})



test("login valide",{tag:'@valide'},async({page})=>{
    await log.credential('Admin','admin123');
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

})


test("login invalide",{tag:'@invalide'},async({page})=>{
    await log.credential('wrongdmin','wrongadmin123');
    const errorMessage = await log.getErrorMessage();
    expect(errorMessage).toContain("Invalid credentials");

})