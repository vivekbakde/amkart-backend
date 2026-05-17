import { Worker } from "bullmq";
import connection from "../config/redis.js";

const worker = new Worker(
    "mailQueue",
    async (job) => {
        console.log("Job received");
        console.log(job.data);
    },
    { connection }
);