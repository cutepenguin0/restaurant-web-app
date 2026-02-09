import express from 'express'
import { AdminController } from '../controllers/admin.controller'

export const adminRouter = express.Router()

adminRouter.route("/login").post(
    (req,res)=>new AdminController().login(req,res)
)
adminRouter.route("/changePassword").post(
    (req,res)=>new AdminController().changePassword(req,res)
)