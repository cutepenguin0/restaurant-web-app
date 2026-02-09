import mongoose from 'mongoose'

const guestSchema = new mongoose.Schema(
    {
        username: { type: String, required: true },
        password: { type: String, required: true },
        safety_question: { type: String, required: true },
        safety_answer:{ type: String, required: true },
        name: { type: String, required: true },
        surname: { type: String, required: true },
        gender: { type: String, required: true },
        address: { type: String, required: true },
        phone: { type: String, required: true },
        email: { type: String, required: true },
        photo: { type: String },
        card_number: { type: Number, required: true },
        number_of_unfulfilled_reservations: { type: Number , default:0},
        account_status:{ type: String, required: true }
    }, {
    versionKey: false
}
);

export default mongoose.model('GuestModel', guestSchema, 'guests');