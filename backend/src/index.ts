import "dotenv/config";
import fastify from "fastify";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { pool } from "./connections/connection.postgres.js";
import { urlRoutes } from "./routes/routes.url.js";
import { registerErrorHandler } from "./middlewares/middlewares.ErrorHandler.js";
import { connectRedis } from "./connections/connection.redis.js";

const app = fastify({ 
    logger: false
}).withTypeProvider<TypeBoxTypeProvider>();

const PORT = Number.parseInt(process.env.PORT ?? "9001", 10);

const startServer = async () => {
    try {
        await app.listen({port: PORT, host: "0.0.0.0"});
        await connectRedis();
        console.log(`snippy is running on PORT: ${PORT}`);
    } catch (error) {
        app.log.error(error);
        console.log(`failed to start the snippy: ${error}`);
        process.exit(1);
    }
}

const shutdown = async () => {
    try{
        await app.close();
        await pool.end();
        process.exit(0);
    }catch(error){
        app.log.error(error);
        process.exit(1);
    }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);


registerErrorHandler(app);


app.get("/snippy/health", async () => ({ status: "ok" }));
app.register(urlRoutes, {prefix: "/snippy"})


startServer();
