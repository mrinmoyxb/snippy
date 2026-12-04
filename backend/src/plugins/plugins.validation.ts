import { Type } from "typebox";   

export const URLRequestSchema = Type.Object({
    originalURL: Type.String({minLength: 7, maxLength:2000}),
    description: Type.Optional(Type.String())
})


