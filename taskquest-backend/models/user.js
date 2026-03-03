import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firebaseUID: String,
  name: String,
  email: String,
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  badges: [String],
  streak: { type: Number, default: 0 },
  lastCompletedDate: Date,
});

export default mongoose.model("User", userSchema);
