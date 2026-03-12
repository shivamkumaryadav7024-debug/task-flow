import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import * as tasksController from "../controllers/tasksController.js";

const router = Router();

router.use(authMiddleware);

router.get("/", tasksController.listTasks);
router.post("/", tasksController.createTask);
router.patch("/:id/status", tasksController.updateStatus);

export default router;
