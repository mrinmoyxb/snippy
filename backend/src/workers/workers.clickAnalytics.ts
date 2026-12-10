import redis, { connectRedis } from "../connections/connection.redis.js";
import { processEvents } from "../repositories/repositories.workers.js";
import { AppError } from "../errors/errors.AppError.js";

const STREAM_NAME = "click_events";
const GROUP_NAME = "analytics_workers";
const WORKER_NAME = `worker-${process.pid}`;
const MIN_IDLE_TIME = 10_000;
const BATCH_SIZE = 10;
let claimCursor = "0-0";

//! 1. Cosnuemr Group
async function createConsumerGroup() {
    try {
        await redis.xGroupCreate(STREAM_NAME, GROUP_NAME, "0", { MKSTREAM: true });
        console.log("consumer group created");
    } catch (error) {
        if (error instanceof Error && error.message.includes("BUSYGROUP")) {
            console.log("consumer gorup already exists");
            return;
        }
        throw error;
    }
}

//! 3. Handles events: calls psql to handle update
async function handleEvent(streamEntryId: string, message: Record<string, string>) {
    try {
        const shortCode = message.shortCode;
        if (!shortCode) {
            throw new AppError(`missing shortCode in event ${streamEntryId}`, 404);
        }
        if (message.eventType !== "click"){
            throw new AppError(`unsupported event type: ${message.eventType}`, 400);
        }

        const result = await processEvents(STREAM_NAME, streamEntryId, shortCode);

        await new Promise(resolve => setTimeout(resolve, 30_000));

        await redis.xAck(STREAM_NAME, GROUP_NAME, streamEntryId);

        console.log("event acknowledged: ", {
            id: streamEntryId,
            result
        });

    } catch (error) {
        console.log("event processing failed: ", {
            id: streamEntryId,
            error
        })
    }
}

//! 2. Consumer/Worker to handle events
async function consumerEvents() {
    console.log(`${WORKER_NAME} started`);

    const response = await redis.xReadGroup(
        GROUP_NAME,
        WORKER_NAME,
        [{ key: STREAM_NAME, id: ">" }],
        {
            COUNT: 10,
            BLOCK: 5000
        }
    );
    if (!response) {
        return;
    }
    for (const stream of response) {
        for (const message of stream.messages) {
            await handleEvent(message.id, message.message)
        }
    }

}

//! 4. Recover pending events if a given worker failed
async function recoverPendingEvents() {
    const result = await redis.xAutoClaim(
        STREAM_NAME,
        GROUP_NAME,
        WORKER_NAME,
        MIN_IDLE_TIME,
        claimCursor,
        {
            COUNT: BATCH_SIZE
        }
    );

    claimCursor = result.nextId;

    for (const message of result.messages) {
        if(!message){
            continue;
        }
        console.log("Recovered event: ", message.id);
        await handleEvent(
            message.id,
            message.message
        )
    }
}

async function startWorker() {
    await connectRedis();
    await createConsumerGroup();
    console.log("worker is running");
    while (true) {
        await recoverPendingEvents();
        await consumerEvents();
    }
}

startWorker().catch((error) => {
    console.log("worker failed: ", error);
    process.exit(1);
})