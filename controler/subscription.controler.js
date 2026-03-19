import Subscription from "../models/subscription.model.js";
import {workflowClient} from "../config/upstash.js";
import SERVER_URL from "../config/workflow.js";

export const createSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.create({
            ... req.body,
            user: req.user._id,
        });

        const {workflowRunId} = await workflowClient.trigger({
            url: `${SERVER_URL}/api/v1/subscription/reminder`,
            body: {
                subscriptionId: subscription.id,
            },
            headers: {
                'content-type': 'application/json',
            },
            retries: 0,
        });

        res.status(201).json({success: true, data: {subscription,  workflowRunId}});
    } catch (error) {
        next(error);
    }
}

export const getAllUsersSubscriptions = async(req, res, next) => {
    try {
        const subscriptions = await Subscription.find().populate('user', 'name email');

        // group subscriptions by user
        const grouped = subscriptions.reduce((acc, sub) => {
            const userId = sub.user._id.toString();

            if(!acc[userId]) {
                acc[userId] = {
                    user: sub.user,
                    subscriptions: [],
                };
            }

            acc[userId].subscriptions.push(sub);
            return acc;
        }, {});

        res.status(200).json({success: true, subscriptions: Object.values(grouped)});
    } catch (error) {
        next(error);
    }
}

export const getUserSubscriptions = async(req, res, next) => {
    try {
        if(req.user._id.toString() !== req.params.id) {
            const error = new Error('You are not the owner of this account.');
            error.status = 401
            throw error;
        }

        const subscriptions = await Subscription.find({user: req.params.id});

        res.status(200).json({success: true, data: subscriptions});
    } catch (error) {
        next(error);
    }
}