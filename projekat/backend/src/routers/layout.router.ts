import express from 'express'
import { LayoutController } from '../controllers/layout.controller'


export const layoutRouter = express.Router()

layoutRouter.route("/saveLayoutToMongoDB").post(
    (req,res)=>new LayoutController().saveLayoutToMongoDB(req,res)
)
layoutRouter.route("/getLayout").post(
    (req,res)=>new LayoutController().getLayout(req,res)
)