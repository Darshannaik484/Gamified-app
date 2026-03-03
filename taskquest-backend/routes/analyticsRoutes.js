import express from "express";
import Completed from "../models/completedChallenge.js";

const router = express.Router();

// GET user analytics
router.get("/user/:id", async (req, res) => {
  try {
    const completed = await Completed.find({
      userId: req.params.id,
    });

    res.json({
      totalCompleted: completed.length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
