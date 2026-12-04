import { randomInt } from "node:crypto";

const str = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function generateCode(length: number = 7){
    let code = ""
    for(let i=0; i<length; i++){
        code += str[randomInt(str.length)];
    }
    return code;
}