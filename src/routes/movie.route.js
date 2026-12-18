import { Router } from "express";
import { MovieController } from "../controllers/movie.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();
const movieController = new MovieController();

router.use(authMiddleware);

router.post("/", movieController.create);
router.get("/", movieController.getAll);
router.get("/:id", movieController.getOne);
router.put("/:id", movieController.update);
router.delete("/:id", movieController.remove);

export default router;
