import express from "express"
import { ReservationController } from "../controllers/reservation.controller"

export const reservationRouter = express.Router()
reservationRouter.route('/getReservationsNumber').post(
    (req,res)=>new ReservationController().getNumberOfReservations(req,res)
)

reservationRouter.route('/getReservationsForUser/:user_id').get(
    (req,res)=>new ReservationController().getReservationsForUser(req,res)
)
reservationRouter.route('/getReservationsForWaiter/:waiter_id').get(
    (req,res)=>new ReservationController().getReservationsForWaiter(req,res)
)
reservationRouter.route('/getReservationsForRestaurant/:restaurant_id').get(
    (req,res)=>new ReservationController().getReservationsForRestaurant(req,res)
)
reservationRouter.route('/cancelReservation/:resId').get(
    (req,res)=>new ReservationController().cancelReservation(req,res)
)

reservationRouter.route('/addCommentAndGrade').post(
    (req,res)=>new ReservationController().addCommentAndGrade(req,res)
)
reservationRouter.route('/checkIfTableIsAvailable').post(
    (req,res)=>new ReservationController().checkIfTableIsAvailable(req,res)
)

reservationRouter.route('/addReservation').post(
    (req,res)=>new ReservationController().addReservation(req,res)
)

reservationRouter.route('/acceptReservationWaiter').post(
    (req,res)=>new ReservationController().acceptReservationWaiter(req,res)
)

reservationRouter.route('/cancelReservationWaiter').post(
    (req,res)=>new ReservationController().cancelReservationWaiter(req,res)
)
reservationRouter.route('/confirmGuestArrival').post(
    (req,res)=>new ReservationController().confirmGuestArrival(req,res)
)
reservationRouter.route('/extendReservation').post(
    (req, res) => new ReservationController().extendReservation(req, res)
);

reservationRouter.route('/getTablesForSpecificTime').post(
    (req,res)=>new ReservationController().getTablesForSpecificTime(req,res)
)
reservationRouter.route("/confirmReservation").post(
    (req,res)=> new ReservationController().confirmReservation(req,res)
)

