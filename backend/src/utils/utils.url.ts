import { randomInt } from "node:crypto";

const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function generateCode(length: number = 7): string {
    let code = "";

    for (let i = 0; i < length; i++) {
        code += ALPHABET[randomInt(ALPHABET.length)];
    }

    return code;
}
