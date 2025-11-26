import { NextFunction, Request, Response } from "express";

export class AppError extends Error {
  statusCode: number;
  status: string;

  constructor(message: string, code: number) {
    super(message);
    this.statusCode = code;
    this.status = `${code}`.startsWith("4") ? "failed" : "error";
  }
}

export const errorHandler = (
  error: Error | AppError,
  request: Request,
  response: Response,
  next: NextFunction
) => {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      status: error.status,
      message: error.message,
    });
  }

  console.log("Error: ", error.stack || error);

  return response.status(500).json({
    status: "error",
    message:
      process.env.NODE_ENV === "development"
        ? error.message
        : "Internal server error",
  });
};
