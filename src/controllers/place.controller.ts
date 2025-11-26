import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../config/database";
import { Place } from "../models/place.model";
import { AppError } from "../middlewares/error.middleware";

const placeRepository = AppDataSource.getRepository(Place);

export const getPlaces = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const places = await placeRepository.find();
    res.status(200).json({
      status: "success",
      data: places,
    });
  } catch (error) {
    next(error);
  }
};

export const createPlace = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, description, category, province, image_url } = req.body;
    if (!name || !description || !category || !province || !image_url) {
      throw new AppError(
        "Please provide name, description, category, province and image_url",
        400
      );
    }

    const place = placeRepository.create(req.body);
    await placeRepository.save(place);
    res.status(201).json({
      status: "success",
      data: place,
    });
  } catch (error) {
    next(error);
  }
};

export const getPlace = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const place = await placeRepository.findOne({
      where: { id: parseInt(req.params.id) },
    });
    res.status(200).json({
      status: "success",
      data: place,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePlace = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const place = await placeRepository.findOne({
      where: { id: parseInt(req.params.id) },
    });

    if (!place) {
      throw new AppError("Place not found", 404);
    }

    placeRepository.merge(place, req.body);
    const updatedPlace = await placeRepository.save(place);
    res.status(200).json({
      status: "success",
      data: updatedPlace,
    });
  } catch (error) {
    next(error);
  }
};

export const deletePlace = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await placeRepository.delete(req.params.id);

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
