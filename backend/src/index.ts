import fastify from "fastify";
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";

const app = fastify({logger: true}).withTypeProvider<TypeBoxTypeProvider>();

const startServer = async () => {
    try{
        const PORT = 9001;
        await app.listen({
            port: PORT,
            host: "0.0.0.0"
        })
        console.log(`snippy is running on PORT: ${PORT}`);
    }catch(error){
        app.log.error(error);
        console.log(`failed to start the snippy: ${error}`);
        process.exit(1);
    }
}