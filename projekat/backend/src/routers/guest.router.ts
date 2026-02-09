import express from 'express'
import { GuestController } from '../controllers/guest.controller'

export const guestRouter = express.Router()

guestRouter.route("/login").post(
    (req,res)=>new GuestController().login(req,res)
)

guestRouter.route("/register").post(
    (req,res)=>new GuestController().register(req,res)
)
guestRouter.route("/getAllGuests").get(
    (req,res)=>new GuestController().getAllGuests(req,res)
)
guestRouter.route("/updateGuest").post(
    (req,res)=>new GuestController().updateGuest(req,res)
)

guestRouter.route("/guestsWaitingForRegistration").get(
    (req,res)=> new GuestController().guestsWaitingForRegistration(req,res)
)

guestRouter.route("/approvingGuest").post(
    (req,res)=> new GuestController().approvingGuest(req,res)
)

guestRouter.route("/getGuest/:u").get(
    (req,res)=> new GuestController().getGuest(req,res)
)
guestRouter.route("/updateNumberOfNotShowingForGuest/:u").get(
    (req,res)=> new GuestController().updateNumberOfNotShowingForGuest(req,res)
)
guestRouter.route("/changePassword").post(
    (req,res)=> new GuestController().changePassword(req,res)
)

