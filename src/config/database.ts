import { DataSource } from "typeorm";
import { Place } from "../models/place.model";
import dotenv from "dotenv";
import { Review } from "../models/review.model";
import "reflect-metadata";
import User from "../models/user.model";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  synchronize: process.env.NODE_ENV === "development",
  logging: process.env.NODE_ENV === "development",
  entities: [Place, Review, User],
  subscribers: [],
  migrations: [],
});
