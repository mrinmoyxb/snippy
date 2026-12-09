import redis, { connectRedis } from "../connections/connection.redis.js";

const STREAM_NAME = "click_events";
const GROUP_NAME = "analytics_workers";
const CONSUMER_NAME = `worker-${process.pid}`;
const MIN_IDLE_TIME = 60_000;
const BATCH_SIZE = 10;

let claimCursor = "0-0";

async function createConsumerGroup(){
    try{
        await redis.xGroupCreate(STREAM_NAME, GROUP_NAME, "0", { MKSTREAM: true});
        console.log("consumer group created");
    }catch(error){
        if(error instanceof Error && error.message.includes("BUSYGROUP")){
            console.log("consumer gorup already exists");
            return;
        }
        throw error;
    }
}

async function consumerEvents(){
    console.log(`${CONSUMER_NAME} started`);
    while(true){
        const response = await redis.xReadGroup(
            GROUP_NAME,
            CONSUMER_NAME,
            [{ key: STREAM_NAME, id: ">"}],
            {
                COUNT: 10,
                BLOCK: 5000
            }
        );
        if(!response){
            continue;
        }
        for(const stream of response){
            for(const message of stream.messages){
                console.log("Received event: ", {
                    id: message.id,
                    data: message.message
                })
            }
        }
    }
}

async function recoverPendingEvents(){
    const result = await redis.xAutoClaim(
        STREAM_NAME,
        GROUP_NAME,
        CONSUMER_NAME,
        MIN_IDLE_TIME,
        claimCursor, 
        {
            COUNT: BATCH_SIZE
        }
    );

    claimCursor = result.nextId;

    for(const message of result.messages){
        console.log("Recovered event: ", {
            id: message?.id,
            data: message?.message
        });
        await processMess
    }
}

async function startWorker(){
    await connectRedis();
    await createConsumerGroup();
    await consumerEvents();
}

startWorker().catch((error)=>{
    console.log("worker failed: ", error);
    process.exit(1);
})