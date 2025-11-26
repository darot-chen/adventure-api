import { NextFunction, Request, Response } from "express";
import bcrypt from "bcrypt";
import { AppDataSource } from "../config/database";
import User from "../models/user.model";
import jwt, { Secret } from "jsonwebtoken";
import bcrrypt from "bcrypt";
import dotevn from "dotenv";
import { AppError } from "../middlewares/errorHandler";

dotevn.config();

const userRepository = AppDataSource.getRepository(User);

export const signup = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { username, email, password } = req.body;

    let checkUser = await userRepository.findOne({
      where: { username },
    });

    if (checkUser) {
      throw new AppError("User already existed!", 400);
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const user = userRepository.create({
      username: username,
      email: email,
      password: hashPassword,
    });

    await userRepository.save(user);

    res.status(201).json({ status: "success", data: user });
  } catch (err) {
    next(err);
  }
};

export const signin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { username, password } = req.body;
    const user = await userRepository.findOne({
      where: {
        username: username,
      },
    });

    if (!user) {
      res.status(404).json({
        status: "error",
        message: "User not found.",
      });
    }

    const isValidPassword = bcrrypt.compare(password, user!.password);

    if (!isValidPassword) {
      throw new AppError("Invalid password", 401);
    }

    const payload = {
      id: user!.id,
    };

    const token = jwt.sign(payload, process.env.SECRETE_KEY as Secret, {
      expiresIn: "30d",
    });

    res.status(200).json({
      id: user!.id,
      username: user!.username,
      email: user!.email,
      accessToken: token,
    });
  } catch (error) {
    next(error);
  }
};
