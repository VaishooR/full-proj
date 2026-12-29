import {test} from "../fixtures/utils-fixtures";
import {expect} from "@playwright/test";

test("Login data Save & Reuse",async ({page, encryptDecrypt, loginPage}) => {
    const decryptedUsername = await encryptDecrypt.decryptData(process.env.USER_NAME!);
    const decryptedPassword = await encryptDecrypt.decryptData(process.env.PASSWORD!);

    await loginPage.gotoLoginPage();
    await loginPage.login(decryptedUsername, decryptedPassword);
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
    await page.context().storageState({path: 'auth.json'});
})