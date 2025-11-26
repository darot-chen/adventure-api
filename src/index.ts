import "reflect-metadata";
import express from "express";
import dotevn from "dotenv";
import helmet from "helmet";
import { errorHandler } from "./middlewares/error.middleware";
import { AppDataSource } from "./config/database";
import placeRouter from "./routes/place.route";
import reviewRouter from "./routes/review.route";

dotevn.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(helmet());
app.use(express.json());

// Routes
app.use("/api/v1/places", placeRouter);
app.use("/api/v1/reviews", reviewRouter);

// Error handling
app.use(errorHandler);

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(port, () => {
      console.log(
        `Server running on port : ${port} in ${process.env.NODE_ENV} mode`
      );
    });
  })
  .catch((error) => {
    console.error("Error connecting to database:", error);
    process.exit(1);
  });
