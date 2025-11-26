import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload, Secret } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

interface DecodedJwtPayload extends JwtPayload {
  id: string;
}

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token =
    req.headers["x-access-token"] || req.headers["authorization"] || "";
  if (!token) {
    res.status(403).json({
      status: "Error",
      message: "No token provided!",
    });
  }

  const actualToken = `${token}`.startsWith("Bearer")
    ? token?.slice(7, token.length)
    : token;

  jwt.verify(
    actualToken.toString(),
    process.env.SECRETE_KEY as Secret,
    (err, decoded) => {
      if (err) {
        return res
          .status(401)
          .json({ status: "Error", message: "Unauthorized!" });
      }
      const payload = decoded as DecodedJwtPayload;
      req.body = { userId: payload.id };
      next();
    }
  );
};
