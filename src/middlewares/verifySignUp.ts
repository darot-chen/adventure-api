import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../config/database";
import User from "../models/user.model";

const userRepository = AppDataSource.getRepository(User);

export const verifySignUp = async (
  request: Request,
  response: Response,
  next: NextFunction
) => {
  try {
    let user = await userRepository.findOne({
      where: { username: request.body.username },
    });

    if (user) {
      response.status(400).json({
        status: "error",
        message: "Failed! Username is already in used!",
      });
    }

    user = await userRepository.findOne({
      where: { email: request.body.email },
    });

    if (user) {
      response.status(400).json({
        status: "error",
        message: "Failed! Email is already in used!",
      });
    }
  } catch (error: Error | any) {
    response.status(500).json({ message: error?.message ?? "" });
  }
};
