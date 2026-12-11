import { redisClient } from "../connections/connection.redis.js";

interface DashboardUpdate {
    userId: number;
    type: "top_urls_updated";
}

//! This is a publisher, so everytime an event is processed by the worker and after successfull updation of data in db
//! it publishes a message -> { shortURL, topURLUpdated } 
//! publishes notification events

export async function publishDashboardUpdate(userId: number){
    const message: DashboardUpdate = {
        userId,
        type: "top_urls_updated"
    };

    await redisClient.publish("dashboard_updates", JSON.stringify(message));
}