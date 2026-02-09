import mongoose from 'mongoose'
const rectDetails = new mongoose.Schema(
    {
        x: { type: Number, required: true },
        y: { type: Number, required: true },
        width: {type: Number ,required: true},
        height: {type:Number, required: true}
    },
    { _id: false } 
);
const circleDetails = new mongoose.Schema(
    {   table_num: {type: Number},
        x: { type: Number, required: true },
        y: { type: Number, required: true },
        radiusX: {type: Number ,required: true},
        radiusY: {type: Number ,required: true},
        maxPeople: {type:Number, required: true}
    },
    { _id: false } 
);
const layoutSchema = new mongoose.Schema(
    {
       kitchen: {type: rectDetails,required: true  },
       toilet: {type: rectDetails ,required: true },
       tables: {type:[circleDetails],required: true },
       restaurant_id: {type: String}
        
    }, {
    versionKey: false
}
);

export default mongoose.model('LayoutModel', layoutSchema, 'restaurants-layout');
