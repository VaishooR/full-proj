import {test} from "../fixtures/utils-fixtures";

test("Login Test", async ({ loginPage, encryptDecrypt }) => {
    // const encryptedUsername = await encryptDecrypt.encryptData(process.env.USER_NAME!);
    // const encryptedPassword = await encryptDecrypt.encryptData(process.env.PASSWORD!);
    // console.log('Encrypted Username : ' + encryptedUsername);
    // console.log('Encrypted Password : ' + encryptedPassword);

    const decryptedUsername = await encryptDecrypt.decryptData(process.env.USER_NAME!);
    const decryptedPassword = await encryptDecrypt.decryptData(process.env.PASSWORD!);

    await loginPage.gotoLoginPage();
    await loginPage.login(decryptedUsername, decryptedPassword);
})