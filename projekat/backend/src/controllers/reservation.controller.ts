import express from "express";
import ReservationModel from '../models/reservation'
import mongoose from "mongoose";
import { Request, Response } from "express-serve-static-core";
import { ParsedQs } from "qs";
export class ReservationController {
    confirmGuestArrival = (req: express.Request, res: express.Response) => {
        let rId = req.body.rId;
        let status = req.body.status;
        if (status == false) {
        ReservationModel.findOneAndUpdate({ '_id': rId }, { $set: { 'guest_has_arrived': status, 'status': 'GuestNotHere','guestHasArrivedButton':status } }).then((ok) => {
            res.json({ "message": "ok" });
        })
            .catch((error) => {
                console.log(error)
            });
        }
        else{
            ReservationModel.findOneAndUpdate({ '_id': rId }, { $set: { 'guest_has_arrived': status ,'guestHasArrivedButton':status} }).then((ok) => {
                res.json({ "message": "ok" });
            })
                .catch((error) => {
                    console.log(error)
                });
            
        }
    }
    acceptReservationWaiter = (req: express.Request, res: express.Response) => {
        let rId = req.body.rId;
        let wId = new mongoose.Types.ObjectId(req.body.wId);
        let status = "confirmed";

        ReservationModel.findOneAndUpdate({ '_id': rId }, { $set: { 'waiter_id': wId, 'status': status, 'table_num': 0 } }).then((ok) => {
            res.json({ "message": "ok" });
        })
            .catch((error) => {
                console.log(error)
            });


    }

    extendReservation = async (req: express.Request, res: express.Response) => {
        let rId = req.body.rid;
        let newEndingTime = new Date(req.body.newEndingTime);

        try {
            await ReservationModel.findOneAndUpdate(
                { '_id': rId },
                { $set: { 'date_time_end': newEndingTime ,'isExtended':true} }
            );
            res.json({ message: "ok" });
        } catch (error) {
            console.log(error);
        }
    }


    cancelReservationWaiter = (req: express.Request, res: express.Response) => {
        let rId = req.body.rId;
        let reason = req.body.reason;
        let status = "cancelled";

        ReservationModel.findOneAndUpdate({ '_id': rId }, { $set: { 'optional_denial_comment': reason, 'status': status } }).then((ok) => {
            res.json({ "message": "ok" });
        })
            .catch((error) => {
                console.log(error)
            });


    }



    checkIfTableIsAvailable = async (req: express.Request, res: express.Response) => {
        const { restaurant_id, dateTimeStart, dateTimeEnd, tableNum } = req.body;
        const start = new Date(dateTimeStart);
        const end = new Date(dateTimeEnd);

        try {
            const reservation = await ReservationModel.findOne({
                'restaurant_id': restaurant_id,
                table_num: tableNum,
                status: "confirmed",
                $or: [
                    {
                        $and: [
                            { date_time_start: { $lt: end } },
                            { date_time_start: { $gte: start } }
                        ]
                    },
                    {
                        $and: [
                            { date_time_end: { $gt: start } },
                            { date_time_end: { $lte: end } }
                        ]
                    },
                    {
                        $and: [
                            { date_time_start: { $lte: start } },
                            { date_time_end: { $gte: end } }
                        ]
                    }
                ]
            }).exec();

            res.json(reservation);
        } catch (err) {
            console.log(err);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }



    addCommentAndGrade = (req: express.Request, res: express.Response) => {
        let id = req.body.id;
        let comment = req.body.comment;
        let grade = req.body.grade;
        ReservationModel.findOneAndUpdate({ '_id': id }, { $set: { 'optional_comment': comment, 'optional_grade': grade } }).then((ok) => {
            res.json({ "message": "ok" });
        })
            .catch((error) => {
                console.log(error)
            });
    }

    confirmReservation = (req: express.Request, res: express.Response) => {
        let reservation_id = req.body.reservation_id;
        let waiter_id = req.body.waiter_id;
        let table_num = req.body.table_num;
        let status = req.body.status;
        ReservationModel.findOneAndUpdate({ '_id': reservation_id }, { $set: { 'waiter_id': waiter_id, 'table_num': table_num,'status': status } }).then((ok) => {
            res.json({ "message": "ok" });
        })
            .catch((error) => {
                console.log(error)
            });
    }

    
    addReservation = (req: express.Request, res: express.Response) => {
        let reservation = new ReservationModel({
            date_time_start: req.body.r.date_time_start,
            date_time_end: req.body.r.date_time_end,
            number_of_people: req.body.r.number_of_people,
            additional_description: req.body.r.additional_description,
            restaurant_id: req.body.r.restaurant_id._id,
            guest_id: req.body.r.guest_id._id,
            status: req.body.r.status,
            optional_grade: 0,
            optional_comment: ""
        });
        reservation.save().then(() => {
            res.json({ "message": "ok" })
        }).catch((error) => {
            console.log(error)
        })
    }
    getNumberOfReservations = async (req: express.Request, res: express.Response) => {
        let number = req.body.number;
        const currentDate = new Date();
        currentDate.setDate(currentDate.getDate() - number);

        try {


            const numReservations = await ReservationModel.countDocuments({ 'date_time_start': { $gte: currentDate } });

            res.json(numReservations);
        } catch (error) {
            console.error(error);

        }
    }

    getReservationsForUser = async (req: express.Request, res: express.Response) => {
        const userId = req.params.user_id;


        try {
            const reservations = await ReservationModel.find({ 'guest_id': userId }).populate('restaurant_id', 'name address').exec();
            console.log(reservations)
            res.json(reservations);
        } catch (error) {
            res.status(500).send(error);
        }
    }
    getReservationsForWaiter = async (req: express.Request, res: express.Response) => {
        const waiterId = req.params.waiter_id;

        try {
            const reservations = await ReservationModel.find({ 'waiter_id': waiterId }).populate('guest_id', '_id').exec();
            
            res.json(reservations);
        } catch (error) {
            res.status(500).send(error);
        }
    }
    getReservationsForRestaurant = async (req: express.Request, res: express.Response) => {
        const restaurantId = req.params.restaurant_id;

        try {
            const reservations = await ReservationModel.find({ 'restaurant_id': restaurantId }).populate('waiter_id', 'name surname').populate('guest_id', 'name surname').exec();

            res.json(reservations);
        } catch (error) {
            res.status(500).send(error);
        }
    }

    cancelReservation = async (req: express.Request, res: express.Response) => {
        const reservationId = req.params.resId;

        try {
            console.log(reservationId);
            await ReservationModel.findOneAndUpdate({ '_id': reservationId }, { $set: { 'status': 'cancelled' } }).exec()
            res.json("success");
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Failed to cancel reservation", error });
        }
    }

    getTablesForSpecificTime = async (req: express.Request, res: express.Response) => {
        const { restaurant_id, dateTimeStart, dateTimeEnd } = req.body;
        const start = new Date(dateTimeStart);
        const end = new Date(dateTimeEnd);
    
        console.log('Received parameters:', { restaurant_id, dateTimeStart, dateTimeEnd });
    
        try {
            const reservations = await ReservationModel.find({
                'restaurant_id': restaurant_id,
                status: "confirmed",
                $or: [
                    {
                        $and: [
                            { date_time_start: { $lt: end } },
                            { date_time_start: { $gte: start } }
                        ]
                    },
                    {
                        $and: [
                            { date_time_end: { $gt: start } },
                            { date_time_end: { $lte: end } }
                        ]
                    },
                    {
                        $and: [
                            { date_time_start: { $lte: start } },
                            { date_time_end: { $gte: end } }
                        ]
                    }
                ]
            }).exec();
    
            console.log('Reservations found:', reservations);
    
            let tables: number[] = [];
            if (reservations != null) {
                reservations.forEach((r) => {
                    if (r.table_num != null) {
                        tables.push(r.table_num);
                    }
                });
            }
    
            console.log('Occupied tables:', tables);
    
            res.json(tables);
        } catch (err) {
            console.log(err);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }

}
