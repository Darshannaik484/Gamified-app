import mongoose from "mongoose";

const challengeSchema = new mongoose.Schema({
  title: String,
  description: String,
  xpReward: Number,
  type: { type: String, default: "daily" },
});

export default mongoose.model("Challenge", challengeSchema);
