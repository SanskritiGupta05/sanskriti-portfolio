import { Redis } from "@upstash/redis";

let client: Redis | undefined;

export function getRedis() {
    if (client) return client;
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token)
        throw new Error("UPSTASH_REDIS_REST_URL or UPSTASH_REDIS_REST_TOKEN is not set");
    client = new Redis({ url, token });
    return client;
}
