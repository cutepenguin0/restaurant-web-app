import express from 'express'
import { RestaurantController } from '../controllers/restaurant.controller'


export const restaurantRouter = express.Router()
restaurantRouter.route('/getAllRestaurants').get(
    (req,res)=>new RestaurantController().getAllRestaurants(req,res)
)
restaurantRouter.route('/saveRestaurant').post(
    (req,res)=>new RestaurantController().saveRestaurant(req,res)
)
restaurantRouter.route('/getRestaurantById/:id').get(
    (req,res)=>new RestaurantController().getRestaurantById(req,res)
)

