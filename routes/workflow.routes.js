import {Router} from "express";
import {sendReminder} from "../controler/workflow.controler.js";

const workflowRouter =  Router();

workflowRouter.post("/reminder", sendReminder);

export default workflowRouter;