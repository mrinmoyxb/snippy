import { FastifyInstance } from "fastify"
import { FastifyError } from "fastify"
import { AppError } from "../errors/errors.AppError.js";

export function registerErrorHandler(app: FastifyInstance){
    app.setErrorHandler((error: FastifyError, request, reply)=>{
        request.log.error(error);
        let statusCode = 500;
        let message = "internal server error";
        if(error instanceof AppError){
            statusCode = error.statusCode;
            message = error.message;
        }
        reply.status(statusCode).send({ success: false, message: message });
    })
}