import {Router} from 'express';
import authorize from "../middlewares/auth.middleware.js";
import {createSubscription, getAllUsersSubscriptions, getUserSubscriptions} from "../controler/subscription.controler.js";

const subscriptionRouter = Router();

subscriptionRouter.get('/',authorize, getAllUsersSubscriptions);

subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions);

subscriptionRouter.post('/',authorize, createSubscription);

subscriptionRouter.put('/:id', async (req, res) => res.send({title: 'UPDATE subscription'}));

subscriptionRouter.delete('/:id', async (req, res) => res.send({title: 'DELETE subscription'}));

subscriptionRouter.put('/:id/cancel', async (req, res) => res.send({title: 'CANCEL all subscriptions'}));

subscriptionRouter.get('/upcoming-renewals', async (req, res) => res.send({title: 'GET upcoming renewals'}));

export default subscriptionRouter;