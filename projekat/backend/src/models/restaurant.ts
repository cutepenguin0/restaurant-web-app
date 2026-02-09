import mongoose from 'mongoose';

const menuSchema = new mongoose.Schema(
    {
        food_name: { type: String, required: true },
        price: { type: Number, required: true },
        picture: { type: String },
        ingredients: { type: [String], required: true }
    },
    { _id: false }
);

const tablesSchema = new mongoose.Schema(
    {
        table_number: {type:Number, required: true},
        capacity: {type:Number, required: true}
    },
    { _id: false }
);

const restaurantSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        address: { type: String, required: true },
        restaurant_description: { type: String, required: true },
        phone: { type: String, required: true },
        working_hours: { type: [String]},
        waiters_username: [{ type: mongoose.Schema.Types.ObjectId, ref: 'WaiterModel' }],
        type: { type: String, required: true },
        menu: { type: [menuSchema]},
        tables: { type: [tablesSchema], required: true },
    },
    {
        versionKey: false
    }
);

export default mongoose.model('RestaurantModel', restaurantSchema, 'restaurants');




