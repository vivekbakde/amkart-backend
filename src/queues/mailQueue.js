import { Queue } from "bullmq";
import connection from "../config/redis.js";



export const mailQueue = new Queue(
    'mailQueue',{connection}
);