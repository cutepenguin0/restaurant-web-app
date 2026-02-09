import express from 'express'
import OrderModel from '../models/order'
import { ObjectId } from 'mongodb'
import mongoose from 'mongoose';
export class OrderController {

    orderFood = (req: express.Request, res: express.Response) => {

        const restaurant1_id =  new mongoose.Types.ObjectId(req.body.restaurant_id);
        const guest1_id= new mongoose.Types.ObjectId(req.body.guest_id);
        let order = new OrderModel({
           restaurant_id: restaurant1_id,
           guest_id: guest1_id,
            date_time: req.body.date,
            order_status: req.body.status,
            total_price: req.body.total_price,
            basket: req.body.basket
        })

        order.save().then(() => {
            res.json({ "message": "ok" })
        }).catch((error) => {
            console.log(error)
        })
    }

    getAllOrders = async (req: express.Request, res: express.Response) => {
        try {
            const restaurant_id = req.params.restaurantId;
            const today = new Date();
            const startOfDay = new Date(today);
            startOfDay.setHours(0, 0, 0, 0); 
    
            const endOfDay = new Date(today);
            endOfDay.setHours(23, 59, 59, 999); 
    
            const orders = await OrderModel.find({
                restaurant_id: restaurant_id,
                order_status: 'pending',
                date_time: {
                    $gte: startOfDay,
                    $lt: endOfDay
                }
            }).populate('guest_id', 'name surname address').exec();
           
            res.json(orders);
        } catch (error) {
            console.log(error)
        }

    }

    getGuestOrders = async (req: express.Request, res: express.Response) => {
        try {
            const guest_id = req.params.guestId;
           
            const orders = await OrderModel.find({'guest_id': guest_id }).populate('restaurant_id', 'name').exec();
          
            res.json(orders);
        }
        catch (error) {
            console.log(error)
        }
    }
    // cancelOrder = async (req: express.Request, res: express.Response) => {
    //     try {
    //         const order_id = req.params.orderId;
    //         OrderModel.findOneAndUpdate({ '_id': order_id }, { $set: { 'order_status': "cancelled" } }).then(
    //             (ok) => {
                   
    //                 res.json({ "message": "ok" })
    //             })
    //     } catch (error) {
    //         console.log(error)
    //     }

    // }
    cancelOrder = async (req: express.Request, res: express.Response) => {
        try {
            const order_id = req.params.orderId;
            await OrderModel.findOneAndDelete({ '_id': order_id });
    
            res.json({ "message": "Order cancelled and deleted successfully." });
        } catch (error) {
            console.log(error);
        }
    }
    approveOrder = async (req: express.Request, res: express.Response) => {
        try {
            const order_id = req.params.orderId;
            const deliveryTime = req.params.dt;
            OrderModel.findOneAndUpdate({ '_id': order_id }, { $set: { 'order_status': "approved", 'delivery_time': deliveryTime } }).then(
                (ok) => {
                    console.log("uspeo");
                    res.json({ "message": "ok" })
                })
        } catch (error) {
            console.log(error)
        }

    }
}
