import {Page, Locator} from "@playwright/test";
import cryptoJS from "crypto-js";

export class EncryptDecrypt {
    secretKey : string;

    constructor(){
        if(process.env.SECRET_KEY){
            this.secretKey = process.env.SECRET_KEY;
        }
        else{
            throw new Error("SECRET_KEY is not defined in the environment variables");
        }
    }

    async encryptData(data : string){
        const encryptedData = cryptoJS.AES.encrypt(data,this.secretKey).toString();
        return encryptedData;
    }
    async decryptData(encryptedData : string){
        const decryptedData = cryptoJS.AES.decrypt(encryptedData,this.secretKey).toString(cryptoJS.enc.Utf8);
        return decryptedData;
    }
}