import { Router } from "express";

import {
  createReview,
  deleteReview,
  getReview,
  getReviews,
  updateReview,
} from "../controllers/review.controller";
import { verifyToken } from "../middlewares/authJwt";

const router = Router();

router.route("/").get(verifyToken, getReviews).post(verifyToken, createReview);
router
  .route("/:id")
  .get(verifyToken, getReview)
  .patch(verifyToken, updateReview)
  .delete(verifyToken, deleteReview);

export default router;
