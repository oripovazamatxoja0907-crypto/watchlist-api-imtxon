import { Router } from "express";
import authRouter from "./auth.route.js";
import movieRouter from "./movie.route.js";
const router = Router();
router.use("/auth", authRouter);
router.use("/movies", movieRouter);
export default router;