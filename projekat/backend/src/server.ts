import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import {guestRouter} from './routers/guest.router';
import {waiterRouter} from './routers/waiter.router';
import multer from 'multer';
import path from 'path';
import { restaurantRouter } from './routers/restaurant.router';
import { reservationRouter } from './routers/reservation.router';
import { orderRouter } from './routers/order.router';
import { adminRouter } from './routers/admin.router';
import { layoutRouter } from './routers/layout.router';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/platforma');
const conn = mongoose.connection;
conn.once('open',()=>{
    console.log("DB ok");
})
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'src/uploads');
    },
    filename: (req, file, cb) => {
      cb(null, `${file.originalname}`);
    }
  });
  
  const upload = multer({ storage: storage });
  app.post('/uploads', upload.single('file'), (req, res, next) => {
    if (!req.file) {
      const error = new Error('Please upload a file');
      return next(error);
    }
    console.log(req.file.filename);
    res.send(req.file);
  });
  const fs= require('fs');
  app.get('/profilnaSlika/:username',(req,res)=>{
    const username = req.params.username;
    const photoPath = '../src/uploads/'+ username;
      res.sendFile(path.join(__dirname,photoPath));
  })

  // app.delete('/profilnaSlika/:filename', (req, res) => {
  //   const filename = req.params.filename;
  //   const filePath = path.join(__dirname, 'src/uploads', filename);
  
  //   fs.unlink(filePath, (err: any) => {
  //     if (err) {
  //       console.error(err);
  //       return res.status(404).json({ message: 'File not found' });
  //     }
  //     res.json({ message: 'File deleted successfully' });
  //   });
  // });





const router = express.Router();
app.use("/guests", guestRouter);
app.use("/layout", layoutRouter);
app.use("/orders", orderRouter);
app.use("/waiters", waiterRouter);
app.use("/admin", adminRouter);
app.use("/restaurants", restaurantRouter);
app.use("/reservations", reservationRouter);

app.use("/",router);
app.listen(4000, () => console.log(`Express server running on port 4000`));