import { createNewShortURL, findOriginalURLByShortURL, findShortURLByOriginalURL, redirectShortURL } from "../repositories/repositories.urls.js";
import { generateCode } from "../utils/utils.url.js";

export async function serviceCreateShortURL(originalURL: string, description: string | undefined, userId: number) {
    const existingShortURL = await findShortURLByOriginalURL(originalURL, userId);
    if (existingShortURL!=null) {
        return existingShortURL;
    }

    const shortURL = generateCode();
    console.log("hello 3");
    console.log("shortURL: ", shortURL);
    return createNewShortURL(originalURL, shortURL, description, userId);
}

export async function serviceFindShortURLByOriginalURL(originalURL: string, userId: number){
    return findShortURLByOriginalURL(originalURL, userId);
}

export async function serviceFindOriginalURLByShortURL(shortURL: string, userId: number){
    return findOriginalURLByShortURL(shortURL, userId);
}

export async function serviceRedirectURL(shortURL: string){
    return redirectShortURL(shortURL);
}