import { Type } from "typebox";
import type { Static } from "typebox";

export const RequestURLSchema = Type.Object({
    originalURL: Type.String({
        minLength: 8,
        maxLength: 2000,
        pattern: "^https?://\\S+$"
    }),
    description: Type.Optional(Type.String({ maxLength: 250 }))
});

export type RequestURL = Static<typeof RequestURLSchema>;

export const ShortCodeParamsSchema = Type.Object({
    code: Type.String({
        minLength: 1,
        maxLength: 12,
        pattern: "^[0-9a-zA-Z]+$"
    })
});

export type ShortCodeParams = Static<typeof ShortCodeParamsSchema>;
