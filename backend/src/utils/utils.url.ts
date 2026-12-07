import { randomInt } from "node:crypto";

const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function generateCode(length: number = 7): string {
    let code = "";

    for (let i = 0; i < length; i++) {
        code += ALPHABET[randomInt(ALPHABET.length)];
    }

    return code;
}

export function validURL(url: string): boolean {
    try{
        const isVerified = new URL(url);
        return (isVerified.protocol === "http:" || isVerified.protocol === "https:");
    }catch(error){
        return false;
    }
}