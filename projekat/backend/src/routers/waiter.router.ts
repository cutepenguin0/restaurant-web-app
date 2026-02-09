import express from 'express'
import { WaiterController } from '../controllers/waiter.controller'


export const waiterRouter = express.Router()

waiterRouter.route("/login").post(
    (req,res)=>new WaiterController().login(req,res)
)
waiterRouter.route("/getAllWaiters").get(
    (req,res)=>new WaiterController().getAllWaiters(req,res)
)
waiterRouter.route("/updateWaiter").post(
    (req,res)=>new WaiterController().updateWaiter(req,res)
)
waiterRouter.route("/disapproveWaiter").post(
    (req,res)=>new WaiterController().disapproveWaiter(req,res)
)
waiterRouter.route("/changePassword").post(
    (req,res)=> new WaiterController().changePassword(req,res)
)
waiterRouter.route("/getWaiter/:u").get(
    (req,res)=> new WaiterController().getWaiter(req,res)
)
waiterRouter.route("/register").post(
    (req,res)=>new WaiterController().register(req,res)
)