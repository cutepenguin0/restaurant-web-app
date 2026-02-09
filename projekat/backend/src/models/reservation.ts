import mongoose from "mongoose";

const ReservationSchema = new mongoose.Schema(
    {
        date_time_start : { type: Date },
        date_time_end: { type: Date },
        number_of_people:  { type: Number },
        additional_description :  { type: String },
        restaurant_id : { type: mongoose.Schema.Types.ObjectId, ref: 'RestaurantModel' },
        waiter_id : { type: mongoose.Schema.Types.ObjectId, ref: 'WaiterModel' },
        table_num : { type: Number},
        guest_id : { type: mongoose.Schema.Types.ObjectId, ref: 'GuestModel' },
        status : { type: String },
        guest_has_arrived : { type: Boolean},
        optional_denial_comment: { type: String},
        optional_comment: { type: String},
        optional_grade :  { type: Number },
        isExtended:{type: Boolean},
        guestHasArrivedButton:{type:Boolean}
    },
    {
        versionKey: false
    }
);

export default mongoose.model('ReservationModel', ReservationSchema, 'reservations');
