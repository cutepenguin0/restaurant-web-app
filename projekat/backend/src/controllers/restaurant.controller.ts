import express from "express";

import RestaurantModel from '../models/restaurant'

export class RestaurantController{

     getAllRestaurants = async (req: express.Request, res: express.Response) => {
        try {
            const restaurants = await RestaurantModel.find({}).populate('waiters_username', 'name surname').exec();
            res.json(restaurants);
        } catch (error) {
            res.status(500).send(error);
        }
    };

    getRestaurantById = async (req: express.Request, res: express.Response) => {
        try {
            let idR = req.params.id;
            const restaurant = await RestaurantModel.findOne({'_id':idR}).exec();
            res.json(restaurant);
        } catch (error) {
            res.status(500).send(error);
        }
    };
    
    saveRestaurant = (req: express.Request, res: express.Response) => {
        console.log(req.body.restaurant);
        let restaurant = req.body.restaurant;
        let newRestaurant = new RestaurantModel();
        newRestaurant.name= restaurant.name;
        newRestaurant.address= restaurant.address;
        newRestaurant.type= restaurant.type;
        newRestaurant.phone = restaurant.phone;
        newRestaurant.tables = restaurant.tables;
        newRestaurant.restaurant_description = restaurant.restaurant_description;
        newRestaurant.working_hours = restaurant.working_hours;
        newRestaurant.save().then((savedRestaurant) => {
                res.json({ id: savedRestaurant._id.toString() }); 
            }).catch((error) => {
            console.log(error)
        })
    }
}


