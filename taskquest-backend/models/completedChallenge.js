import mongoose from "mongoose";

const completedSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  challengeId: mongoose.Schema.Types.ObjectId,
  completedAt: { type: Date, default: Date.now },
});

export default mongoose.model("CompletedChallenge", completedSchema);
