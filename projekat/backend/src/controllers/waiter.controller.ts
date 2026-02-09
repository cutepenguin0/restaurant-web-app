import express from "express";
import WaiterModel from '../models/waiter'


export class WaiterController {
    login = (req: express.Request, res: express.Response) => {
        let usernameP = req.body.username;
        let passwordP = req.body.password;

        WaiterModel.findOne({
            username: usernameP,
            password: passwordP
        }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })


    }
    register = (req: express.Request, res: express.Response) => {
        console.log("Usao ovde");
        let waiter = new WaiterModel({
            username: req.body.username,
            password: req.body.password,
            restaurant_id: req.body.restaurant_id,
            safety_question: req.body.safety_question,
            safety_answer: req.body.safety_answer,
            name: req.body.name,
            surname: req.body.surname,
            gender: req.body.gender,
            address: req.body.address,
            phone: req.body.phone,
            email: req.body.email,
            photo: req.body.photo,
            status: req.body.status
        })

        waiter.save().then(() => {
            res.json({ "message": "ok" })
        }).catch((error) =>{
            console.log(error)
        })
    }

    getWaiter = async (req: express.Request, res: express.Response) => {
        let usernameP = req.params.u;

        await WaiterModel.findOne({ username: usernameP }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })


    }

    changePassword =(req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let password = req.body.newPassword;
    
        WaiterModel.findOneAndUpdate({ 'username': username }, { $set: { 'password': password }})
        .then((waiter) => {
            if (waiter !== null) {
                res.json(waiter); 
            }
        })
        .catch((err) => {
            console.log(err);
        });
    }


    getAllWaiters = (req: express.Request, res: express.Response) => {
        WaiterModel.find({}).then(waiters => {
            res.json(waiters)
        }).catch((err) => {
            console.log(err)
        })

    }
    getAllActiveWaiters = (req: express.Request, res: express.Response) => {
        WaiterModel.find({status:'approved'}).then(waiters => {
            res.json(waiters)
        }).catch((err) => {
            console.log(err)
        })

    }

    updateWaiter = (req: express.Request, res: express.Response) => {
        let {_id, username, name, surname, address, email, phone, card_number, photo } = req.body;
        let updateFields: any = {};
        if(_id) updateFields._id = _id;
        if (name) updateFields.name = name;
        if (surname) updateFields.surname = surname;
        if (address) updateFields.address = address;
        if (email) updateFields.email = email;
        if (phone) updateFields.phone = phone;
        if (photo) updateFields.photo = photo;
    
        WaiterModel.findOneAndUpdate(
            { '_id': _id },
            { $set: updateFields }, { new: true }
        )
        .then((waiter) => {
            
            res.json(waiter);
        })
        .catch((error) =>{
            console.log(error)
        });
    }
    disapproveWaiter = (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let action = req.body.action;   
        WaiterModel.findOneAndUpdate({'username':username},{$set:{'status':action}}).then((ok) => {
            res.json({ "message": "ok" });
        })
        .catch((error) =>{
            console.log(error)
        });
    }

    
}