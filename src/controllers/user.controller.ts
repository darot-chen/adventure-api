import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../config/database";
import User from "../models/user.model";
import { AppError } from "../middlewares/errorHandler";

const userRepo = AppDataSource.getRepository(User);

export const getUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = req.body;

    console.log("===>>", userId);
    const user = await userRepo.findOne({ where: { id: userId } });

    if (!user) {
      throw new AppError("User not found", 404);
    }

    res.status(200).json({
      status: "success",
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};
