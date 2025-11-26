import { Router } from "express";

import {
  createReview,
  deleteReview,
  getReview,
  getReviews,
  updateReview,
} from "../controllers/review.controller";

const router = Router();

router.route("/").get(getReviews).post(createReview);
router.route("/:id").get(getReview).patch(updateReview).delete(deleteReview);

export default router;
