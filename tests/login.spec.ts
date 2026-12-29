import {test} from "../fixtures/pom-fixtures";

test("Login Test", async ({ loginPage }) => {
    await loginPage.gotoLoginPage();
    await loginPage.login("Admin", "admin123");
})