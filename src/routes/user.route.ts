import { Router } from "express";
import { getUser } from "../controllers/user.controller";
import { verifyToken } from "../middlewares/authJwt";

const router = Router();

router.get("/", verifyToken, getUser);

export default router;
