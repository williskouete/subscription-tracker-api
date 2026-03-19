import {Router} from "express";
import {signUp, signIn, signOUt} from "../controler/auth.controler.js";
import authorize from "../middlewares/auth.middleware.js";

const authRouter = Router();

// Path: /api/v1/auth/sign-up (POST)
authRouter.post('/sign-up', authorize, signUp);
authRouter.post('/sign-in', authorize, signIn);
authRouter.post('/sign-out', signOUt);

export default authRouter;