import mongoose from 'mongoose'
const orderDetailSchema = new mongoose.Schema(
    {
        food_name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: {type: Number}
    },
    { _id: false } 
);
const orderSchema = new mongoose.Schema(
    {
        restaurant_id: { type: mongoose.Schema.Types.ObjectId, ref: 'RestaurantModel' },
        guest_id: { type: mongoose.Schema.Types.ObjectId, ref: 'GuestModel' },
        date_time:{ type: Date, required: true },
        order_status: { type: String, required: true },
        total_price:{ type: Number, required: true },
        delivery_time: { type: String },
        basket:{ type: [orderDetailSchema], required: true } 
        
    }, {
    versionKey: false
}
);

export default mongoose.model('OrderModel', orderSchema, 'orders');