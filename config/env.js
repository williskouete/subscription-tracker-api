import {config} from "dotenv";

config({path: `.env.${process.env.NODE_ENV || 'development'}.local`});

export const {
    PORT,
    ARCJET_ENV, ARCJET_KEY,
    JWT_SECRET, JWT_EXPIRES_IN,
    NODE_ENV,
    DB_URI,
    QSTASH_TOKEN, QSTASH_URL,
    EMAIL_PASSWORD,
} = process.env;