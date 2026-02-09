import express from "express";
import AdminModel from '../models/admin'
export class AdminController {
    login = (req: express.Request, res: express.Response) => {
        let usernameP = req.body.username;
        let passwordP = req.body.password;
        AdminModel.findOne({ username: usernameP, password: passwordP }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })


    }
    changePassword = (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let password = req.body.newPassword;

        AdminModel.findOneAndUpdate({ 'username': username }, { $set: { 'password': password } })
            .then((admin) => {
                if (admin !== null) {
                    res.json(admin);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    }
}