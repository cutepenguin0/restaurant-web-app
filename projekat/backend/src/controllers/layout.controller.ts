import express from "express";
import LayoutModel from '../models/layout'
export class LayoutController {

  saveLayoutToMongoDB =(req: express.Request, res: express.Response) => {
    const layoutData = req.body.layout;
    const id = req.body.id; 
  
    console.log(layoutData);
  
    const newLayout = new LayoutModel({
      kitchen: layoutData.kitchen,
      toilet: layoutData.toilet,
      tables: layoutData.tables,
      restaurant_id: id 
    });
  
    newLayout.save()
      .then(() => {
        res.status(200).json({ message: 'Layout saved successfully!' });
      })
      .catch((err) => {
        console.error('Error saving layout:', err);
        res.status(500).json({ error: 'Error saving layout to MongoDB' });
      });
  }

  getLayout =(req: express.Request, res: express.Response) => {
    let layout_id = req.body._id;

     LayoutModel.findOne({ 'restaurant_id': layout_id }).then((layout) => {
        res.json(layout)
    }).catch((err) => {
        console.log(err)
    })
  }
}
