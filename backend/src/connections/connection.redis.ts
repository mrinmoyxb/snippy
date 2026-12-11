import { createClient, type RedisClientType } from "redis";

const redisClient = createClient({
    url: process.env.REDIS_URL || "redis://localhost:6379"
});
redisClient.on("error", (err)=>{
    console.log("redis error: ", err);
});

const redisSubscriber: RedisClientType = redisClient.duplicate();
redisSubscriber.on("error", (err)=>{
    console.log("redis subscriber error: ", err);
})

export async function connectRedis(){
    if(!redisClient.isOpen){
        await redisClient.connect();
    }

    if(!redisSubscriber.isOpen){
        await redisSubscriber.connect();
    }

    console.log("redis connected");
}

export { redisClient, redisSubscriber };