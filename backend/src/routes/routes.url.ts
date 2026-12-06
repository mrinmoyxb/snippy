import type { FastifyInstance } from "fastify";
import {
    controllerGenerateShortURL,
    controllerRedirectOriginalURL
} from "../controllers/controllers.url.js";
import {
    RequestURLSchema,
    ShortCodeParamsSchema
} from "../plugins/plugins.validation.js";

export function urlRoutes(app: FastifyInstance) {
    app.post("/new", { schema: { body: RequestURLSchema } }, controllerGenerateShortURL);
    app.get("/:code", { schema: { params: ShortCodeParamsSchema } }, controllerRedirectOriginalURL);
}
