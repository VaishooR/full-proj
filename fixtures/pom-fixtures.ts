import {test as baseTest} from "@playwright/test";
import {LoginPage} from "../pages/LoginPage";

type MyFixtures = {
    loginPage: LoginPage;
}

export const test = baseTest.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
});