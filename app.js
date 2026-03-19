import express from "express";

import {PORT} from './config/env.js';

import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import connectToDatabase from "./DATABASE/mogodb.js";
import arcjetMiddleware from "./middlewares/arcjet.middleware.js";
import cookieParser from "cookie-parser";
import workflowRouter from "./routes/workflow.routes.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use('/api/v1/subscription', workflowRouter);

app.use(arcjetMiddleware);

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/subscriptions',  subscriptionRouter);


app.get("/", (req, res) => {
    res.send('Welcome to the Subscription Tracker API!')
})

app.listen(PORT, async () => {
    console.log(`Subscription Tracker is listening on http://localhost:${PORT}`);

    await connectToDatabase();
});


export default app;