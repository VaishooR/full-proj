import {test as baseTest} from '../fixtures/pom-fixtures';
import {EncryptDecrypt} from "../utils/EncryptDecrypt";

type utilsFixtures = {
    encryptDecrypt: EncryptDecrypt;
}

export const test = baseTest.extend<utilsFixtures>({
    encryptDecrypt: async ({},use) => {
        use(new EncryptDecrypt());
    }
})