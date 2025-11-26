import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../config/database";
import { AppError } from "../middlewares/error.middleware";
import Review from "../models/review.model";
import Place from "../models/place.model";

const reviewRepository = AppDataSource.getRepository(Review);
const placeRepository = AppDataSource.getRepository(Place);

export const getReviews = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const reviews = await reviewRepository.find({
      relations: {
        place: true,
      },
    });
    res.status(200).json({
      status: "success",
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

export const createReview = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { place_id, platform, url, influencer_name } = req.body;

    if (!place_id || !platform || !url || !influencer_name) {
      throw new AppError(
        "Please provide place_id, platform, url, influencer_name",
        400
      );
    }

    const place = await placeRepository.findOne({
      where: { id: parseInt(place_id) },
    });

    if (!place) {
      throw new AppError("Place not found", 404);
    }

    const review = reviewRepository.insert({
      platform,
      url,
      influencer_name,
      place_id,
    });

    // await reviewRepository.save(review);
    res.status(201).json({
      status: "success",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

export const getReview = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const review = await reviewRepository.findOne({
      where: { id: parseInt(req.params.id) },
      relations: {
        place: true,
      },
    });
    res.status(200).json({
      status: "success",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

export const updateReview = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const review = await reviewRepository.findOne({
      where: { id: parseInt(req.params.id) },
    });

    if (!review) {
      throw new AppError("Place not found", 404);
    }

    reviewRepository.merge(review, req.body);
    const updatedReview = await reviewRepository.save(review);
    res.status(200).json({
      status: "success",
      data: updatedReview,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await reviewRepository.delete(req.params.id);

    if (result.affected === 0) {
      throw new AppError("place not found", 404);
    }

    res.status(204).json({
      status: "success",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
