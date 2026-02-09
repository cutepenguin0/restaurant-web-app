import mongoose from 'mongoose'

const waiterSchema = new mongoose.Schema(
    {
      username: { type: String, required: true },
      password: { type: String, required: true },
      restaurant_id: { type: mongoose.Schema.Types.ObjectId, ref: 'RestaurantModel' },
      name: { type: String, required: true },
      surname: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      photo: { type: String },
      status: { type: String },
      address: { type: String, required: true },
      safety_question: { type: String, required: true },
      safety_answer: { type: String, required: true },
      gender: { type: String, required: true }
    },
    {
      versionKey: false
    }
  );

export default mongoose.model('WaiterModel', waiterSchema, 'waiters');