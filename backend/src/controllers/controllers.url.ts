import type { FastifyReply, FastifyRequest } from "fastify";
import { eq, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { urls } from "../db/schema.user.js";
import type { RequestURL, ShortCodeParams } from "../plugins/plugins.validation.js";
import { generateCode } from "../utils/utils.url.js";

const MAX_CODE_ATTEMPTS = 5;
const UNIQUE_VIOLATION = "23505";

function isUniqueViolation(error: unknown): boolean {
    return (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        (error as { code?: unknown }).code === UNIQUE_VIOLATION
    );
}

export async function controllerGenerateShortURL(
    req: FastifyRequest<{ Body: RequestURL }>,
    res: FastifyReply
) {
    const { originalURL, description } = req.body;

    for (let attempt = 0; attempt < MAX_CODE_ATTEMPTS; attempt++) {
        const code = generateCode();

        try {
            const [created] = await db
                .insert(urls)
                .values({ code, originalURL, description })
                .returning();

            return res.code(201).send({
                code: created.code,
                shortURL: `${req.protocol}://${req.host}/${created.code}`,
                originalURL: created.originalURL,
                description: created.description
            });
        } catch (error) {
            // A generated code can collide with an existing one; retry with a new code.
            if (isUniqueViolation(error) && attempt < MAX_CODE_ATTEMPTS - 1) {
                continue;
            }

            req.log.error({ err: error }, "failed to create short URL");
            return res.code(500).send({ error: "Failed to create short URL" });
        }
    }

    return res.code(500).send({ error: "Failed to generate a unique short code" });
}

export async function controllerRedirectOriginalURL(
    req: FastifyRequest<{ Params: ShortCodeParams }>,
    res: FastifyReply
) {
    const { code } = req.params;

    try {
        const [row] = await db
            .update(urls)
            .set({ clicks: sql`${urls.clicks} + 1` })
            .where(eq(urls.code, code))
            .returning({ originalURL: urls.originalURL });

        if (!row) {
            return res.code(404).send({ error: "Short URL not found" });
        }

        return res.redirect(row.originalURL, 302);
    } catch (error) {
        req.log.error({ err: error }, "failed to redirect short URL");
        return res.code(500).send({ error: "Failed to redirect" });
    }
}
