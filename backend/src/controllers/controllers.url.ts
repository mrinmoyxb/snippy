import type { FastifyReply, FastifyRequest } from "fastify";
import type { RequestURL, ShortCodeParams } from "../plugins/plugins.validation.js";
import { AppError } from "../errors/errors.AppError.js";
import { serviceCreateShortURL, serviceRedirectURL } from "../services/services.url.js";

export async function controllerGenerateShortURL(req: FastifyRequest<{ Body: RequestURL }>, res: FastifyReply) {
    const userId = 1;
    const { originalURL, description } = req.body;
    if (originalURL === "" || originalURL.length > 2000) {
        throw new AppError("provide a valid url", 404);
    }

    const url = await serviceCreateShortURL(originalURL, description, userId);
    return res.code(201).send({ success: true, url: `http://localhost:9001/snippy/${url.shortURL}` });
}

export async function controllerRedirectURL(req: FastifyRequest<{ Params: ShortCodeParams }>, res: FastifyReply) {
    const { code } = req.params;
    if (!code) {
        throw new AppError("provide a valid url", 404);
    }

    const originalUrl = await serviceRedirectURL(code);
    return res.redirect(originalUrl, 302);
}
