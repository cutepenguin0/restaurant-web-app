import express from "express";
import GuestModel from '../models/guest'


export class GuestController {
    login = (req: express.Request, res: express.Response) => {
        let usernameP = req.body.username;
        let passwordP = req.body.password;

        GuestModel.findOne({ username: usernameP, password: passwordP }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })


    }

    getGuest = async (req: express.Request, res: express.Response) => {
        let usernameP = req.params.u;

        await GuestModel.findOne({ username: usernameP }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })


    }
    guestsWaitingForRegistration = (req: express.Request, res: express.Response) => {
        GuestModel.find({ 'account_status': 'pending' }).then(guests => {
            res.json(guests)
        }).catch((err) => {
            console.log(err)
        })
    }

    register = (req: express.Request, res: express.Response) => {

        let guest = new GuestModel({
            username: req.body.username,
            password: req.body.password,
            safety_question: req.body.safety_question,
            safety_answer: req.body.safety_answer,
            name: req.body.name,
            surname: req.body.surname,
            gender: req.body.gender,
            address: req.body.address,
            phone: req.body.phone,
            email: req.body.email,
            number_of_unfulfilled_reservations: req.body.number_of_unfulfilled_reservations,
            card_number: req.body.card_number,
            photo: req.body.photo_name,
            account_status: req.body.account_status
        })

        guest.save().then(() => {res.json({ "message": "ok" })
        }).catch((error) => {
            console.log(error)
        })
    }

    getAllGuests = (req: express.Request, res: express.Response) => {
        GuestModel.find({ }).then(guests => {
            res.json(guests);
        }).catch((err) => {
            console.log(err)
        })

    }
    updateNumberOfNotShowingForGuest = async (req: express.Request, res: express.Response) => {
        const guestId = req.params.u;
        const guest = await GuestModel.findOne({'_id':guestId});
        console.log(guestId);
        if (guest != null) {
            guest.number_of_unfulfilled_reservations = (guest.number_of_unfulfilled_reservations || 0) + 1;
            console.log(guest.number_of_unfulfilled_reservations);
            if (guest.number_of_unfulfilled_reservations >= 3) {
                
                guest.account_status = "blocked";
            }
            await guest.save().then(() => {
                res.json({ "message": "ok" })
            }).catch((error) => {
                console.log(error)
            })
        }
    }

    updateGuest = (req: express.Request, res: express.Response) => {
        let { _id, username, name, surname, address, email, phone, card_number, photo } = req.body;
        let updateFields: any = {};
        if (_id) updateFields._id = _id;
        if (name) updateFields.name = name;
        if (surname) updateFields.surname = surname;
        if (address) updateFields.address = address;
        if (email) updateFields.email = email;
        if (phone) updateFields.phone = phone;
        if (card_number) updateFields.card_number = card_number;
        if (photo) updateFields.photo = photo;

        GuestModel.findOneAndUpdate({ '_id': _id },{ $set: updateFields }, { new: true }).then((guest) => {
             res.json(guest);
            })
            .catch((error) => {
                console.log(error)
            });
    }
    approvingGuest = (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let action = req.body.action;
        GuestModel.findOneAndUpdate({ 'username': username }, { $set: { 'account_status': action } }).then((ok) => {
            res.json({ "message": "ok" });
        })
            .catch((error) => {
                console.log(error)
            });
    }

    changePassword = (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let password = req.body.newPassword;

        GuestModel.findOneAndUpdate({ 'username': username }, { $set: { 'password': password } }).then((guest) => {
                if (guest !== null) {
                    res.json(guest);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    }
}
