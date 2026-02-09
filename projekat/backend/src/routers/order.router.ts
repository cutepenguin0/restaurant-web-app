import express from 'express'
import { OrderController } from '../controllers/order.controller'


export const orderRouter = express.Router()

orderRouter.route("/orderFood").post(
    (req,res)=>new OrderController().orderFood(req,res)
)

orderRouter.route('/getAllOrders/:restaurantId').get(
    (req,res)=>new OrderController().getAllOrders(req,res)
)

orderRouter.route('/cancelOrder/:orderId').get(
    (req,res)=>new OrderController().cancelOrder(req,res)
)

orderRouter.route('/approveOrder/:orderId/:dt').get(
    (req,res)=>new OrderController().approveOrder(req,res)
)

orderRouter.route('/getGuestOrders/:guestId').get(
    (req,res)=>new OrderController().getGuestOrders(req,res)
)
