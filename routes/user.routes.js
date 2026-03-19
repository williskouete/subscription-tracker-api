import {Router} from 'express';
import {getUser, getUsers} from "../controler/user.controler.js";
import authorize from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.get('/', getUsers)

userRouter.get('/:id', authorize, getUser)

userRouter.post('/', async (req, res) => res.send({title: 'CREATE new user'}))

userRouter.put('/:id', async (req, res) => res.send({title: 'UPDATE user'}))

userRouter.delete('/:id', async (req, res) => res.send({title: 'DELETE user'}))

export default userRouter;
