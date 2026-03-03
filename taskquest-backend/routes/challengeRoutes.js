import express from "express";
import User from "../models/user.js";
import Challenge from "../models/challenge.js";
import Completed from "../models/completedChallenge.js";
import { calculateXP } from "../utils/xpLogic.js";
import { checkBadges } from "../utils/badgeLogic.js";

const router = express.Router();

router.post("/complete", async (req, res) => {
  try {
    const { userId, challengeId } = req.body;

    const alreadyDone = await Completed.findOne({ userId, challengeId });
    if (alreadyDone) {
      return res.status(400).json({ message: "Already completed" });
    }

    const challenge = await Challenge.findById(challengeId);
    const user = await User.findById(userId);

    user.xp = calculateXP(user.xp, challenge.xpReward);
    user.badges = checkBadges(user.xp);
    user.lastCompletedDate = new Date();

    await user.save();

    await Completed.create({ userId, challengeId });

    res.json({ message: "Challenge completed!", xp: user.xp });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
